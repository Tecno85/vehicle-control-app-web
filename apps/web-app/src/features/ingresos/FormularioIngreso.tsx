import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import Add from '@mui/icons-material/Add'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import InputAdornment from '@mui/material/InputAdornment'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router'
import type { DatosIngreso, Ingreso } from '../../types/vehiculo.ts'
import { comoApiError } from '../../api/api-client.ts'
import { conPuntosDeMiles, formatearPesos } from '../../utils/formato.ts'
import { fechaHoy, formatearFechaConDia } from '../../utils/fechas.ts'
import { useBorrador } from '../../utils/useBorrador.ts'
import { useFechaAlDia } from '../../utils/useFechaAlDia.ts'
import { alTerminarElClic } from '../../utils/al-terminar-el-clic.ts'
import { AvisoBorrador } from '../../components/AvisoBorrador.tsx'
import {
  datosParaEnviar,
  erroresDelServidor,
  exigeMotivo,
  primerCampoConError,
  validar,
  validarCampo,
  valoresIniciales,
  type CampoIngreso,
  type ErroresIngreso,
  type ReglasIngreso,
} from './ingreso-formulario.ts'

interface FormularioIngresoProps {
  reglas: ReglasIngreso
  // Sin `ingreso` registra uno nuevo; con él, lo edita.
  ingreso?: Ingreso
  // Nombre del formulario para el lector de pantalla: el id de su título.
  idTitulo: string
  textoGuardar: string
  // Guarda y sigue (vuelve a la lista o limpia el formulario). Si core-service
  // rechaza los datos, lanza el error y el formulario lo muestra.
  onGuardar: (datos: DatosIngreso) => Promise<void>
  cancelar?: ReactNode
  // El ingreso que ya tiene una fecha, si la página lo conoce: para señalarlo si se repite el día.
  ingresoDelDia?: (fecha: string) => Ingreso | undefined
  // El siguiente día sin ingreso, después de guardar uno atrasado; sin él, se propone hoy.
  fechaPropuesta?: string | null
}

// Pantallas 17, 18 y 31 de la evidencia de sesión 3: registrar y editar un ingreso.
export function FormularioIngreso({ reglas, ingreso, idTitulo, textoGuardar, onGuardar, cancelar, ingresoDelDia, fechaPropuesta }: FormularioIngresoProps) {
  const { valores, setValores, editados, setEditados, conservarSiVencio, guardar, recuperado } = useBorrador(
    () => valoresIniciales(ingreso, reglas.cuotaReferencia, fechaPropuesta ?? undefined),
    // La página olvida el día propuesto al salir: sin conservarlo, el ingreso quedaba con la fecha de hoy
    // (revisión de código del 22/12/2026).
    fechaPropuesta ? ['fecha'] : [],
  )
  const [errores, setErrores] = useState<ErroresIngreso>({})
  useFechaAlDia(!ingreso && !editados.has('fecha'), setValores)
  const [enviando, setEnviando] = useState(false)
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)
  // Cada envío rechazado aumenta este número; el efecto lleva el foco al
  // primer campo con error o al aviso cuando ya están en pantalla.
  const [rechazos, setRechazos] = useState(0)
  // core-service compara con la cuota guardada al momento de guardar. Si cambió en otra pestaña o en
  // otro equipo, pide el motivo aunque el valor sea igual a la cuota que cargó esta página: desde
  // ahí, «Motivo» queda a la vista y es obligatorio (revisión de código de la sesión 28).
  const [motivoPedido, setMotivoPedido] = useState(false)
  // El día ya tiene un ingreso: el aviso va debajo de «Fecha», con el valor del que existe y el camino
  // para editarlo, en lugar de un aviso general arriba (UX9 de la auditoría de UX/UI de la sesión 28).
  // El ingreso se busca al dibujar, porque puede llegar después, con la lista recargada.
  const [fechaRepetida, setFechaRepetida] = useState<string | null>(null)
  const repetido = fechaRepetida === null ? null : { fecha: fechaRepetida, existente: ingresoDelDia?.(fechaRepetida) }
  const idRepetido = useId()
  const destinoFoco = useRef<CampoIngreso | 'aviso' | null>(null)
  const campos = useRef<Partial<Record<CampoIngreso, HTMLInputElement | HTMLTextAreaElement | null>>>({})
  const aviso = useRef<HTMLDivElement>(null)

  const esTaxi = reglas.tipo === 'TAXI'
  // Si la página ya sabe que la fecha tiene ingreso, lo dice antes de enviar: sin esto, después de
  // guardar el de hoy el formulario volvía a proponer hoy, y la regla solo se veía en rojo al pulsar
  // «Guardar» (R1 de la revisión independiente de la sesión 29). Después de enviar, manda el error.
  const delDia = !ingreso && !repetido ? ingresoDelDia?.(valores.fecha) : undefined
  const motivoObligatorio = exigeMotivo(valores, reglas) || motivoPedido
  // «Motivo» aparece solo cuando hace falta: el día común, con el valor igual a la cuota, no ocupa
  // pantalla (revisión de las skills de la sesión 27). Si ya tiene texto, sigue a la vista para que
  // no se guarde nada que no se vea.
  const mostrarMotivo = esTaxi && (motivoObligatorio || valores.motivo.trim() !== '')
  // La nota casi nunca se usa: queda detrás de «Agregar una nota» para que, en el celular, «Guardar
  // ingreso» se vea sin bajar (U1 de la maqueta de las tareas diarias, 18/12/2026). Si ya tiene texto,
  // como al editar, empieza abierta. Al abrirla con el botón, el cursor pasa a la casilla.
  const [verNota, setVerNota] = useState(() => valores.nota.trim() !== '')
  const notaAlEmpezar = useRef(verNota).current

  useEffect(() => {
    const destino = destinoFoco.current
    destinoFoco.current = null
    if (destino === 'aviso') aviso.current?.focus()
    else if (destino) campos.current[destino]?.focus()
  }, [rechazos])

  function rechazar(destino: CampoIngreso | 'aviso') {
    destinoFoco.current = destino
    setRechazos((anterior) => anterior + 1)
  }

  function cambiar(campo: CampoIngreso, valor: string) {
    if (campo === 'fecha') setFechaRepetida(null)
    setValores((anteriores) => ({ ...anteriores, [campo]: valor }))
    setEditados((anteriores) => (anteriores.has(campo) ? anteriores : new Set(anteriores).add(campo)))
    // El mensaje se borra mientras se corrige y vuelve a revisarse al salir del
    // campo. Si cambia el valor, el motivo puede dejar de ser obligatorio.
    const quitar = campo === 'valor' ? [campo, 'motivo'] : [campo]
    setErrores((anteriores) => {
      const siguientes = { ...anteriores }
      for (const nombre of quitar) delete siguientes[nombre as CampoIngreso]
      return siguientes
    })
  }

  // Solo se revisa un campo que se editó: no se marca un error en un campo que
  // la usuaria apenas recorrió con el tabulador.
  function alSalir(campo: CampoIngreso) {
    if (!editados.has(campo)) return
    // El valor se muestra con sus puntos de miles, como en la lista: así se nota un cero de más.
    if (campo === 'valor') setValores((anteriores) => ({ ...anteriores, valor: conPuntosDeMiles(anteriores.valor) }))
    const mensaje = validarCampo(campo, valores, reglas)
    if (mensaje) alTerminarElClic(() => setErrores((anteriores) => ({ ...anteriores, [campo]: mensaje })))
  }

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    if (enviando) return
    setErrorGeneral(null)
    setFechaRepetida(null)
    const encontrados = validar(valores, reglas)
    const primero = primerCampoConError(encontrados)
    setErrores(encontrados)
    if (primero) {
      rechazar(primero)
      return
    }

    setEnviando(true)
    try {
      await guardar(() => onGuardar(datosParaEnviar(valores, reglas)))
    } catch (e) {
      setEnviando(false)
      conservarSiVencio(e)
      const error = comoApiError(e)
      if (error.codigo === 'INGRESO_DUPLICADO') {
        setFechaRepetida(valores.fecha)
        rechazar('fecha')
        return
      }
      // FECHA_FUTURA y MOTIVO_REQUERIDO traen un mensaje por campo; el
      // duplicado y los demás errores van en el aviso de arriba.
      const { errores: delServidor, sinCampo } = erroresDelServidor(error.campos, reglas)
      const campoConError = primerCampoConError(delServidor)
      if (delServidor.motivo) {
        setMotivoPedido(true)
        // Para esta página el valor es igual a la cuota: el mensaje del servidor no se entendería.
        if (!exigeMotivo(valores, reglas)) delServidor.motivo = 'La cuota de este taxi cambió. Cuenta el motivo o recarga la página para ver la cuota nueva.'
      }
      setErrores(delServidor)
      if (sinCampo || !campoConError) setErrorGeneral(error.message)
      rechazar(campoConError ?? 'aviso')
    }
  }

  // Muestra el mensaje de error o, si no hay, la ayuda del campo.
  function ayuda(campo: CampoIngreso, texto?: string) {
    return { error: Boolean(errores[campo]), helperText: errores[campo] ?? texto }
  }

  function guardarCampo(campo: CampoIngreso) {
    return (elemento: HTMLInputElement | HTMLTextAreaElement | null) => {
      campos.current[campo] = elemento
    }
  }

  // Mientras la fecha sea la propuesta, se dice por qué no es hoy.
  const ayudaFecha = fechaPropuesta && !ingreso && valores.fecha === fechaPropuesta
    ? `Es el siguiente día sin ingreso. Cámbiala si ${esTaxi ? 'el taxi' : 'el vehículo'} no trabajó ese día.`
    : undefined

  // En un ingreso nuevo del taxi el valor ya trae la cuota; al editar, se recuerda la cuota de ese día.
  // Sin «hoy», porque la fecha puede ser otra; y con otro valor, dice cuál es la cuota y que el motivo
  // va abajo (UX12 de la auditoría de UX/UI de la sesión 28).
  const ayudaValor = !esTaxi || reglas.cuotaReferencia === null
    ? 'En pesos, sin decimales. Puede ser 0.'
    : ingreso
      ? `Cuota de referencia: ${formatearPesos(reglas.cuotaReferencia)}. Guardar un valor distinto no cambia la cuota.`
      : exigeMotivo(valores, reglas)
        ? `La cuota diaria es ${formatearPesos(reglas.cuotaReferencia)}. Como recibiste otro valor, cuenta abajo el motivo.`
        // El valor va completo: si se restara el ahorro antes de escribirlo, se descontaría dos veces. No
        // promete el ahorro, porque no siempre se crea (P1 de la maqueta del 26/12/2026, sesión 32).
        : 'Es la cuota diaria completa: no le restes el ahorro de la prima. Si recibiste otro valor, cámbialo y cuenta el motivo.'

  return (
    <Stack component="form" spacing={2.5} onSubmit={enviar} noValidate aria-labelledby={idTitulo}>
      {errorGeneral && (
        <Alert severity="error" ref={aviso} tabIndex={-1}>
          {errorGeneral}
        </Alert>
      )}
      {recuperado && <AvisoBorrador boton={textoGuardar} motivo={recuperado} />}
      <Typography variant="body2" color="text.secondary">
        Los campos con * son obligatorios.
      </Typography>

      <TextField
        name="fecha"
        label="Fecha"
        type="date"
        value={valores.fecha}
        onChange={(e) => cambiar('fecha', e.target.value)}
        onBlur={() => alSalir('fecha')}
        inputRef={guardarCampo('fecha')}
        required
        fullWidth
        {...ayuda('fecha', ayudaFecha)}
        error={Boolean(errores.fecha) || repetido !== null}
        slotProps={{ htmlInput: { max: fechaHoy(), ...((repetido || delDia) && { 'aria-describedby': idRepetido }) } }}
      />
      {delDia && (
        <Alert severity="info" id={idRepetido} sx={{ '&&': { mt: 1 } }}>
          Ya registraste el {fechaDelAviso(delDia.fecha)} ({formatearPesos(delDia.valor)}).{' '}
          <Link component={RouterLink} to={`/ingresos/${delDia.id}/editar`} color="inherit" sx={{ fontWeight: 600 }}>
            Editar ese ingreso
          </Link>{' '}
          o elige otra fecha.
        </Alert>
      )}
      {repetido && (
        <Alert severity="error" id={idRepetido} sx={{ '&&': { mt: 1 } }}>
          {repetido.existente
            ? `Ya hay un ingreso del ${fechaDelAviso(repetido.fecha)} (${formatearPesos(repetido.existente.valor)}). Edítalo en la lista o elige otra fecha.`
            : 'Ya hay un ingreso de ese día. Búscalo en la lista o elige otra fecha.'}
          {repetido.existente && (
            <>
              <br />
              <Link component={RouterLink} to={`/ingresos/${repetido.existente.id}/editar`} color="inherit" sx={{ fontWeight: 600 }}>
                Editar ese ingreso
              </Link>
            </>
          )}
        </Alert>
      )}
      <TextField
        name="valor"
        label="Valor recibido"
        value={valores.valor}
        onChange={(e) => cambiar('valor', e.target.value)}
        onBlur={() => alSalir('valor')}
        inputRef={guardarCampo('valor')}
        required
        fullWidth
        {...ayuda('valor', ayudaValor)}
        slotProps={{
          input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
          htmlInput: { inputMode: 'numeric', autoComplete: 'off' },
        }}
      />
      {mostrarMotivo && (
        <TextField
          name="motivo"
          label="Motivo"
          value={valores.motivo}
          onChange={(e) => cambiar('motivo', e.target.value)}
          onBlur={() => alSalir('motivo')}
          inputRef={guardarCampo('motivo')}
          required={motivoObligatorio}
          fullWidth
          multiline
          minRows={2}
          {...ayuda('motivo', motivoObligatorio ? 'El valor es distinto de la cuota: cuenta por qué.' : 'Solo si el valor es distinto de la cuota.')}
          slotProps={{ htmlInput: { maxLength: 500 } }}
        />
      )}
      {verNota ? (
        <TextField
          name="nota"
          label="Nota (opcional)"
          value={valores.nota}
          onChange={(e) => cambiar('nota', e.target.value)}
          onBlur={() => alSalir('nota')}
          inputRef={guardarCampo('nota')}
          autoFocus={!notaAlEmpezar}
          fullWidth
          multiline
          minRows={2}
          {...ayuda('nota')}
          slotProps={{ htmlInput: { maxLength: 500 } }}
        />
      ) : (
        // Como «Nueva categoría» en el formulario de gastos. Con «&&», el margen le gana al del Stack, que
        // lo pondría en 0, y el ícono queda alineado con las casillas.
        <Button size="small" startIcon={<Add />} onClick={() => setVerNota(true)} sx={{ alignSelf: 'flex-start', fontSize: '0.875rem', '&&': { ml: -1.5 } }}>
          Agregar una nota
        </Button>
      )}

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
        <Button type="submit" variant="contained" disabled={enviando}>
          {enviando ? 'Guardando…' : textoGuardar}
        </Button>
        {cancelar}
      </Stack>
    </Stack>
  )
}

// «viernes, 18 de diciembre» dentro de una frase.
function enMinuscula(texto: string): string {
  return texto.charAt(0).toLocaleLowerCase('es-CO') + texto.slice(1)
}

// «lunes, 21 de diciembre», con el año solo si no es el actual.
function fechaDelAviso(fecha: string) {
  return enMinuscula(formatearFechaConDia(fecha, fecha.slice(0, 4) !== fechaHoy().slice(0, 4)))
}
