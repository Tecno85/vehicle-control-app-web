import { useState } from 'react'
import type { CSSProperties } from 'react'
import Box from '@mui/material/Box'
import { keyframes } from '@mui/material/styles'

// Fondo de la pantalla de bienvenida: curvas de nivel muy tenues alrededor de tres cimas, como en un
// mapa de ruta (opción 5 de la maqueta de la sesión 17, decisión de Ivan del 30/11/2026). Cada curva
// es un anillo irregular hecho con senos y cosenos, siempre el mismo; el número de cada anillo
// (1 es el más cercano a la cima) ordena la animación de adentro hacia afuera.
const CIMAS = [
  { x: 260, y: 820, anillos: 15 },
  { x: 1400, y: 760, anillos: 13 },
  { x: 820, y: 1180, anillos: 9 },
]

function anillo(cx: number, cy: number, k: number) {
  const puntos: string[] = []
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * Math.PI * 2
    const r = k * 34 + 14 * Math.sin(3 * a + k * 0.5) + 9 * Math.cos(5 * a - k * 0.3) + 5 * Math.sin(7 * a + cx)
    puntos.push(`${(cx + r * Math.cos(a) * 1.35).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`)
  }
  return puntos.join(' ')
}

const CURVAS = CIMAS.flatMap(({ x, y, anillos }) =>
  Array.from({ length: anillos }, (_, i) => ({ orden: i + 1, puntos: anillo(x, y, i + 1) })),
)

// Cada curva tarda DURACION segundos y empieza PASO segundos después que la anterior de su cima.
const RETRASO = 0.1
const PASO = 0.07
const DURACION = 1.1
const TOTAL = RETRASO + Math.max(...CIMAS.map((cima) => cima.anillos)) * PASO + DURACION

const trazar = keyframes`
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
`

// El ingreso y «Comprobando tu sesión…» montan cada uno su pantalla de bienvenida, y al abrir la
// página la segunda dura apenas un instante antes de dar paso a la primera. Para que el mapa se
// dibuje una sola vez por carga de la página, se recuerda cuándo empezó: el mapa que se monta
// después sigue el dibujo donde iba (con un retraso negativo) y, si ya terminó, aparece completo.
let comienzo: number | null = null

export function MapaDeRuta() {
  const [transcurrido] = useState(() => {
    comienzo ??= performance.now()
    return (performance.now() - comienzo) / 1000
  })
  const dibujar = transcurrido < TOTAL

  return (
    <Box
      aria-hidden
      sx={(theme) => ({
        position: 'fixed',
        inset: 0,
        // Detrás del contenido de la pantalla, que crea su propio apilamiento.
        zIndex: -1,
        pointerEvents: 'none',
        color: (theme.vars || theme).palette.text.primary,
        opacity: 0.075,
        ...theme.applyStyles('dark', { opacity: 0.07 }),
        // Solo debajo de la vía: arriba, donde están el nombre y los carros, no se ve.
        maskImage: 'linear-gradient(transparent 0, transparent 30%, #000 60%)',
        '& svg': { display: 'block', width: '100%', height: '100%' },
        // Quieto por defecto: solo se dibuja si el equipo no pide reducir el movimiento.
        ...(dibujar && {
          '@media (prefers-reduced-motion: no-preference)': {
            '& polyline': {
              strokeDasharray: 1,
              animation: `${trazar} ${DURACION}s ease-out calc(${(RETRASO - transcurrido).toFixed(3)}s + var(--orden) * ${PASO}s) both`,
            },
          },
        }),
      })}
    >
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice">
        <g fill="none" stroke="currentColor" strokeWidth={1.4}>
          {CURVAS.map((curva) => (
            <polyline
              key={curva.puntos}
              pathLength={1}
              points={curva.puntos}
              style={{ '--orden': curva.orden } as CSSProperties}
            />
          ))}
        </g>
      </svg>
    </Box>
  )
}
