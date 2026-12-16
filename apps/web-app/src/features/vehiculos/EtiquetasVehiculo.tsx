import Stack from '@mui/material/Stack'
import { StatusChip } from '../../components/StatusChip.tsx'
import type { Vehiculo } from '../../types/vehiculo.ts'
import { nombreTipo } from './vehiculo-formato.ts'

// Tipo (con su punto), inDrive y Desactivado: la misma palabra del botón y de los avisos (sesión 27).
export function EtiquetasVehiculo({ vehiculo }: { vehiculo: Vehiculo }) {
  return (
    <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 0.75 }}>
      <StatusChip label={nombreTipo(vehiculo.tipo)} punto={vehiculo.tipo} />
      {vehiculo.habilitado_indrive && <StatusChip label="inDrive" />}
      {!vehiculo.activo && <StatusChip label="Desactivado" apagado />}
    </Stack>
  )
}
