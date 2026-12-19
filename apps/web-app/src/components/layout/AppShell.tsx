import { useEffect, useRef, type ReactNode } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useLocation } from 'react-router'
import icono from '../../assets/marca/icono.svg'
import { ColorModeToggle } from './ColorModeToggle.tsx'

// Ancho del contenido y del encabezado en pantallas grandes, como en la maqueta «Bitácora de ruta».
const columna = { maxWidth: 1120, px: { xs: 2, sm: 3 } }

// Celulares de menos de 360 px, como los de 320: ahí el nombre no cabe en una línea con su tamaño de celular.
const angosto = '@media (max-width: 359.95px)'

interface AppShellProps {
  children: ReactNode
  // Botones extra del encabezado, junto al de modo; por ejemplo, «Cerrar sesión».
  acciones?: ReactNode
}

// Estructura común de las páginas: el encabezado con el nombre y sus botones, y el contenido.
// El encabezado ocupa todo el ancho, con un borde abajo y la línea de ruta discontinua.
export function AppShell({ children, acciones }: AppShellProps) {
  const principal = useRef<HTMLElement>(null)
  const { key } = useLocation()
  const llegada = useRef(key)

  // Al llegar desde otra página, el foco pasa a su título: así el teclado y el lector de pantalla
  // empiezan por la página nueva y no otra vez por el encabezado (revisión visual de la sesión 27).
  // Al abrir la app («default» es la primera dirección) no se mueve. El título puede llegar después
  // de cargar los datos, así que se espera a que aparezca. Solo se mueve si nadie tiene el foco: si la
  // página enfocó un campo o la persona ya llegó a un botón, también del encabezado, se respeta, y se
  // deja de esperar (revisión de código de la sesión 28).
  useEffect(() => {
    const main = principal.current
    if (llegada.current === 'default' || !main) return
    const enfocarTitulo = () => {
      const titulo = main.querySelector('h1')
      if (!titulo) return false
      const activo = document.activeElement
      if (!activo || activo === document.body) {
        if (!titulo.hasAttribute('tabindex')) titulo.setAttribute('tabindex', '-1')
        titulo.focus({ preventScroll: true })
      }
      return true
    }
    if (enfocarTitulo()) return
    const observador = new MutationObserver(() => {
      if (enfocarTitulo()) parar()
    })
    const parar = () => {
      observador.disconnect()
      document.removeEventListener('focusin', parar)
    }
    observador.observe(main, { childList: true, subtree: true })
    document.addEventListener('focusin', parar)
    return parar
  }, [])

  return (
    <>
      <Box
        component="header"
        sx={(theme) => ({
          position: 'relative',
          borderBottom: 1,
          borderColor: 'divider',
          // Solo decoración: el amarillo sobre el papel no llega a 3:1 y no informa nada.
          '&::after': {
            content: '""',
            position: 'absolute',
            insetInline: 0,
            bottom: -2,
            height: 3,
            backgroundImage: `repeating-linear-gradient(90deg, ${(theme.vars || theme).palette.primary.main} 0 28px, transparent 28px 44px)`,
          },
        })}
      >
        <Container
          maxWidth={false}
          sx={{
            ...columna,
            py: { xs: 1.5, sm: 1.75 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.5,
          }}
        >
          <Stack direction="row" sx={{ alignItems: 'center', gap: { xs: 1, sm: 1.25 }, minWidth: 0 }}>
            {/* Decorativo: el nombre ya está escrito al lado. */}
            <Box
              component="img"
              src={icono}
              alt=""
              sx={{ width: { xs: 32, sm: 36 }, height: { xs: 32, sm: 36 }, flexShrink: 0, [angosto]: { width: 28, height: 28 } }}
            />
            {/* En el celular el nombre se achica para caber en una línea junto al ícono y los botones;
                en los más angostos, un poco más (revisión visual de la sesión 27). */}
            <Typography
              component="p"
              sx={{
                fontWeight: 700,
                fontSize: { xs: '1.125rem', sm: '1.375rem' },
                lineHeight: { xs: '1.5rem', sm: '1.75rem' },
                [angosto]: { fontSize: '1rem', whiteSpace: 'nowrap' },
              }}
            >
              Control Vehicular
            </Typography>
          </Stack>
          {/* En el celular, «Cerrar sesión» es solo un ícono junto al botón de modo: 16 px entre los
              dos evitan cerrar la sesión por un toque equivocado (revisión de la sesión 23). */}
          <Stack direction="row" sx={{ alignItems: 'center', gap: { xs: 2, sm: 1 }, flexShrink: 0 }}>
            {acciones}
            <ColorModeToggle />
          </Stack>
        </Container>
      </Box>
      <Container
        component="main"
        ref={principal}
        maxWidth={false}
        sx={{
          ...columna,
          py: { xs: 2, sm: 3 },
          // El título recibe el foco para que la lectura empiece ahí, pero no es un control: con el
          // ratón, sin el borde azul del navegador. Con el teclado lleva el contorno de tinta del tema
          // (F16); esta regla no puede taparlo (revisión de código de la sesión 28).
          '& h1[tabindex="-1"]:focus:not(:focus-visible)': { outline: 'none' },
        }}
      >
        {children}
      </Container>
    </>
  )
}
