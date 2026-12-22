import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormHelperText from '@mui/material/FormHelperText'
import FormLabel from '@mui/material/FormLabel'
import InputAdornment from '@mui/material/InputAdornment'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Link, useNavigate } from 'react-router'
import { imagenesVehiculo } from '../../assets/marca/imagenes.ts'
import { Placa } from '../../components/Placa.tsx'
import { actualizarVehiculo, crearVehiculo } from '../../api/vehiculos.api.ts'
import type { TipoVehiculo, VehiculoConRegistros } from '../../types/vehiculo.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { comoApiError } from '../../api/api-client.ts'
import type { EstadoConAviso } from '../../components/AvisoExito.tsx'
import { useBorrador } from '../../utils/useBorrador.ts'
import { alTerminarElClic } from '../../utils/al-terminar-el-clic.ts'
import { AvisoBorrador } from '../../components/AvisoBorrador.tsx'
import {
  cambiosParaEnviar,
  datosParaEnviar,
  erroresDelServidor,
  limpiarPlaca,
  primerCampoConError,
  validar,
  validarCampo,
  valoresIniciales,
  type CampoVehiculo,
  type ErroresVehiculo,
  type ValoresVehiculo,
} from './vehiculo-formulario.ts'

// Campos que dependen del tipo: al cambiarlo se borran sus mensajes.
const CAMPOS_DEL_TIPO: CampoVehiculo[] = ['conductor', 'cuota', 'indrive']

// Pantallas 09, 10 y 27 de la evidencia de sesión 3. Sin `vehiculo` crea uno
// nuevo; con él, lo edita.
export function FormularioVehiculo({ vehiculo }: { vehiculo?: VehiculoConRegistros }) {
  const { conSesion } = useAcceso()
  const navigate = useNavigate()
  const { valores, setValores, editados, setEditados, conservarSiVencio, guardar, recuperado } = useBorrador(() => valoresIniciales(vehiculo))
  // El botón dice qué guarda, como en los demás formularios (UX13 de la auditoría de UX/UI de la sesión 28).
  const textoGuardar = vehiculo ? 'Guardar cambios' : 'Guardar vehículo'
  const [errores, setErrores] = useState<ErroresVehiculo>({})
  const [enviando, setEnviando] = useState(false)
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)
  // Cada envío rechazado aumenta este número; el efecto lleva el foco al
  // primer campo con error o al aviso cuando ya están en pantalla.
  const [rechazos, setRechazos] = useState(0)
  const destinoFoco = useRef<CampoVehiculo | 'aviso' | null>(null)
  const campos = useRef<Partial<Record<CampoVehiculo, HTMLInputElement | null>>>({})
  const aviso = useRef<HTMLDivElement>(null)
  const ids = { tipo: useId(), ayudaTipo: useId(), ayudaIndrive: useId() }

  const volverA = vehiculo ? `/vehiculos/${vehiculo.id}` : '/vehiculos'
  // Regla de core-service: con ingresos no cambia de tipo ni deja inDrive.
  const tieneIngresos = (vehiculo?.registros.ingresos ?? 0) > 0
  const indriveBloqueado = tieneIngresos && vehiculo?.habilitado_indrive === true

  useEffect(() => {
    const destino = destinoFoco.current
    destinoFoco.current = null
    if (destino === 'aviso') aviso.current?.focus()
    else if (destino) campos.current[destino]?.focus()
  }, [rechazos])

  function rechazar(destino: CampoVehiculo | 'aviso') {
    destinoFoco.current = destino
    setRechazos((anterior) => anterior + 1)
  }

  function cambiar<C extends CampoVehiculo>(campo: C, valor: ValoresVehiculo[C]) {
    setValores((anteriores) => ({ ...anteriores, [campo]: valor }))
    setEditados((anteriores) => (anteriores.has(campo) ? anteriores : new Set(anteriores).add(campo)))
    // El mensaje se borra mientras se corrige; vuelve a revisarse al salir del campo.
    const quitar = campo === 'tipo' ? [campo, ...CAMPOS_DEL_TIPO] : [campo]
    setErrores((anteriores) => {
      const siguientes = { ...anteriores }
      for (const nombre of quitar) delete siguientes[nombre]
      return siguientes
    })
  }

  // Solo se revisa un campo que se editó: no se marca un error en un campo que
  // la usuaria apenas recorrió con el tabulador.
  function alSalir(campo: CampoVehiculo) {
    if (!editados.has(campo)) return
    const mensaje = validarCampo(campo, valores)
    if (mensaje) alTerminarElClic(() => setErrores((anteriores) => ({ ...anteriores, [campo]: mensaje })))
  }

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    if (enviando) return
    setErrorGeneral(null)
    const encontrados = validar(valores)
    const primero = primerCampoConError(encontrados)
    setErrores(encontrados)
    if (primero) {
      rechazar(primero)
      return
    }

    setEnviando(true)
    try {
      const guardado = await guardar(() => conSesion((token) =>
        vehiculo
          ? actualizarVehiculo(vehiculo.id, cambiosParaEnviar(valores, vehiculo), token)
          : crearVehiculo(datosParaEnviar(valores), token),
      ))
      // Con replace, «Atrás» no vuelve al formulario que ya se guardó.
      navigate(`/vehiculos/${guardado.id}`, {
        replace: true,
        state: { aviso: 'Vehículo guardado.' } satisfies EstadoConAviso,
      })
    } catch (e) {
      setEnviando(false)
      conservarSiVencio(e)
      const error = comoApiError(e)
      // PLACA_REPETIDA y los datos rechazados traen un mensaje por campo.
      const { errores: delServidor, sinCampo } = erroresDelServidor(error.campos, valores.tipo)
      const campoConError = primerCampoConError(delServidor)
      setErrores(delServidor)
      if (sinCampo || !campoConError) setErrorGeneral(error.message)
      rechazar(campoConError ?? 'aviso')
    }
  }

  // Muestra el mensaje de error o, si no hay, la ayuda del campo.
  function ayuda(campo: CampoVehiculo, texto?: string) {
    return { error: Boolean(errores[campo]), helperText: errores[campo] ?? texto }
  }

  function guardarCampo(campo: CampoVehiculo) {
    return (elemento: HTMLInputElement | null) => {
      campos.current[campo] = elemento
    }
  }

  return (
    <Card sx={{ p: { xs: 2, sm: 3 }, maxWidth: 560 }}>
      <Stack component="form" spacing={2.5} onSubmit={enviar} noValidate>
        {errorGeneral && (
          <Alert severity="error" ref={aviso} tabIndex={-1}>
            {errorGeneral}
          </Alert>
        )}
        {recuperado && <AvisoBorrador boton={textoGuardar} motivo={recuperado} />}
        <Typography variant="body2" color="text.secondary">
          Los campos con * son obligatorios.
        </Typography>
        {/* El tipo va primero porque decide qué campos siguen (conductor y cuota, o inDrive), con la imagen
            de cada carro (revisión de las skills de la sesión 27). */}
        <FormControl component="fieldset" required error={Boolean(errores.tipo)} disabled={tieneIngresos}>
          <FormLabel component="legend" id={ids.tipo} sx={{ mb: 1 }}>
            Tipo de vehículo
          </FormLabel>
          <RadioGroup
            row
            sx={{ gap: 1.5, flexWrap: 'nowrap' }}
            name="tipo"
            value={valores.tipo}
            onChange={(_, valor) => cambiar('tipo', valor as TipoVehiculo)}
            aria-labelledby={ids.tipo}
            aria-describedby={errores.tipo || tieneIngresos ? ids.ayudaTipo : undefined}
          >
            <OpcionTipo tipo="TAXI" elegido={valores.tipo === 'TAXI'} inputRef={guardarCampo('tipo')} />
            <OpcionTipo tipo="PARTICULAR" elegido={valores.tipo === 'PARTICULAR'} />
          </RadioGroup>
          {(errores.tipo || tieneIngresos) && (
            // Dentro del grupo desactivado, Material UI la pondría en el gris de
            // lo desactivado (2,68:1 en claro); es una explicación para leer,
            // así que lleva el gris de las demás ayudas.
            <FormHelperText
              id={ids.ayudaTipo}
              sx={{ mx: 0, '&.Mui-disabled:not(.Mui-error)': { color: 'text.secondary' } }}
            >
              {errores.tipo ?? 'Este vehículo ya tiene ingresos, así que no puede cambiar de tipo.'}
            </FormHelperText>
          )}
        </FormControl>

        <TextField
          name="placa"
          label="Placa"
          value={valores.placa}
          onChange={(e) => cambiar('placa', limpiarPlaca(e.target.value))}
          onBlur={() => alSalir('placa')}
          inputRef={guardarCampo('placa')}
          required
          fullWidth
          {...ayuda('placa', 'Letras y números, sin espacios.')}
          slotProps={{
            htmlInput: { maxLength: 10, autoComplete: 'off', autoCapitalize: 'characters', autoCorrect: 'off', spellCheck: false },
          }}
        />
        {/* Cómo se verá la placa en la flota mientras se escribe. Es decorativa: la casilla ya dice la placa. */}
        {valores.placa && (
          <Stack direction="row" aria-hidden sx={{ alignItems: 'center', gap: 1.5, mt: '8px !important' }}>
            <Typography variant="body2" color="text.secondary">
              Así se verá:
            </Typography>
            <Placa placa={valores.placa} tipo={valores.tipo || 'PARTICULAR'} grande />
          </Stack>
        )}
        <TextField
          name="marca"
          label="Marca"
          value={valores.marca}
          onChange={(e) => cambiar('marca', e.target.value)}
          onBlur={() => alSalir('marca')}
          inputRef={guardarCampo('marca')}
          required
          fullWidth
          {...ayuda('marca')}
          slotProps={{ htmlInput: { maxLength: 60, autoComplete: 'off' } }}
        />
        <TextField
          name="modelo"
          label="Modelo"
          value={valores.modelo}
          onChange={(e) => cambiar('modelo', e.target.value)}
          onBlur={() => alSalir('modelo')}
          inputRef={guardarCampo('modelo')}
          required
          fullWidth
          // «Modelo» puede leerse como la línea o como el año; el diseño de datos de la sesión 4 acepta
          // los dos (opción A de la maqueta de los últimos ajustes, decisión de Ivan del 18/12/2026).
          {...ayuda('modelo', 'La línea o el año, por ejemplo: 2019.')}
          slotProps={{ htmlInput: { maxLength: 60, autoComplete: 'off' } }}
        />


        {valores.tipo === 'TAXI' && (
          <>
            <TextField
              name="conductor"
              label="Conductor (opcional)"
              value={valores.conductor}
              onChange={(e) => cambiar('conductor', e.target.value)}
              onBlur={() => alSalir('conductor')}
              inputRef={guardarCampo('conductor')}
              fullWidth
              {...ayuda('conductor', 'Si aún no tiene conductor, déjalo en blanco.')}
              slotProps={{ htmlInput: { maxLength: 80, autoComplete: 'off' } }}
            />
            <TextField
              name="cuota_diaria"
              label="Cuota diaria"
              value={valores.cuota}
              onChange={(e) => cambiar('cuota', e.target.value)}
              onBlur={() => alSalir('cuota')}
              inputRef={guardarCampo('cuota')}
              required
              fullWidth
              {...ayuda('cuota', 'En pesos, sin decimales.')}
              slotProps={{
                input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
                htmlInput: { inputMode: 'numeric', autoComplete: 'off' },
              }}
            />
          </>
        )}

        {valores.tipo === 'PARTICULAR' && (
          <FormControl error={Boolean(errores.indrive)}>
            <FormControlLabel
              label="Habilitado para inDrive"
              control={
                <Checkbox
                  name="habilitado_indrive"
                  checked={valores.indrive}
                  onChange={(_, marcado) => cambiar('indrive', marcado)}
                  disabled={indriveBloqueado}
                  slotProps={{
                    input: {
                      ref: guardarCampo('indrive'),
                      'aria-describedby': errores.indrive || indriveBloqueado ? ids.ayudaIndrive : undefined,
                    },
                  }}
                />
              }
            />
            {(errores.indrive || indriveBloqueado) && (
              <FormHelperText id={ids.ayudaIndrive} sx={{ mx: 0 }}>
                {errores.indrive ?? 'Este vehículo ya tiene ingresos, así que debe seguir habilitado para inDrive.'}
              </FormHelperText>
            )}
          </FormControl>
        )}

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
          <Button type="submit" variant="contained" disabled={enviando}>
            {enviando ? 'Guardando…' : textoGuardar}
          </Button>
          <Button component={Link} to={volverA} variant="outlined">
            Cancelar
          </Button>
        </Stack>
      </Stack>
    </Card>
  )
}

// Una opción del tipo como tarjeta con la imagen del carro; el radio de Material UI sigue adentro,
// así que el teclado y el lector de pantalla la tratan como cualquier opción.
function OpcionTipo({ tipo, elegido, inputRef }: { tipo: TipoVehiculo; elegido: boolean; inputRef?: (elemento: HTMLInputElement | null) => void }) {
  const imagen = imagenesVehiculo[tipo]
  return (
    <FormControlLabel
      value={tipo}
      label={
        <>
          <Box
            component="img"
            src={imagen.src}
            srcSet={imagen.srcSet}
            sizes="150px"
            width={imagen.width}
            height={imagen.height}
            alt=""
            // Las dos imágenes en una caja de la misma proporción (la del particular, la más alta), para
            // que «Taxi» y «Particular» queden a la misma altura (auditoría de UX/UI de la sesión 28).
            sx={{ order: -1, gridColumn: '1 / -1', justifySelf: 'center', width: '100%', maxWidth: 150, height: 'auto', aspectRatio: '150 / 77', objectFit: 'contain', objectPosition: 'center bottom', mb: 0.5 }}
          />
          <Box component="span" sx={{ fontWeight: 700 }}>
            {tipo === 'TAXI' ? 'Taxi' : 'Particular'}
          </Box>
        </>
      }
      control={<Radio slotProps={inputRef ? { input: { ref: inputRef } } : undefined} />}
      sx={{
        flex: 1,
        minWidth: 0,
        m: 0,
        p: 1.5,
        pt: 1.25,
        display: 'grid',
        gridTemplateColumns: 'auto auto',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 1.5,
        border: elegido ? 2 : 1,
        borderColor: elegido ? 'text.primary' : 'divider',
        // Con el borde más grueso, el contenido no se corre al elegir.
        ...(elegido ? {} : { p: 'calc(12px + 1px)', pt: 'calc(10px + 1px)' }),
        '& .MuiFormControlLabel-label': { display: 'contents' },
        '& .MuiRadio-root': { ml: -1 },
      }}
    />
  )
}
