import { useState } from 'react'
import type { CSSProperties } from 'react'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import { keyframes, useColorScheme } from '@mui/material/styles'
import { areaDeToque, tamanoIcono } from './encabezado-medidas.ts'

// Dibujos propios del sol y la luna, «Sello de tinta» (variante 4 de la maqueta de la sesión 27):
// formas llenas en coordenadas de 24 × 24. Van en piezas para que cada una tenga su movimiento.
const LUNA =
  'M20.47,12.75 A8.5 8.5 0 1 1 11.25,3.53 A6.6 6.6 0 0 0 20.47,12.75Z' +
  'M7 14.4a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z' +
  'M11.35 17.7a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0Z'
const ESTRELLAS = [
  { d: 'M18 4.6a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z', centro: '19px 4.6px', retraso: 0 },
  { d: 'M20.45 10a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0Z', centro: '21.2px 10px', retraso: 0.5 },
]
const DISCO = 'M6.8 12a5.2 5.2 0 1 0 10.4 0a5.2 5.2 0 1 0 -10.4 0Z'
const PUNTOS =
  'M10.7 3.1a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z' +
  'M16.99 5.71a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z' +
  'M19.6 12a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z' +
  'M16.99 18.29a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z' +
  'M10.7 20.9a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z' +
  'M4.41 18.29a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z' +
  'M1.8 12a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z' +
  'M4.41 5.71a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z'

// Movimiento propio (opción C de la tercera maqueta de la sesión 27): el anillo de puntos del sol
// gira y el disco late; la luna se mece y sus estrellas titilan. Se mueve al abrir la página y
// después de cada cambio, y se detiene antes de 5 segundos: un movimiento más largo que no se
// puede pausar no cumple WCAG 2.2.2. El sol se nota más que la luna, por eso se mueve menos y
// termina antes (pedido de Ivan, sesión 27): un cuarto de vuelta, que deja el anillo igual porque
// los puntos se repiten cada 45°, y dos latidos suaves.
const girar = keyframes`
  to { transform: rotate(90deg); }
`
const latir = keyframes`
  50% { transform: scale(0.92); }
`
const mecer = keyframes`
  25% { transform: rotate(-9deg); }
  75% { transform: rotate(9deg); }
`
const titilar = keyframes`
  50% { opacity: 0.2; transform: scale(0.5); }
`
// La última en terminar es la segunda estrella: 0,5 s de retraso y tres veces 1,3 s.
const DURACION = 4.4

// El botón se vuelve a montar al cambiar de página. Para que el movimiento de la página que se abre
// no se repita, se recuerda cuándo empezó: el botón que se monta después sigue donde iba (con un
// retraso negativo) y, si ya terminó, queda quieto. Lo mismo hace el mapa de la bienvenida.
let comienzo: number | null = null

// Botón sol/luna, como el de Android. Material UI guarda la elección en el navegador.
// `flotante`: en la pantalla de bienvenida va sin borde, con una sombra suave (sesión 17).
export function ColorModeToggle({ flotante = false }: { flotante?: boolean }) {
  const { mode, systemMode, setMode } = useColorScheme()
  const [transcurrido, setTranscurrido] = useState(() => {
    comienzo ??= performance.now()
    return (performance.now() - comienzo) / 1000
  })
  // Material UI no conoce el modo en el primer render; el botón aparece un instante después.
  if (!mode) return null

  const isDark = (mode === 'system' ? systemMode : mode) === 'dark'
  const label = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
  const desde = (segundos: number) => `${(segundos - transcurrido).toFixed(3)}s`

  function cambiar() {
    comienzo = performance.now()
    setTranscurrido(0)
    // Si el modo escogido es el del celular, deja de fijarlo: así la app vuelve a seguir al celular
    // cuando este cambia de modo (revisión de las skills de la sesión 27). Se ve igual que antes.
    // Material UI solo informa el modo del celular cuando ya lo está siguiendo: se lee del navegador.
    const destino = isDark ? 'light' : 'dark'
    const celularOscuro = window.matchMedia('(prefers-color-scheme: dark)').matches
    setMode((destino === 'dark') === celularOscuro ? 'system' : destino)
  }

  return (
    <IconButton
      aria-label={label}
      title={label}
      onClick={cambiar}
      sx={(theme) => ({
        padding: 0,
        color: 'text.primary',
        bgcolor: 'background.paper',
        ...(flotante
          ? {
              width: 44,
              height: 44,
              // La sombra toma el color de la tinta: oscura en modo claro y clara en modo oscuro.
              boxShadow: `0 2px 8px ${theme.alpha((theme.vars || theme).palette.text.primary, 0.14)}, 0 1px 2px ${theme.alpha((theme.vars || theme).palette.text.primary, 0.08)}`,
              // Invisible en el modo normal. El modo de alto contraste de Windows quita la sombra y
              // pinta este contorno, para que el botón siga teniendo su forma (decisión de Ivan del
              // 30/11/2026, después de la revisión de código).
              outline: '1px solid transparent',
              // Solo con mouse: en el celular la sombra grande se quedaba pegada después de tocarlo.
              '@media (hover: hover)': {
                '&:hover': {
                  bgcolor: 'background.paper',
                  boxShadow: `0 4px 12px ${theme.alpha((theme.vars || theme).palette.text.primary, 0.18)}, 0 1px 2px ${theme.alpha((theme.vars || theme).palette.text.primary, 0.1)}`,
                },
              },
            }
          : { ...tamanoIcono, ...areaDeToque, border: 1, borderColor: 'divider' }),
      })}
    >
      {/* En pantallas grandes, 26 px, más que los íconos de 20 px de Material UI, para que el dibujo
          llene el círculo. En el celular, 20 px, como el ícono de «Cerrar sesión» que va al lado: más
          grande se veía de más (pedidos de Ivan, sesión 27). */}
      <Box
        component="svg"
        viewBox="0 0 24 24"
        aria-hidden
        fill="currentColor"
        fillRule="evenodd"
        sx={{
          display: 'block',
          width: { xs: 20, sm: 26 },
          height: { xs: 20, sm: 26 },
          '& path': { transformBox: 'view-box', transformOrigin: '12px 12px' },
          // Quieto por defecto: solo se mueve si el equipo no pide reducir el movimiento.
          ...(transcurrido < DURACION && {
            '@media (prefers-reduced-motion: no-preference)': {
              '& .puntos': { animation: `${girar} 2.2s cubic-bezier(.2, .6, .3, 1) ${desde(0)}` },
              '& .disco': { animation: `${latir} 1.1s ease-in-out ${desde(0)} 2` },
              '& .luna': { animation: `${mecer} 2s ease-in-out ${desde(0)} 2` },
              '& .estrella': { animation: `${titilar} 1.3s ease-in-out var(--desde) 3` },
            },
          }),
        }}
      >
        {isDark ? (
          <>
            <path className="disco" d={DISCO} />
            <path className="puntos" d={PUNTOS} />
          </>
        ) : (
          <>
            <path className="luna" d={LUNA} />
            {ESTRELLAS.map((estrella) => (
              <path
                key={estrella.d}
                className="estrella"
                d={estrella.d}
                style={{ transformOrigin: estrella.centro, '--desde': desde(estrella.retraso) } as CSSProperties}
              />
            ))}
          </>
        )}
      </Box>
    </IconButton>
  )
}
