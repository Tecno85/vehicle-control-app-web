import { useEffect, useId, useRef, useState } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import { eliminarGasto } from '../../api/gastos.api.ts'
import type { Gasto } from '../../types/gasto.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { comoApiError } from '../../api/api-client.ts'
import { nombreDelGasto } from './gasto-formato.ts'
import { useCerrarConAtras } from '../../utils/useCerrarConAtras.ts'

interface DialogoEliminarGastoProps {
  // null cuando está cerrado.
  gasto: Gasto | null
  // huboError: la página recarga la lista, porque pudo cambiar en otra pestaña.
  onCerrar: (huboError: boolean) => void
  onHecho: (gasto: Gasto) => void
}

// Pantalla 22 de la evidencia de sesión 3, como el diálogo de eliminar un
// ingreso: el foco empieza en «Cancelar», la opción que no cambia nada, y
// Material UI lo devuelve al botón que abrió el diálogo al cerrarlo.
export function DialogoEliminarGasto({ gasto, onCerrar, onHecho }: DialogoEliminarGastoProps) {
  const { conSesion } = useAcceso()
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const botonCancelar = useRef<HTMLButtonElement>(null)
  const idTexto = useId()
  // Mientras se cierra, el diálogo sigue mostrando el gasto que tenía.
  const [mostrado, setMostrado] = useState(gasto)
  if (gasto && gasto !== mostrado) setMostrado(gasto)

  // Mientras espera, los botones se desactivan y pierden el foco; si falla,
  // vuelve a «Cancelar», desde donde se lee el aviso y se puede cerrar.
  useEffect(() => {
    if (error) botonCancelar.current?.focus()
  }, [error])

  function cerrar() {
    if (enviando) return
    onCerrar(error !== null)
    setError(null)
  }

  async function confirmar() {
    if (!gasto) return
    setEnviando(true)
    setError(null)
    try {
      await conSesion((token) => eliminarGasto(gasto.id, token))
      setEnviando(false)
      onHecho(gasto)
    } catch (e) {
      setEnviando(false)
      setError(comoApiError(e).message)
    }
  }

  useCerrarConAtras(gasto !== null, cerrar)

  return (
    <Dialog
      open={gasto !== null}
      onClose={cerrar}
      aria-describedby={idTexto}
      maxWidth="xs"
      fullWidth
      slotProps={{ transition: { onEntered: () => botonCancelar.current?.focus() } }}
    >
      <DialogTitle sx={{ overflowWrap: 'anywhere' }}>{mostrado ? `¿Eliminar ${nombreDelGasto(mostrado)}?` : '¿Eliminar el gasto?'}</DialogTitle>
      <DialogContent>
        <DialogContentText id={idTexto}>Se borra para siempre y cambia los totales del vehículo.</DialogContentText>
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
