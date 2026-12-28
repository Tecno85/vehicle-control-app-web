import { useSyncExternalStore, type MouseEvent } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { ahoraNo, instalar, sePuedeInstalar, suscribirInstalar } from './instalar.ts'

// Aviso para dejar la app en el celular o el computador, encima de la tarjeta de ingreso (sesiones 27 y
// 34): el ícono de la placa, para qué sirve, «Instalar» y «Ahora no». El botón dice «Instalar» porque
// así lo llama la ventana del navegador que se abre después. Solo aparece donde el
// navegador permite instalar y la app aún no está instalada. `alCerrar` recibe si se cerró con el
// teclado, para que la página le pase el foco a la casilla del correo sin abrir el teclado del celular.
export function AvisoInstalar({ alCerrar }: { alCerrar: (conTeclado: boolean) => void }) {
  const visible = useSyncExternalStore(suscribirInstalar, sePuedeInstalar, () => false)
  if (!visible) return null

  // Un clic con el teclado (Enter o espacio) llega con detail 0.
  const cerrarCon = (accion: () => unknown) => (evento: MouseEvent) => {
    void accion()
    alCerrar(evento.detail === 0)
  }

  return (
    <Box
      component="section"
      aria-label="Instalar la app"
      sx={{
        maxWidth: 440,
        mx: 'auto',
        mb: 2,
        p: 1.5,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        columnGap: 1.5,
        rowGap: 1,
        borderRadius: '12px',
        // El fondo de los avisos informativos: la tinta llega a 4,5:1 sobre él.
        bgcolor: 'Alert.infoStandardBg',
      }}
    >
      <Box component="img" src="/icono-192.png" alt="" sx={{ width: 40, height: 40, borderRadius: '9px', flexShrink: 0 }} />
      <Box sx={{ flex: '1 1 160px', minWidth: 0 }}>
        <Typography sx={{ fontWeight: 700, lineHeight: 1.3 }}>Ten Control Vehicular a la mano</Typography>
        <Typography variant="body2" sx={{ lineHeight: 1.3 }}>
          Crea un acceso directo y ábrela con un toque.
        </Typography>
      </Box>
      {/* En el celular, los botones bajan debajo del texto y se alinean a la derecha. */}
      <Box sx={{ display: 'flex', gap: 0.5, ml: 'auto' }}>
        <Button size="small" onClick={cerrarCon(ahoraNo)}>
          Ahora no
        </Button>
        <Button size="small" variant="contained" onClick={cerrarCon(instalar)}>
          Instalar
        </Button>
      </Box>
    </Box>
  )
}
