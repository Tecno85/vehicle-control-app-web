import { useEffect, useId, useRef, useState } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import { eliminarDocumento } from '../../api/documentos.api.ts'
import type { Documento } from '../../types/documento.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { comoApiError } from '../../api/api-client.ts'
import { nombreDelDocumento } from './documento-formato.ts'
import { useCerrarConAtras } from '../../utils/useCerrarConAtras.ts'

interface DialogoEliminarDocumentoProps {
  // null cuando está cerrado.
  documento: Documento | null
  // huboError: la página recarga la lista, porque pudo cambiar en otra pestaña.
  onCerrar: (huboError: boolean) => void
  onHecho: (documento: Documento) => void
}

// Pantalla 30 de la evidencia de sesión 3, sin archivo en la primera versión.
// Como los demás diálogos de eliminar, el foco empieza en «Cancelar», la opción
// que no cambia nada, y Material UI lo devuelve al botón que lo abrió.
export function DialogoEliminarDocumento({ documento, onCerrar, onHecho }: DialogoEliminarDocumentoProps) {
  const { conSesion } = useAcceso()
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const botonCancelar = useRef<HTMLButtonElement>(null)
  const idTexto = useId()
  // Mientras se cierra, el diálogo sigue mostrando el documento que tenía.
  const [mostrado, setMostrado] = useState(documento)
  if (documento && documento !== mostrado) setMostrado(documento)

  // Si falla, el foco vuelve a «Cancelar», desde donde se lee el aviso y se puede cerrar.
  useEffect(() => {
    if (error) botonCancelar.current?.focus()
  }, [error])

  function cerrar() {
    if (enviando) return
    onCerrar(error !== null)
    setError(null)
  }

  async function confirmar() {
    if (!documento) return
    setEnviando(true)
    setError(null)
    try {
      await conSesion((token) => eliminarDocumento(documento.id, token))
      setEnviando(false)
      onHecho(documento)
    } catch (e) {
      setEnviando(false)
      setError(comoApiError(e).message)
    }
  }

  useCerrarConAtras(documento !== null, cerrar)

  return (
    <Dialog
      open={documento !== null}
      onClose={cerrar}
      aria-describedby={idTexto}
      maxWidth="xs"
      fullWidth
      slotProps={{ transition: { onEntered: () => botonCancelar.current?.focus() } }}
    >
      <DialogTitle sx={{ overflowWrap: 'anywhere' }}>
        {mostrado ? `¿Eliminar ${nombreDelDocumento(mostrado)}?` : '¿Eliminar el documento?'}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id={idTexto}>Se borra para siempre y no se puede deshacer.</DialogContentText>
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1, flexWrap: 'wrap' }}>
        <Button onClick={cerrar} disabled={enviando} ref={botonCancelar}>
          Cancelar
        </Button>
        <Button onClick={confirmar} disabled={enviando} variant="contained" color="error">
          {enviando ? 'Eliminando…' : 'Eliminar'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
