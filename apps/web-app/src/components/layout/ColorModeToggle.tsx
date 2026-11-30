import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlined from '@mui/icons-material/LightModeOutlined'
import IconButton from '@mui/material/IconButton'
import { useColorScheme } from '@mui/material/styles'

// Botón sol/luna, como el de Android. Material UI guarda la elección en el navegador.
// `flotante`: en la pantalla de bienvenida va sin borde, con una sombra suave (sesión 17).
export function ColorModeToggle({ flotante = false }: { flotante?: boolean }) {
  const { mode, systemMode, setMode } = useColorScheme()
  // Material UI no conoce el modo en el primer render; el botón aparece un instante después.
  if (!mode) return null

  const isDark = (mode === 'system' ? systemMode : mode) === 'dark'
  const label = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'

  return (
    <IconButton
      aria-label={label}
      title={label}
      onClick={() => setMode(isDark ? 'light' : 'dark')}
      sx={(theme) => ({
        width: 44,
        height: 44,
        color: 'text.primary',
        bgcolor: 'background.paper',
        ...(flotante
          ? {
              // La sombra toma el color de la tinta: oscura en modo claro y clara en modo oscuro.
              boxShadow: `0 2px 8px ${theme.alpha((theme.vars || theme).palette.text.primary, 0.14)}, 0 1px 2px ${theme.alpha((theme.vars || theme).palette.text.primary, 0.08)}`,
              // Invisible en el modo normal. El modo de alto contraste de Windows quita la sombra y
              // pinta este contorno, para que el botón siga teniendo su forma (decisión de Ivan del
              // 30/11/2026, después de la revisión de código).
              outline: '1px solid transparent',
              '&:hover': {
                bgcolor: 'background.paper',
                boxShadow: `0 4px 12px ${theme.alpha((theme.vars || theme).palette.text.primary, 0.18)}, 0 1px 2px ${theme.alpha((theme.vars || theme).palette.text.primary, 0.1)}`,
              },
            }
          : { border: 1, borderColor: 'divider' }),
      })}
    >
      {isDark ? <LightModeOutlined fontSize="small" /> : <DarkModeOutlined fontSize="small" />}
    </IconButton>
  )
}
