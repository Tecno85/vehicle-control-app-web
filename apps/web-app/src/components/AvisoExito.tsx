import { useEffect, useRef, useState, type ReactNode } from 'react'
import Alert from '@mui/material/Alert'
import type { SxProps, Theme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import { useLocation, useNavigate } from 'react-router'

// Clave del estado de la navegación con el que una página le pasa a la
// siguiente el aviso de éxito («Vehículo guardado.»).
export interface EstadoConAviso {
  aviso: string
}

function avisoDe(estado: unknown): string | null {
  if (typeof estado !== 'object' || estado === null) return null
  const aviso = (estado as Partial<EstadoConAviso>).aviso
  return typeof aviso === 'string' ? aviso : null
}

// Aviso de éxito que llega con la navegación, por ejemplo «Vehículo guardado.».
// Es un aviso dentro de la página y no uno flotante que se esconde solo: así se
// puede leer con calma. La región role="status" está desde que se abre la
// página, y el texto llega un momento después: si llegaran juntos, el lector
// de pantalla podría no anunciarlo.
export function AvisoExito() {
  const { pathname, search, state } = useLocation()
  const navigate = useNavigate()
  const avisoNuevo = avisoDe(state)
  const [aviso, setAviso] = useState<string | null>(null)
  // Cuenta los avisos para que el sello vuelva a caer al guardar otra vez, aunque el texto se repita.
  const [vez, setVez] = useState(0)
  const region = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!avisoNuevo) return
    const espera = setTimeout(() => {
      setAviso(avisoNuevo)
      setVez((anterior) => anterior + 1)
      // Se borra de la navegación para que no se repita al recargar la página.
      // La dirección se conserva, con su ?mes= si lo tiene.
      navigate({ pathname, search }, { replace: true, state: null })
    }, 100)
    return () => clearTimeout(espera)
  }, [avisoNuevo, navigate, pathname, search])

  // Al intentar guardar otra vez, se quita el aviso del guardado anterior: si el intento nuevo falla,
  // no quedan juntos el aviso verde y el error (UX11 de la auditoría de UX/UI de la sesión 28). Si se
  // guarda, llega el aviso nuevo.
  useEffect(() => {
    if (!aviso) return
    const quitar = () => setAviso(null)
    document.addEventListener('submit', quitar, true)
    return () => document.removeEventListener('submit', quitar, true)
  }, [aviso])

  // En el celular, al guardar desde el botón de abajo, el aviso queda arriba, fuera de la vista:
  // la página sube hasta él (revisión visual de la sesión 27). Si ya se ve, no se mueve nada.
  useEffect(() => {
    const caja = region.current
    if (vez === 0 || !caja || caja.getBoundingClientRect().top >= 0) return
    const suave = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    caja.scrollIntoView({ block: 'start', behavior: suave ? 'smooth' : 'auto' })
  }, [vez])

  return (
    <Box role="status" ref={region} sx={{ scrollMarginTop: 16 }}>
      {aviso && (
        <AvisoSellado key={vez} sx={{ mb: 2 }}>
          {aviso}
        </AvisoSellado>
      )}
    </Box>
  )
}

// El aviso de éxito con el sello: el ✓ cae como un sello de tinta sobre el papel y se queda
// quieto. Es corto (0,4 s) y sin «reducir movimiento»; con él, el aviso aparece sin moverse.
// Va dentro de una región role="status", que es la que anuncia el texto.
export function AvisoSellado({ children, sx }: { children: ReactNode; sx?: SxProps<Theme> }) {
  return (
    <Alert
      severity="success"
      role="none"
      sx={[
        {
          '@keyframes sellar': {
            from: { opacity: 0, transform: 'scale(1.9) rotate(-16deg)' },
            '55%': { opacity: 1, transform: 'scale(0.9) rotate(-3deg)' },
            to: { opacity: 1, transform: 'none' },
          },
          '@keyframes aparecer': { from: { opacity: 0 }, to: { opacity: 1 } },
          '@media (prefers-reduced-motion: no-preference)': {
            animation: 'aparecer 180ms ease-out both',
            '& .MuiAlert-icon': { animation: 'sellar 400ms cubic-bezier(0.2, 0.7, 0.3, 1) both' },
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Alert>
  )
}
