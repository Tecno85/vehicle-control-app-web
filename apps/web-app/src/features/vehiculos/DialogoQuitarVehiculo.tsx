import { useEffect, useId, useRef, useState } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import { desactivarVehiculo, eliminarVehiculo } from '../../api/vehiculos.api.ts'
import type { Vehiculo } from '../../types/vehiculo.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { comoApiError } from '../../api/api-client.ts'
import { useCerrarConAtras } from '../../utils/useCerrarConAtras.ts'
import { recibeIngresos } from './vehiculo-formato.ts'

export type AccionQuitar = 'desactivar' | 'eliminar'

interface DialogoQuitarVehiculoProps {
  vehiculo: Vehiculo
  accion: AccionQuitar
  abierto: boolean
  // huboError: la página recarga el vehículo, porque pudo cambiar en otra pestaña.
  onCerrar: (huboError: boolean) => void
  onHecho: () => void
}

// Pantalla 28 de la evidencia de sesión 3. Usa el diálogo de Material UI, que
// encierra el foco mientras está abierto y lo devuelve al botón que lo abrió.
// Al abrir, Material UI enfoca el diálogo entero, y el lector de pantalla lee
// su título y su texto; al terminar la animación, el foco pasa a «Cancelar»,
// la opción que no cambia nada. Con autoFocus en el botón, la prueba en Chrome
// mostró que el foco se quedaba en el diálogo entero.
export function DialogoQuitarVehiculo({
  vehiculo,
  accion,
  abierto,
  onCerrar,
  onHecho,
}: DialogoQuitarVehiculoProps) {
  const { conSesion } = useAcceso()
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const botonCancelar = useRef<HTMLButtonElement>(null)
  const idTexto = useId()
  const eliminar = accion === 'eliminar'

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
    setEnviando(true)
    setError(null)
    try {
      await conSesion(async (token) => {
        if (eliminar) await eliminarVehiculo(vehiculo.id, token)
        else await desactivarVehiculo(vehiculo.id, token)
      })
      setEnviando(false)
      onHecho()
    } catch (e) {
      setEnviando(false)
      setError(comoApiError(e).message)
    }
  }

  const { placa } = vehiculo
  const texto = eliminar
    ? `${placa} no tiene ${recibeIngresos(vehiculo) ? 'ingresos, gastos' : 'gastos'} ni documentos. Se borra de tu flota para siempre y no se puede deshacer.`
    : `${placa} tiene registros, así que no se puede eliminar: se desactiva para conservarlos. Dejará de contar en tu flota y no recibirá registros nuevos. Podrás activarlo cuando quieras.`

  useCerrarConAtras(abierto, cerrar)

  return (
    <Dialog
      open={abierto}
      onClose={cerrar}
      aria-describedby={idTexto}
      maxWidth="xs"
      fullWidth
      slotProps={{ transition: { onEntered: () => botonCancelar.current?.focus() } }}
    >
      <DialogTitle>{eliminar ? `¿Eliminar ${placa}?` : `¿Desactivar ${placa}?`}</DialogTitle>
      <DialogContent>
        <DialogContentText id={idTexto}>{texto}</DialogContentText>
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
        <Button
          onClick={confirmar}
          disabled={enviando}
          variant="contained"
          color={eliminar ? 'error' : 'primary'}
        >
          {eliminar ? (enviando ? 'Eliminando…' : 'Eliminar') : enviando ? 'Desactivando…' : 'Desactivar'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
