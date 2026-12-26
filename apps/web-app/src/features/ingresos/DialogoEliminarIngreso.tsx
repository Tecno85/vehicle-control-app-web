import { useEffect, useId, useRef, useState } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import { eliminarIngreso } from '../../api/vehiculos.api.ts'
import type { Ingreso } from '../../types/vehiculo.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { comoApiError } from '../../api/api-client.ts'
import { formatearFecha } from '../../utils/fechas.ts'
import { formatearPesos } from '../../utils/formato.ts'
import { useCerrarConAtras } from '../../utils/useCerrarConAtras.ts'

interface DialogoEliminarIngresoProps {
  // null cuando está cerrado.
  ingreso: Ingreso | null
  // huboError: la página recarga la lista, porque pudo cambiar en otra pestaña.
  onCerrar: (huboError: boolean) => void
  onHecho: (ingreso: Ingreso) => void
}

// Pantalla 32 de la evidencia de sesión 3, como el diálogo de quitar un
// vehículo: el foco empieza en «Cancelar», la opción que no cambia nada, y
// Material UI lo devuelve al botón que abrió el diálogo al cerrarlo.
export function DialogoEliminarIngreso({ ingreso, onCerrar, onHecho }: DialogoEliminarIngresoProps) {
  const { conSesion } = useAcceso()
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const botonCancelar = useRef<HTMLButtonElement>(null)
  const idTexto = useId()
  // Mientras se cierra, el diálogo sigue mostrando el ingreso que tenía.
  const [mostrado, setMostrado] = useState(ingreso)
  if (ingreso && ingreso !== mostrado) setMostrado(ingreso)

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
    if (!ingreso) return
    setEnviando(true)
    setError(null)
    try {
      await conSesion((token) => eliminarIngreso(ingreso.id, token))
      setEnviando(false)
      onHecho(ingreso)
    } catch (e) {
      setEnviando(false)
      setError(comoApiError(e).message)
    }
  }

  useCerrarConAtras(ingreso !== null, cerrar)

  return (
    <Dialog
      open={ingreso !== null}
      onClose={cerrar}
      aria-describedby={idTexto}
      maxWidth="xs"
      fullWidth
      slotProps={{ transition: { onEntered: () => botonCancelar.current?.focus() } }}
    >
      <DialogTitle>{mostrado ? `¿Eliminar el ingreso de ${formatearPesos(mostrado.valor)} del ${formatearFecha(mostrado.fecha)}?` : '¿Eliminar el ingreso?'}</DialogTitle>
      <DialogContent>
        <DialogContentText id={idTexto}>
          {mostrado && mostrado.ahorro_prima !== null
            ? `Se borra para siempre, junto con su ahorro de ${formatearPesos(mostrado.ahorro_prima)} para la prima, y cambia los totales del vehículo.`
            : 'Se borra para siempre y cambia los totales del vehículo.'}
        </DialogContentText>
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
