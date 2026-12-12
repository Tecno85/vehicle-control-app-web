// Saira va dentro de la web-app: no depende de internet al abrirla. Solo los pesos que usa el tema.
import '@fontsource/saira/400.css'
import '@fontsource/saira/500.css'
import '@fontsource/saira/600.css'
import '@fontsource/saira/700.css'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider, useColorScheme } from '@mui/material/styles'
import { darkColors, lightColors } from './colors.ts'
import { theme } from './theme.ts'

// Tema común de todas las páginas de la web-app. Al inicio sigue el modo claro u oscuro del
// dispositivo; si la persona elige otro, Material UI lo recuerda en el navegador.
export function AppTheme({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <ColorDeLaBarra />
      {children}
    </ThemeProvider>
  )
}

// La barra del navegador toma el papel del modo escogido con el botón sol/luna, no el del celular
// (maqueta 8 de la sesión 27). index.html trae el color de cada modo del sistema para antes de que
// cargue la app. Chrome de Android usa este color; Safari, según la versión, puede ignorarlo.
function ColorDeLaBarra() {
  const { mode, systemMode } = useColorScheme()
  const modo = mode === 'system' ? systemMode : mode
  useEffect(() => {
    if (!modo) return
    const papel = modo === 'dark' ? darkColors.paper : lightColors.paper
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute('content', papel))
  }, [modo])
  return null
}
