import { HttpStatus, Inject, Injectable, Logger } from '@nestjs/common';
import { createHash, createHmac, hkdfSync, randomBytes, randomUUID } from 'node:crypto';
import { errorApi } from '../common/errores.js';
import { formatoInesperado, HasuraError } from '../hasura/hasura.errors.js';
import { HasuraService } from '../hasura/hasura.service.js';
import { AUTH_CONFIG, type AuthConfig } from './auth.config.js';
import { crearHashContrasena, verificarContrasena } from './contrasenas.js';
import {
  DURACION_RENOVACION_MS,
  LIMITE_TOTAL_MS,
  MARGEN_RENOVACION_MS,
} from './sesion.reglas.js';
import { TokenAccesoService, type TokenAcceso } from './token-acceso.service.js';

// Consultas fijas: el navegador no puede enviar otras. Los filtros van como
// variables, con los tipos que Hasura genera para cada tabla.
export const CUENTA_POR_CORREO = `query CuentaPorCorreo($correo: String!) {
  usuarios(where: { correo: { _eq: $correo } }) { id nombre correo activo contrasena_hash }
}`;
export const PERFIL = `query Perfil($id: Int!) {
  usuarios_by_pk(id: $id) { nombre correo activo }
}`;
export const CREAR_SESION = `mutation CrearSesion($sesion: sesiones_insert_input!) {
  insert_sesiones_one(object: $sesion) { id }
}`;
export const SESION_POR_TOKEN = `query SesionPorToken($filtro: sesiones_bool_exp!) {
  sesiones(where: $filtro) {
    usuario_id familia familia_vence_en expira_en revocada_en
    usuario { nombre correo activo }
  }
}`;
// Renovar en una sola petición: Hasura ejecuta las dos mutaciones en una sola
// transacción, así que o se marca el token usado y se crea el nuevo, o no
// cambia nada. En dos peticiones, si fallaba la segunda, el token ya quedaba
// usado sin reemplazo y se perdía el ingreso (hallazgo A1 de la sesión 9).
export const ROTAR_SESION = `mutation RotarSesion($filtro: sesiones_bool_exp!, $cambios: sesiones_set_input!, $sesion: sesiones_insert_input!) {
  update_sesiones(where: $filtro, _set: $cambios) { affected_rows }
  insert_sesiones_one(object: $sesion) { id }
}`;
export const REVOCAR_SESIONES = `mutation RevocarSesiones($filtro: sesiones_bool_exp!, $cambios: sesiones_set_input!) {
  update_sesiones(where: $filtro, _set: $cambios) { affected_rows }
}`;

// 32 bytes al azar en base64url: 43 caracteres.
const FORMATO_TOKEN_RENOVACION = /^[A-Za-z0-9_-]{43}$/;

export interface Titular {
  nombre: string;
  correo: string;
}

export interface SesionAbierta {
  acceso: TokenAcceso;
  titular: Titular;
  renovacion: { token: string; venceEn: Date };
}

interface CuentaGuardada extends Titular {
  id: number;
  activo: boolean;
  contrasena_hash: string;
}

interface RenovacionNueva {
  token: string;
  venceEn: Date;
  fila: Record<string, unknown>;
}

// Un token de renovación nuevo y la fila que lo guarda, con solo su SHA-256. Al ingresar el token
// es al azar; al renovar, es el token siguiente del anterior.
function nuevaRenovacion(
  cuentaId: number,
  familia: string,
  familiaVenceEn: Date,
  token = randomBytes(32).toString('base64url'),
): RenovacionNueva {
  // Vence a los 7 días o en el límite total de su familia, lo que llegue antes.
  const venceEn = new Date(
    Math.min(Date.now() + DURACION_RENOVACION_MS, familiaVenceEn.getTime()),
  );
  return {
    token,
    venceEn,
    fila: {
      usuario_id: cuentaId,
      token_hash: hashDeToken(token),
      familia,
      familia_vence_en: familiaVenceEn.toISOString(),
      expira_en: venceEn.toISOString(),
    },
  };
}

interface SesionGuardada {
  usuario_id: number;
  familia: string;
  familia_vence_en: string;
  expira_en: string;
  revocada_en: string | null;
  usuario: Titular & { activo: boolean };
}

// Ciclo de la sesión (evidencia de sesión 9, apartado 3). La base solo guarda
// el SHA-256 de cada token de renovación, nunca el token.
@Injectable()
export class SesionService {
  private readonly logger = new Logger(SesionService.name);
  private hashDeRelleno?: Promise<string>;
  // Clave para calcular el token siguiente. Sale de JWT_SECRET, con un uso distinto, para no tener
  // otro secreto que manejar (decisión de Ivan del 7/12/2026). Si JWT_SECRET cambia, solo se pierde
  // el margen de gracia de los tokens de ese momento.
  private readonly claveSiguiente: Buffer | null;

  constructor(
    private readonly hasura: HasuraService,
    private readonly tokens: TokenAccesoService,
    @Inject(AUTH_CONFIG) config: AuthConfig | null,
  ) {
    this.claveSiguiente = config
      ? Buffer.from(hkdfSync('sha256', config.jwtSecret, '', 'vehiclecontrol:renovacion-siguiente', 32))
      : null;
  }

  // El correo llega sin espacios y en minúsculas (lo prepara el controller).
  async ingresar(correo: string, contrasena: string): Promise<SesionAbierta> {
    this.exigirConfiguracion();
    const { usuarios } = await this.hasura.request<{
      usuarios?: CuentaGuardada[];
    }>(CUENTA_POR_CORREO, { correo });
    if (!Array.isArray(usuarios)) {
      throw formatoInesperado();
    }
    const cuenta = usuarios[0];

    // Sin cuenta, o con la cuenta desactivada, verifica igual contra un hash de
    // relleno: la respuesta tarda lo mismo y no revela qué correos existen.
    const hashGuardado = cuenta?.activo
      ? cuenta.contrasena_hash
      : await this.obtenerHashDeRelleno();
    const coincide = await verificarContrasena(contrasena, hashGuardado);
    if (!cuenta?.activo || !coincide) {
      throw errorApi(
        HttpStatus.UNAUTHORIZED,
        'CREDENCIALES_INVALIDAS',
        'El correo o la contraseña no coinciden.',
      );
    }

    // Cada ingreso con contraseña abre una familia nueva, con su límite total.
    const nueva = nuevaRenovacion(
      cuenta.id,
      randomUUID(),
      new Date(Date.now() + LIMITE_TOTAL_MS),
    );
    await this.hasura.request(CREAR_SESION, { sesion: nueva.fila });
    return this.sesionAbierta(cuenta.id, cuenta, nueva);
  }

  async renovar(token: string | undefined): Promise<SesionAbierta> {
    this.exigirConfiguracion();
    if (!token || !FORMATO_TOKEN_RENOVACION.test(token)) {
      throw sesionVencida();
    }
    const tokenHash = hashDeToken(token);
    const sesion = await this.buscarSesion(tokenHash);
    if (!sesion) {
      throw sesionVencida();
    }
    if (sesion.revocada_en !== null) {
      return this.repetirSiguiente(token, sesion);
    }
    if (!vigente(sesion)) {
      throw sesionVencida();
    }

    const nueva = nuevaRenovacion(
      sesion.usuario_id,
      sesion.familia,
      new Date(sesion.familia_vence_en),
      this.tokenSiguiente(token),
    );
    let usadas: { affected_rows?: unknown } | null | undefined;
    try {
      ({ update_sesiones: usadas } = await this.hasura.request<{
        update_sesiones?: { affected_rows?: unknown } | null;
      }>(ROTAR_SESION, {
        filtro: { token_hash: { _eq: tokenHash }, revocada_en: { _is_null: true } },
        cambios: { revocada_en: new Date().toISOString() },
        sesion: nueva.fila,
      }));
    } catch (error) {
      // Dos peticiones con el mismo token a la vez calculan el mismo token siguiente, y la base
      // solo acepta uno (token_hash es único): la que llega segunda no cambia nada y recibe el
      // token que guardó la primera, con la misma regla del margen de gracia.
      if (error instanceof HasuraError && error.codes.includes('constraint-violation')) {
        const releida = await this.buscarSesion(tokenHash);
        if (releida?.revocada_en) {
          return this.repetirSiguiente(token, releida);
        }
      }
      throw error;
    }
    if (typeof usadas?.affected_rows !== 'number') {
      throw formatoInesperado();
    }
    // Solo cambia la fila si nadie usó el token antes. Si no la cambió y tampoco había un token
    // siguiente guardado, el token se cerró por otro motivo (se cerró la sesión o se detectó una
    // reutilización): se trata como reutilización, y cerrar la familia cierra también la fila que
    // esta petición acaba de crear.
    if (usadas.affected_rows === 0) {
      await this.cerrarFamilia(sesion.familia);
      throw sesionVencida();
    }
    return this.sesionAbierta(sesion.usuario_id, sesion.usuario, nueva);
  }

  // Cierra todo el ingreso de ese token, no solo el token: si no, dentro del margen de gracia el
  // token anterior podría volver a abrirlo.
  async cerrar(token: string | undefined): Promise<void> {
    if (!token || !FORMATO_TOKEN_RENOVACION.test(token)) {
      return;
    }
    const sesion = await this.buscarSesion(hashDeToken(token));
    if (sesion) {
      await this.revocar({ familia: { _eq: sesion.familia } });
    }
  }

  async perfil(cuentaId: number): Promise<Titular> {
    const { usuarios_by_pk: cuenta } = await this.hasura.request<{
      usuarios_by_pk?: (Titular & { activo: boolean }) | null;
    }>(PERFIL, { id: cuentaId });
    if (cuenta === undefined) {
      throw formatoInesperado();
    }
    // SesionGuard ya rechaza una cuenta desactivada, pero recuerda su respuesta
    // hasta un minuto. Como esta consulta ya trae la fila, el perfil la rechaza
    // en el acto.
    if (!cuenta?.activo) {
      throw errorApi(
        HttpStatus.UNAUTHORIZED,
        'SESION_REQUERIDA',
        'Necesitas ingresar para ver esta información.',
      );
    }
    return { nombre: cuenta.nombre, correo: cuenta.correo };
  }

  private async buscarSesion(tokenHash: string): Promise<SesionGuardada | undefined> {
    const { sesiones } = await this.hasura.request<{
      sesiones?: SesionGuardada[];
    }>(SESION_POR_TOKEN, { filtro: { token_hash: { _eq: tokenHash } } });
    if (!Array.isArray(sesiones)) {
      throw formatoInesperado();
    }
    return sesiones[0];
  }

  // El token siguiente no es al azar: es un HMAC del anterior. Así core-service puede volver a
  // calcularlo sin guardarlo, y la base sigue guardando solo su SHA-256.
  private tokenSiguiente(token: string): string {
    if (!this.claveSiguiente) {
      throw new Error('Falta JWT_SECRET: no se puede calcular el token siguiente.');
    }
    return createHmac('sha256', this.claveSiguiente).update(token).digest('base64url');
  }

  // Un token ya usado o cerrado no debería volver a llegar (evidencia de sesión 9, apartado 6).
  // Si se cambió hace menos del margen y su token siguiente sigue abierto, es la recarga doble: la
  // primera petición cambió el token, pero el navegador no alcanzó a recibir la cookie nueva. Se
  // entrega otra vez ese mismo token siguiente, sin crear otro, así que no aparece una segunda
  // cadena de renovaciones (hallazgo A11). En cualquier otro caso alguien más puede tener el
  // token: se cierra todo ese ingreso, pero no los demás.
  private async repetirSiguiente(token: string, sesion: SesionGuardada): Promise<SesionAbierta> {
    const cambiadoHace = Date.now() - new Date(sesion.revocada_en ?? 0).getTime();
    if (cambiadoHace < MARGEN_RENOVACION_MS) {
      const siguiente = this.tokenSiguiente(token);
      const guardada = await this.buscarSesion(hashDeToken(siguiente));
      if (
        guardada &&
        guardada.familia === sesion.familia &&
        guardada.revocada_en === null &&
        vigente(guardada)
      ) {
        this.logger.log('Llegó otra vez un token recién cambiado: se entregó el mismo token siguiente.');
        return this.sesionAbierta(guardada.usuario_id, guardada.usuario, {
          token: siguiente,
          venceEn: new Date(guardada.expira_en),
        });
      }
    }
    await this.cerrarFamilia(sesion.familia);
    throw sesionVencida();
  }

  private async sesionAbierta(
    cuentaId: number,
    titular: Titular,
    { token, venceEn }: Pick<RenovacionNueva, 'token' | 'venceEn'>,
  ): Promise<SesionAbierta> {
    return {
      acceso: await this.tokens.crear(cuentaId),
      titular: { nombre: titular.nombre, correo: titular.correo },
      renovacion: { token, venceEn },
    };
  }

  // Revoca las sesiones del filtro que sigan abiertas y dice cuántas cambió.
  private async revocar(filtro: Record<string, unknown>): Promise<number> {
    const { update_sesiones: resultado } = await this.hasura.request<{
      update_sesiones?: { affected_rows?: unknown } | null;
    }>(REVOCAR_SESIONES, {
      filtro: { ...filtro, revocada_en: { _is_null: true } },
      cambios: { revocada_en: new Date().toISOString() },
    });
    if (typeof resultado?.affected_rows !== 'number') {
      throw formatoInesperado();
    }
    return resultado.affected_rows;
  }

  private async cerrarFamilia(familia: string): Promise<void> {
    const cerradas = await this.revocar({ familia: { _eq: familia } });
    // Sin el token ni la cuenta: solo que pasó.
    this.logger.warn(
      `Llegó un token de renovación ya usado o cerrado. Se cerró su ingreso; renovaciones abiertas que se cerraron: ${cerradas}.`,
    );
  }

  private exigirConfiguracion(): void {
    if (!this.tokens.configurado) {
      throw errorApi(
        HttpStatus.SERVICE_UNAVAILABLE,
        'ACCESO_NO_CONFIGURADO',
        'El ingreso no está configurado: falta JWT_SECRET en apps/core-service/.env.',
      );
    }
  }

  // Un hash de una contraseña al azar que nadie conoce. Se crea al primer uso y
  // no se guarda en ninguna parte.
  private obtenerHashDeRelleno(): Promise<string> {
    this.hashDeRelleno ??= crearHashContrasena(
      randomBytes(32).toString('base64url'),
    );
    return this.hashDeRelleno;
  }
}

// La renovación no venció, su familia no pasó el límite total y la cuenta sigue activa.
function vigente(sesion: SesionGuardada): boolean {
  const ahora = Date.now();
  return (
    new Date(sesion.expira_en).getTime() > ahora &&
    new Date(sesion.familia_vence_en).getTime() > ahora &&
    sesion.usuario.activo
  );
}

function hashDeToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

function sesionVencida() {
  return errorApi(
    HttpStatus.UNAUTHORIZED,
    'SESION_VENCIDA',
    'Tu sesión terminó. Vuelve a ingresar.',
  );
}
