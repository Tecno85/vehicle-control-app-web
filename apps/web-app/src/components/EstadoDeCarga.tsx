import { useEffect, useRef, type ReactNode } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { keyframes } from '@mui/material/styles'
import { Link } from 'react-router'
import type { DatosRemotos } from '../utils/useDatosRemotos.ts'
import { EmptyState } from './EmptyState.tsx'

interface EstadoDeCargaProps {
  carga: Pick<DatosRemotos<unknown>, 'estado' | 'error' | 'recargar'>
  textoCargando: string
  // Lo que se muestra cuando ya hay datos; null mientras no los hay.
  children: ReactNode
}

// Muestra el indicador de carga, el error o el contenido de una página.
export function EstadoDeCarga({ carga, textoCargando, children }: EstadoDeCargaProps) {
  const { estado, error, recargar } = carga
  const botonReintentar = useRef<HTMLButtonElement>(null)
  const reintento = useRef(false)

  // Al reintentar, el aviso desaparece mientras se carga. Si vuelve a fallar,
  // el foco regresa al botón para intentarlo otra vez con el teclado.
  useEffect(() => {
    if (estado === 'error' && reintento.current) botonReintentar.current?.focus()
  }, [estado])

  // El vehículo o el registro no existe (se eliminó o la dirección quedó mal): no es una falla, así
  // que va en el recuadro de los estados vacíos, con un camino para seguir (revisión visual de la
  // sesión 27). role="alert" lo anuncia como antes el aviso rojo.
  if (estado === 'error' && error?.status === 404) {
    return (
      <Box role="alert">
        <EmptyState title={error.message} description="Puede que se haya eliminado o que la dirección esté incompleta.">
          <Button component={Link} to="/vehiculos" variant="outlined" sx={{ mt: 1.5 }}>
            Ir a Mis vehículos
          </Button>
        </EmptyState>
      </Box>
    )
  }

  if (estado === 'error' && error) {
    // Sin respuesta o con el servicio caído vale la pena reintentar; si el
    // vehículo no existe o la dirección está mal, no.
    const sirveReintentar = error.status === undefined || error.status >= 500
    return (
      <Alert
        severity="error"
        action={
          sirveReintentar && (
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

  if (children) return children

  return <Cargando texto={textoCargando} />
}

// Las marcas de la vía corren hacia la derecha: el carro mira a la izquierda, como el del ícono y
// los de la bienvenida, y así parece que avanza (si corrieran a la izquierda, iría en reversa).
const correr = keyframes`
  from { background-position: 0 0; }
  to { background-position: 20px 0; }
`
const rodar = keyframes`
  50% { transform: translateY(-1px); }
`

// El aviso de carga de las páginas y de «Comprobando tu sesión…»: el carro del ícono de la app
// sobre la línea de ruta, como si fuera manejando (opción B de la maqueta de la sesión 27). El
// dibujo es decorativo; el texto es lo que anuncian los lectores de pantalla. Con «reducir
// movimiento», el carro queda quieto sobre la vía.
export function Cargando({ texto, centrado = false }: { texto: string; centrado?: boolean }) {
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
      <Box aria-hidden sx={{ position: 'relative', width: 88, height: 34, flexShrink: 0 }}>
        <Box
          sx={(theme) => ({
            position: 'absolute',
            insetInline: 0,
            bottom: 3,
            height: 3,
            borderRadius: '2px',
            backgroundImage: `repeating-linear-gradient(90deg, ${(theme.vars || theme).palette.primary.main} 0 12px, transparent 12px 20px)`,
            '@media (prefers-reduced-motion: no-preference)': { animation: `${correr} 0.45s linear infinite` },
          })}
        />
        <Box
          component="svg"
          viewBox="5 19 54 28"
          sx={(theme) => ({
            position: 'absolute',
            left: 22,
            bottom: 7,
            width: 44,
            height: 24,
            display: 'block',
            '& .carroceria, & .llanta': { fill: (theme.vars || theme).palette.text.primary },
            '& .vidrio, & .rin': { fill: (theme.vars || theme).palette.background.paper },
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
      <Typography>{texto}</Typography>
    </Box>
  )
}
