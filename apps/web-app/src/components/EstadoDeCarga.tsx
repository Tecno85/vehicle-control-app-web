import { useEffect, useRef, type ReactNode } from 'react'
import Alert from '@mui/material/Alert'
import AlertTitle from '@mui/material/AlertTitle'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { keyframes } from '@mui/material/styles'
import { Link } from 'react-router'
import { FORMATO_INESPERADO } from '../api/api-client.ts'
import { lightColors } from '../theme/colors.ts'
import type { DatosRemotos } from '../utils/useDatosRemotos.ts'
import { Placa } from './Placa.tsx'

interface EstadoDeCargaProps {
  carga: Pick<DatosRemotos<unknown>, 'estado' | 'error' | 'recargar' | 'tardando'>
  textoCargando: string
  // Lo que se muestra cuando ya hay datos; null mientras no los hay.
  children: ReactNode
  // El aviso de «no encontrado» es lo único de la página, que no tiene otro título: va como h1.
  principal?: boolean
  // El contenido es una lista: si su recarga se demora, avisa que puede no estar al día.
  lista?: boolean
}

// El vehículo o el registro no existe. Las páginas sin otro título lo usan para quitar «Volver»,
// que llevaría al mismo lugar que el botón del aviso o a otra página que tampoco existe.
export function noEncontrado(carga: Pick<DatosRemotos<unknown>, 'estado' | 'error'>) {
  return carga.estado === 'error' && carga.error?.status === 404
}

// Muestra el indicador de carga, el error o el contenido de una página.
export function EstadoDeCarga({ carga, textoCargando, children, principal = false, lista = false }: EstadoDeCargaProps) {
  const { estado, error, recargar } = carga
  const botonReintentar = useRef<HTMLButtonElement>(null)
  const reintento = useRef(false)

  // Al reintentar, el aviso desaparece mientras se carga. Si vuelve a fallar,
  // el foco regresa al botón para intentarlo otra vez con el teclado.
  useEffect(() => {
    if (estado === 'error' && reintento.current) botonReintentar.current?.focus()
  }, [estado])

  // El vehículo o el registro no existe (se eliminó o la dirección quedó mal): no es una falla, así
  // que va como página, con una placa vacía, el mensaje como título y un solo camino (opción B de la
  // maqueta de los últimos ajustes, decisión de Ivan del 18/12/2026). role="alert" lo anuncia como
  // antes el aviso rojo.
  if (noEncontrado(carga)) return <AvisoNoEncontrado titulo={error?.message} principal={principal} />

  if (estado === 'error' && error) {
    // Sin respuesta o con el servicio caído vale la pena reintentar; si el
    // vehículo no existe o la dirección está mal, no. Si la página no pudo leer la respuesta, hay que recargarla.
    const recargarPagina = error.codigo === FORMATO_INESPERADO
    const sirveReintentar = !recargarPagina && (error.status === undefined || error.status >= 500)
    return (
      <Alert
        severity="error"
        action={
          recargarPagina ? (
            <Button color="inherit" size="small" onClick={() => window.location.reload()}>
              Recargar la página
            </Button>
          ) : sirveReintentar && (
            <Button
              color="inherit"
              size="small"
              ref={botonReintentar}
              onClick={() => {
                reintento.current = true
                recargar()
              }}
            >
              Reintentar
            </Button>
          )
        }
      >
        {error.message}
      </Alert>
    )
  }

  // Los datos anteriores siguen a la vista mientras se recargan: después de eliminar, la fila y el total
  // no cambian hasta que el servidor responde (P4 de la maqueta del 26/12/2026, sesión 32).
  if (children) {
    return (
      <>
        {lista && carga.tardando && (
          <Alert severity="info" role="status" sx={{ mt: 2 }}>
            <AlertTitle sx={{ m: 0, fontSize: 'inherit', lineHeight: 'inherit', fontWeight: 600 }}>Actualizando la lista…</AlertTitle>
            El servidor está tardando: lo que ves puede no estar al día.
          </Alert>
        )}
        {children}
      </>
    )
  }

  return <Cargando texto={textoCargando} tardando={carga.tardando} />
}

// La página de algo que no existe: una placa vacía, el mensaje como título y un solo camino. La usan
// el vehículo o el registro que no existe y, desde la sesión 28, cualquier dirección desconocida (UX21).
// La segunda frase cambia en la dirección desconocida: una página no se elimina (R6 de la sesión 29).
export function AvisoNoEncontrado({
  titulo,
  detalle = 'Puede que se haya eliminado o que la dirección esté incompleta.',
  principal = false,
}: {
  titulo?: string
  detalle?: string
  principal?: boolean
}) {
  return (
    <Box role="alert" sx={{ pt: 1 }}>
      <Box aria-hidden sx={{ mb: 2.5, opacity: 0.55 }}>
        <Placa placa="— — —" tipo="TAXI" grande vacia />
      </Box>
      <Typography component={principal ? 'h1' : 'h2'} variant={principal ? 'h1' : 'h2'} sx={{ maxWidth: '22ch' }}>
        {titulo}
      </Typography>
      <Typography sx={{ mt: 1, maxWidth: '46ch' }}>{detalle}</Typography>
      <Button component={Link} to="/vehiculos" variant="outlined" sx={{ mt: 2.5 }}>
        Ir a Mis vehículos
      </Button>
    </Box>
  )
}

// El color claro del carro en assets/marca/icono.svg.
const CREMA_DEL_ICONO = '#FFFDF8'

// Las marcas de la vía corren hacia la derecha: el carro mira a la izquierda, como el del ícono y
// los de la bienvenida, y así parece que avanza (si corrieran a la izquierda, iría en reversa).
const correr = keyframes`
  from { background-position: 0 0; }
  to { background-position: 20px 0; }
`
const rodar = keyframes`
  50% { transform: translateY(-1px); }
`

// Desde el tamaño del carro quieto de Android hasta el de la app.
const crecer = keyframes`
  to { transform: scale(2.4); }
`

// El aviso de carga de las páginas y de «Comprobando tu sesión…»: el carro del ícono de la app
// sobre la línea de ruta, como si fuera manejando (opción B de la maqueta de la sesión 27). El
// dibujo es decorativo; el texto es lo que anuncian los lectores de pantalla. Con «reducir
// movimiento», el carro queda quieto sobre la vía. Si se demora, el texto cambia para explicar la
// espera (D1, opción B, de la maqueta del 25/12/2026, sesión 32).
export function Cargando({ texto, tardando = false, centrado = false }: { texto: string; tardando?: boolean; centrado?: boolean }) {
  return (
    <Box
      role="status"
      sx={{
        display: 'flex',
        alignItems: 'center',
        py: centrado ? 2 : 4,
        gap: 2,
        // Centrado (en la tarjeta de la bienvenida), en el celular el carro va encima del texto, para
        // que «Comprobando tu sesión…» no se parta en dos líneas.
        ...(centrado && { justifyContent: 'center', flexDirection: { xs: 'column', sm: 'row' }, gap: { xs: 1, sm: 2 } }),
      }}
    >
      <CarroEnRuta />
      {tardando ? (
        <Box sx={{ ...(centrado && { textAlign: { xs: 'center', sm: 'left' } }) }}>
          <Typography sx={{ fontWeight: 600 }}>El servidor está despertando</Typography>
          <Typography>Puede tardar unos segundos. No tienes que hacer nada.</Typography>
        </Box>
      ) : (
        <Typography>{texto}</Typography>
      )}
    </Box>
  )
}

// El dibujo del carro sobre la línea de ruta. `apertura`: el de la pantalla que se ve al abrir la app
// desde el ícono de Android, con los colores fijos de ese ícono, que no cambian con el modo. Es el tamaño
// con el que empieza, y de ahí crece; con «reducir movimiento» se queda en él.
export function CarroEnRuta({ apertura }: { apertura?: number }) {
  return (
    <Box
      aria-hidden
      sx={{
        position: 'relative',
        width: apertura ? 92 : 88,
        height: 34,
        flexShrink: 0,
        ...(apertura && {
          transform: `scale(${apertura})`,
          '@media (prefers-reduced-motion: no-preference)': { animation: `${crecer} 0.6s cubic-bezier(.3, 0, .2, 1) forwards` },
        }),
      }}
    >
      <Box
        sx={(theme) => ({
          position: 'absolute',
          insetInline: 0,
          bottom: apertura ? 0 : 3,
          height: 3,
          borderRadius: apertura ? 0 : '2px',
          backgroundImage: `linear-gradient(90deg, ${apertura ? lightColors.route : (theme.vars || theme).palette.primary.main} 12px, transparent 12px)`,
          // Una raya por pieza: con el ancho completo, al andar se juntaban dos en el borde.
          backgroundSize: '20px 100%',
          '@media (prefers-reduced-motion: no-preference)': { animation: `${correr} 0.45s linear infinite` },
        })}
      />
      <Box
        component="svg"
        viewBox="5 19 54 28"
        sx={(theme) => ({
          position: 'absolute',
          ...(apertura ? { left: 17, top: 0, width: 58, height: 'auto' } : { left: 22, bottom: 7, width: 44, height: 24 }),
          display: 'block',
          '& .carroceria, & .llanta': { fill: apertura ? CREMA_DEL_ICONO : (theme.vars || theme).palette.text.primary },
          '& .vidrio, & .rin': { fill: apertura ? lightColors.ink : (theme.vars || theme).palette.background.paper },
          '@media (prefers-reduced-motion: no-preference)': { animation: `${rodar} 0.36s ease-in-out infinite` },
        })}
      >
        {/* El carro de assets/marca/icono.svg, sin el cuadro ni las marcas de ruta. */}
        <path
          className="carroceria"
          d="M7 37Q7 33.5 11 32.6L19 30.8L25.5 22.6Q27.2 20.5 30 20.5H42Q44.6 20.5 46.2 22.6L51 29.6L54 30.4Q57 31.3 57 34.4V38.5Q57 41 54.5 41H9.5Q7 41 7 38.5Z"
        />
        <path className="vidrio" d="M28.6 24H35V30H23.8Z" />
        <path className="vidrio" d="M37.4 24H42Q43.2 24 44 25.2L47.2 30H37.4Z" />
        <circle className="rin" cx="18.5" cy="41" r="6.5" />
        <circle className="llanta" cx="18.5" cy="41" r="4" />
        <circle className="rin" cx="45.5" cy="41" r="6.5" />
        <circle className="llanta" cx="45.5" cy="41" r="4" />
      </Box>
    </Box>
  )
}
