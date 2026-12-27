import { useEffect, useId, useRef, useState } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import { desactivarCategoria } from '../../api/gastos.api.ts'
import type { Categoria } from '../../types/gasto.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { comoApiError } from '../../api/api-client.ts'
import { nombreDeLaCategoria } from './categoria-formulario.ts'
import { useCerrarConAtras } from '../../utils/useCerrarConAtras.ts'

interface DialogoDesactivarCategoriaProps {
  // null cuando está cerrado.
  categoria: Categoria | null
  // huboError: la página recarga la lista, porque pudo cambiar en otra pestaña.
  onCerrar: (huboError: boolean) => void
  onHecho: (categoria: Categoria) => void
  // Cuando terminó de cerrarse y la página vuelve a estar disponible para el lector de pantalla.
  onCerrado: () => void
}

// Pantalla 25 de la evidencia de sesión 3. Explica qué pasa con los gastos
// antes de desactivar. Como los demás diálogos, el foco empieza en «Cancelar».
export function DialogoDesactivarCategoria({ categoria, onCerrar, onHecho, onCerrado }: DialogoDesactivarCategoriaProps) {
  const { conSesion } = useAcceso()
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const botonCancelar = useRef<HTMLButtonElement>(null)
  const idTexto = useId()
  // Mientras se cierra, el diálogo sigue mostrando la categoría que tenía.
  const [mostrada, setMostrada] = useState(categoria)
  if (categoria && categoria !== mostrada) setMostrada(categoria)

  useEffect(() => {
    if (error) botonCancelar.current?.focus()
  }, [error])

  function cerrar() {
    if (enviando) return
    onCerrar(error !== null)
    setError(null)
  }

  async function confirmar() {
    if (!categoria) return
    setEnviando(true)
    setError(null)
    try {
      await conSesion((token) => desactivarCategoria(categoria.id, token))
      setEnviando(false)
      onHecho(categoria)
    } catch (e) {
      setEnviando(false)
      setError(comoApiError(e).message)
    }
  }

  useCerrarConAtras(categoria !== null, cerrar)

  return (
    <Dialog
      open={categoria !== null}
      onClose={cerrar}
      aria-describedby={idTexto}
      maxWidth="xs"
      fullWidth
      slotProps={{ transition: { onEntered: () => botonCancelar.current?.focus(), onExited: onCerrado } }}
    >
      <DialogTitle sx={{ overflowWrap: 'anywhere' }}>
        {mostrada ? `¿Desactivar ${nombreDeLaCategoria(mostrada)}?` : '¿Desactivar la categoría?'}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id={idTexto}>
          {/* P3 de la maqueta del 26/12/2026, sesión 32. */}
          {mostrada?.es_ahorro_prima
            ? 'Los ingresos del taxi dejarán de guardar los $\u00a05.000 para la prima. Los ahorros ya guardados se conservan, y puedes volver a activarla cuando quieras.'
            : 'Dejará de aparecer al registrar gastos nuevos. Los gastos que ya la usan la conservan, y puedes volver a activarla cuando quieras.'}
        </DialogContentText>
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </DialogContent>
      {/* En el celular, con 24 px a los lados, «Desactivando…» no cabía junto a «Cancelar» y los botones se
          partían en dos renglones (M4 de la maqueta del 22/12/2026, sesión 29). */}
      <DialogActions sx={{ px: { xs: 2, sm: 3 }, pb: 2.5, gap: 1, flexWrap: 'wrap' }}>
        <Button onClick={cerrar} disabled={enviando} ref={botonCancelar}>
          Cancelar
        </Button>
        <Button onClick={confirmar} disabled={enviando} variant="contained">
          {enviando ? 'Desactivando…' : 'Desactivar'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
