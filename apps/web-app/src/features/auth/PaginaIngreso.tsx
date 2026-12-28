import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import VisibilityOffOutlined from '@mui/icons-material/VisibilityOffOutlined'
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { Navigate, useSearchParams } from 'react-router'
import { ApiError } from '../../api/api-client.ts'
import { PantallaBienvenida } from '../../components/layout/PantallaBienvenida.tsx'
import { hayBorradorPorSesion } from '../../utils/useBorrador.ts'
import { SESION_TERMINADA, useAcceso } from './acceso-context.ts'
import { AvisoInstalar } from './AvisoInstalar.tsx'
import { destinoDe, SIN_CONEXION } from './acceso-reglas.ts'
import { CargandoSesion } from './CargandoSesion.tsx'
import type { EstadoAlIngresar } from '../../components/layout/AppShell.tsx'

interface CamposVacios {
  correo?: boolean
  contrasena?: boolean
}

// Pantalla 01 de la evidencia de sesión 3, con la franja de bienvenida de la sesión 11 y sin
// los enlaces de registro y recuperación de contraseña, que llegan en una fase posterior.
export function PaginaIngreso() {
  const { estado, aviso, ingresar, reintentar } = useAcceso()
  const [parametros] = useSearchParams()
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [mostrarContrasena, setMostrarContrasena] = useState(false)
  const [enviando, setEnviando] = useState(false)
  // Los campos vacíos se marcan debajo de cada uno solo al pulsar «Ingresar», y la marca se quita
  // al escribir en el campo. El rechazo de core-service va en el aviso de arriba.
  const [vacios, setVacios] = useState<CamposVacios>({})
  const [error, setError] = useState<string | null>(null)
  // El aviso de cierre de sesión se oculta en cuanto la usuaria intenta ingresar.
  const [intentoIngresar, setIntentoIngresar] = useState(false)
  const campoCorreo = useRef<HTMLInputElement>(null)
  const campoContrasena = useRef<HTMLInputElement>(null)
  const botonReintentar = useRef<HTMLButtonElement>(null)
  const reintento = useRef(false)

  // Si al reintentar el servidor sigue sin responder, el foco vuelve a «Reintentar» para poder
  // intentarlo otra vez con el teclado.
  useEffect(() => {
    if (estado === 'sin-conexion' && reintento.current) botonReintentar.current?.focus()
  }, [estado])

  if (estado === 'comprobando') return <CargandoSesion />
  if (estado === 'con-sesion') return <Navigate to={destinoDe(parametros.get('volver'))} replace state={{ alIngresar: true } satisfies EstadoAlIngresar} />

  // Si no se pudo comprobar la sesión, la cookie de renovación puede seguir vigente: «Reintentar» comprueba
  // la sesión otra vez y, si sigue abierta, vuelve a la página donde estaba sin pedir la contraseña.
  function reintentarAhora() {
    reintento.current = true
    reintentar()
  }

  // Sin servidor no se puede ingresar: en lugar de las casillas, un solo mensaje y un solo botón, en
  // esta misma dirección (D3 de la maqueta del 25/12/2026, sesión 32). Si el servidor respondió con un
  // error, como el límite de solicitudes, las casillas siguen: todavía se puede ingresar.
  if (estado === 'sin-conexion' && aviso === SIN_CONEXION) {
    return (
      <PantallaBienvenida>
        <title>No pudimos conectarnos · Control Vehicular</title>
        <Stack spacing={2.5} sx={{ textAlign: 'center' }}>
          <Box role="alert">
            <Typography variant="h4" component="h1" sx={{ mb: 1 }}>
              No pudimos conectarnos
            </Typography>
            <Typography>{aviso}</Typography>
          </Box>
          <Button variant="contained" size="large" onClick={reintentarAhora} ref={botonReintentar} fullWidth>
            Reintentar
          </Button>
        </Stack>
      </PantallaBienvenida>
    )
  }

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    setIntentoIngresar(true)
    const faltan = { correo: !correo.trim(), contrasena: !contrasena }
    if (faltan.correo || faltan.contrasena) {
      setVacios(faltan)
      setError(null)
      const primerVacio = faltan.correo ? campoCorreo : campoContrasena
      primerVacio.current?.focus()
      return
    }
    setEnviando(true)
    setError(null)
    try {
      // Si sale bien, el estado pasa a «con-sesión» y esta página lleva al inicio.
      await ingresar(correo, contrasena)
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Ocurrió un error inesperado. Vuelve a intentarlo.')
      setEnviando(false)
      // El botón se desactivó mientras esperaba; el foco vuelve a la contraseña.
      campoContrasena.current?.focus()
    }
  }

  // En el celular, la tecla Enter del correo dice «Siguiente»: si falta la contraseña, lleva a
  // ella en lugar de enviar el formulario y marcarla como vacía antes de tiempo.
  function siguienteDesdeCorreo(evento: KeyboardEvent<HTMLDivElement>) {
    if (evento.key === 'Enter' && !contrasena) {
      evento.preventDefault()
      campoContrasena.current?.focus()
    }
  }

  return (
    <PantallaBienvenida antes={<AvisoInstalar alCerrar={(conTeclado) => conTeclado && campoCorreo.current?.focus()} />}>
      <title>Ingresar · Control Vehicular</title>
      {/* En el celular, 20 px: bastante más pequeño que el nombre de la app, que mide 28 (decisión de
          Ivan del 6/12/2026). */}
      <Typography
        variant="h2"
        component="h1"
        sx={{ textWrap: 'balance', mb: 2.5, typography: { xs: 'h4', sm: 'h2' } }}
      >
        Ingresa a tu cuenta
      </Typography>
      {/* Los dos campos son obligatorios, así que sus etiquetas no llevan asterisco (decisión de
          Ivan del 29/11/2026). Siguen marcados como obligatorios para el lector de pantalla, y si
          uno queda vacío, el mensaje lo dice debajo. */}
      <Stack component="form" spacing={2.5} onSubmit={enviar} noValidate>
        {estado === 'sin-conexion' && !intentoIngresar && (
          <Alert
            severity="error"
            action={
              <Button color="inherit" size="small" onClick={reintentarAhora} ref={botonReintentar}>
                Reintentar
              </Button>
            }
          >
            {aviso}
          </Alert>
        )}
        {error && <Alert severity="error">{error}</Alert>}
        {aviso && estado !== 'sin-conexion' && !intentoIngresar && (
          <Alert severity="info">
            {/* Si la sesión venció con algo escrito, tranquiliza y advierte: al recargar, se pierde (R4 de
                la revisión independiente de la sesión 29). */}
            {aviso === SESION_TERMINADA && hayBorradorPorSesion()
              ? 'Tu sesión terminó. Vuelve a ingresar: lo que estabas escribiendo te espera en el formulario. No recargues la página.'
              : aviso}
          </Alert>
        )}
        <TextField
          label="Correo"
          name="correo"
          type="email"
          autoComplete="username"
          value={correo}
          onChange={(e) => {
            setCorreo(e.target.value)
            setVacios((actual) => ({ ...actual, correo: false }))
          }}
          onKeyDown={siguienteDesdeCorreo}
          inputRef={campoCorreo}
          error={vacios.correo}
          helperText={vacios.correo ? 'Escribe tu correo.' : undefined}
          required
          fullWidth
          slotProps={{
            inputLabel: { required: false },
            htmlInput: { spellCheck: false, autoCapitalize: 'none', enterKeyHint: 'next' },
          }}
        />
        <TextField
          label="Contraseña"
          name="contrasena"
          type={mostrarContrasena ? 'text' : 'password'}
          autoComplete="current-password"
          value={contrasena}
          onChange={(e) => {
            setContrasena(e.target.value)
            setVacios((actual) => ({ ...actual, contrasena: false }))
          }}
          inputRef={campoContrasena}
          error={vacios.contrasena}
          helperText={vacios.contrasena ? 'Escribe tu contraseña.' : undefined}
          required
          fullWidth
          slotProps={{
            inputLabel: { required: false },
            htmlInput: { enterKeyHint: 'go' },
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  {/* El nombre no cambia: aria-pressed dice si la contraseña está a la vista. */}
                  <IconButton
                    aria-label="Mostrar contraseña"
                    title="Mostrar contraseña"
                    aria-pressed={mostrarContrasena}
                    onClick={() => setMostrarContrasena((valor) => !valor)}
                    edge="end"
                    // En pantallas táctiles, 44 px como los demás botones (ronda de accesibilidad de la sesión 27);
                    // el ícono no cambia de tamaño, solo crece la zona que responde al toque.
                    sx={{ '@media (pointer: coarse)': { p: 1.25 } }}
                  >
                    {mostrarContrasena ? <VisibilityOffOutlined /> : <VisibilityOutlined />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        <Button type="submit" variant="contained" size="large" disabled={enviando} fullWidth>
          {enviando ? 'Ingresando…' : 'Ingresar'}
        </Button>
      </Stack>
    </PantallaBienvenida>
  )
}
