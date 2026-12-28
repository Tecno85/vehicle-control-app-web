import { useState, useSyncExternalStore, type MouseEvent, type ReactNode } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { ES_ANDROID } from '../../utils/es-android.ts'
import { ahoraNo, estadoInstalar, instalar, suscribirInstalar } from './instalar.ts'

// Aviso para dejar la app en el celular o en el computador, encima de la tarjeta de ingreso (sesiones
// 27 y 34). Solo aparece donde el navegador permite instalar y la app aún no está instalada. «Crear»
// abre la ventana del navegador, que siempre pide confirmar. Cuando la app queda instalada, el aviso
// cambia por «Listo»: la página no puede abrirla sola en Android, y sin él no se sabía si funcionó.
// Si el permiso del navegador llega con el formulario ya a la vista, el aviso espera a la próxima vez que
// se abra la página: al entrar tarde bajaba las casillas mientras se escribía (revisión de código, sesión 34).
// `alCerrar` recibe si se cerró con el teclado, para que la página le pase el foco a la casilla del
// correo sin abrir el teclado del celular.
export function AvisoInstalar({ alCerrar }: { alCerrar: (conTeclado: boolean) => void }) {
  const estado = useSyncExternalStore(suscribirInstalar, estadoInstalar)
  const [aTiempo] = useState(estado !== 'no')
  const creando = estado === 'creando'

  // Un clic con el teclado (Enter o espacio) llega con detail 0.
  const cerrarCon = (accion: () => unknown) => (evento: MouseEvent) => {
    void accion()
    alCerrar(evento.detail === 0)
  }

  if (!aTiempo) return null

  return (
    <>
      {(estado === 'disponible' || creando) && (
        <Box component="section" aria-label="Instalar la app">
          <Caja titulo="Ten Control Vehicular a la mano" texto="Crea un acceso directo y ábrela con un toque.">
            {/* En el celular, los botones bajan debajo del texto y se alinean a la derecha. */}
            <Box sx={{ display: 'flex', gap: 0.5, ml: 'auto' }}>
              <Button size="small" onClick={cerrarCon(ahoraNo)}>
                Ahora no
              </Button>
              <Button size="small" variant="contained" disabled={creando} onClick={cerrarCon(instalar)}>
                {creando ? 'Creando…' : 'Crear'}
              </Button>
            </Box>
          </Caja>
        </Box>
      )}
      {/* Siempre presente, para que el lector de pantalla anuncie el mensaje cuando aparece. */}
      <div role="status">
        {estado === 'instalada' && (
          <Caja
            titulo="Listo, ya tienes el acceso directo"
            texto="La próxima vez, abre Control Vehicular desde su ícono. Ahora puedes ingresar aquí mismo."
          />
        )}
      </div>
    </>
  )
}

function Caja({ titulo, texto, children }: { titulo: string; texto: string; children?: ReactNode }) {
  return (
    <Box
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
      <Box component="img" src={ES_ANDROID ? '/icono-android-192.png' : '/icono-192.png'} alt="" sx={{ width: 40, height: 40, borderRadius: '9px', flexShrink: 0 }} />
      <Box sx={{ flex: '1 1 160px', minWidth: 0 }}>
        <Typography sx={{ fontWeight: 700, lineHeight: 1.3 }}>{titulo}</Typography>
        <Typography variant="body2" sx={{ lineHeight: 1.3 }}>
          {texto}
        </Typography>
      </Box>
      {children}
    </Box>
  )
}
