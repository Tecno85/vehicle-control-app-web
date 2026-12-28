import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import { imagenesBienvenida } from '../../assets/marca/imagenes.ts'
import { ColorModeToggle } from './ColorModeToggle.tsx'
import { FirmaAlPie } from './FirmaAlPie.tsx'
import { MapaDeRuta } from './MapaDeRuta.tsx'

// Desde 600 px, la distancia de la vía a la tarjeta: 14 px en una pantalla de 650 px de alto, 22 px en
// una de 800, y no pasa de 30 px. Es la mitad de la que había hasta el 30/11/2026; la otra mitad se
// pasó al espacio entre la tarjeta y la firma (decisión de Ivan), así que el alto total no cambia.
// En svh (el alto con las barras del navegador a la vista) y no en dvh: dvh cambia cuando aparecen o
// se esconden las barras o el teclado, y la bienvenida podía saltar (revisión de las skills de la sesión 27).
const VIA_TARJETA = 'clamp(14px, 5.335svh - 20.5px, 30px)'

// Estructura del ingreso y de la comprobación de sesión, con el estilo «Bitácora de ruta»: arriba
// el nombre y los dos carros, que se apoyan en una vía oscura con la línea amarilla discontinua;
// debajo, separada de la vía, la tarjeta; al fondo, el mapa de curvas de nivel, y al pie, la firma.
// Las medidas son las de las maquetas de la sesión 17 (opción 5, decisión de Ivan del 30/11/2026).
// El espacio crece con la altura de la pantalla y el conjunto, con la firma justo debajo de la
// tarjeta, queda un poco por encima del centro (opción 2 de la maqueta del centrado, decisión de
// Ivan del 30/11/2026). Desde el 6/12/2026 también en el celular, por decisión de Ivan: hasta ese
// día no crecía allí, para que la casilla del correo quedara en la mitad de arriba, que el teclado
// no tapa. Centrado, en un celular alto la casilla queda un poco por debajo de esa mitad; se espera
// que al tocarla el navegador la suba para que se vea, pero solo se comprobó en la emulación de
// Chrome, no con el teclado de un celular real.
// `antes`: lo que va encima de la tarjeta, como el aviso para instalar la app en el ingreso.
export function PantallaBienvenida({ children, antes }: { children: ReactNode; antes?: ReactNode }) {
  return (
    <Box
      sx={{
        // El botón de modo se ubica respecto a esta caja, y el mapa queda detrás de su contenido.
        position: 'relative',
        isolation: 'isolate',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100svh',
        // El alto que sobra se reparte 40 % arriba y 60 % abajo. Si no sobra, no ocupan nada.
        '&::before, &::after': { content: '""' },
        '&::before': { flex: '2 1 0' },
        '&::after': { flex: '3 1 0' },
      }}
    >
      <MapaDeRuta />
      <Box
        component="header"
        sx={{ textAlign: 'center', pt: { xs: 3.5, sm: 5 }, px: { xs: 2.5, sm: 3 } }}
      >
        <Box sx={{ position: 'absolute', top: { xs: 12, sm: 20 }, right: { xs: 12, sm: 24 } }}>
          <ColorModeToggle flotante />
        </Box>
        {/* El nombre de la app, más grande que el título de la tarjeta por ser lo más importante
            (decisión de Ivan del 30/11/2026): 40 px desde 600 px y 28 en el celular. Por debajo de
            360 px queda en 24, porque más grande lo tapa el botón de modo. Desde 600 px, el alto de
            línea es justo para que en una pantalla de 800 px de alto todo siga cabiendo. */}
        <Typography
          component="p"
          sx={(theme) => ({
            fontSize: '1.5rem',
            lineHeight: '1.875rem',
            letterSpacing: '-0.01em',
            fontWeight: 700,
            // Con un límite arriba, para que no le gane a la medida de escritorio.
            [`@media (min-width: 360px) and (max-width: ${theme.breakpoints.values.sm - 0.05}px)`]: {
              fontSize: '1.75rem',
              lineHeight: '2.125rem',
            },
            [theme.breakpoints.up('sm')]: { fontSize: '2.5rem', lineHeight: '2.75rem' },
          })}
        >
          Control Vehicular
        </Typography>
        {/* Desde 600 px, 6 px más separada del nombre que en el celular; esos 6 px se quitan entre la
            frase y los carros (decisión de Ivan del 30/11/2026). */}
        <Typography
          color="textSecondary"
          sx={{ mt: { xs: '4px', sm: '10px' }, mx: 'auto', maxWidth: '28em', typography: { xs: 'body2', sm: 'body1' } }}
        >
          Organiza la información de tus vehículos en un solo lugar.
        </Typography>
        <CarrosDeBienvenida />
      </Box>
      {/* La vía: solo decoración. Se desvanece hacia los lados y hacia abajo, para fundirse con el
          papel en lugar de cortarse en seco (decisión de Ivan del 29/11/2026). */}
      <Box
        aria-hidden
        sx={(theme) => ({
          position: 'relative',
          height: { xs: 56, sm: 72 },
          bgcolor: (theme.vars || theme).palette.road,
          maskImage:
            'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent), linear-gradient(#000 80%, transparent)',
          maskComposite: 'intersect',
          '&::after': {
            content: '""',
            position: 'absolute',
            insetInline: 0,
            top: '50%',
            height: 4,
            mt: '2px',
            backgroundImage: `repeating-linear-gradient(90deg, ${(theme.vars || theme).palette.primary.main} 0 40px, transparent 40px 68px)`,
          },
        })}
      />
      <Box
        component="main"
        sx={{
          mt: { xs: '16px', sm: VIA_TARJETA },
          px: { xs: 2, sm: 3 },
          pb: { xs: 4, sm: `calc(24px + ${VIA_TARJETA})` },
        }}
      >
        {antes}
        {/* Un borde apenas visible y una sombra suave la separan de la vía y del papel. */}
        <Card
          sx={(theme) => ({
            maxWidth: 440,
            mx: 'auto',
            pt: { xs: 2.5, sm: 3.5 },
            px: { xs: 2.5, sm: 4 },
            pb: { xs: 3, sm: 4 },
            borderRadius: '16px',
            borderColor: 'rgba(0, 0, 0, 0.06)',
            boxShadow: '0 12px 32px rgba(20, 24, 31, 0.08), 0 2px 6px rgba(20, 24, 31, 0.05)',
            ...theme.applyStyles('dark', {
              borderColor: 'rgba(255, 255, 255, 0.08)',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
            }),
          })}
        >
          {children}
        </Card>
      </Box>
      <FirmaAlPie />
    </Box>
  )
}

// El sedán y el taxi separados, mirando hacia el mismo lado, cada uno con una sombra suave donde
// toca la vía. Son decorativos: el nombre de la app está escrito arriba. Son lo más grande de la
// pantalla al abrirla, por eso se piden primero. Con position: relative quedan por encima de la vía.
// Desde 600 px, la distancia a la frase va de 34 px de margen en una pantalla de 650 px de alto a
// 50 px en una de 800, y no pasa de 66 px: 6 px menos que antes, que pasaron a separar la frase del
// nombre.
export function CarrosDeBienvenida() {
  return (
    <Box
      sx={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        gap: { xs: '20px', sm: '64px' },
        mt: { xs: '24px', sm: 'clamp(34px, 12svh - 46px, 66px)' },
        mb: { xs: '-22px', sm: '-30px' },
      }}
    >
      {imagenesBienvenida.map((imagen) => (
        <Box
          key={imagen.src}
          sx={{
            position: 'relative',
            width: { xs: 132, sm: 200 },
            '&::after': {
              content: '""',
              position: 'absolute',
              insetInline: '6%',
              bottom: -5,
              height: 14,
              background: 'radial-gradient(ellipse at center, rgba(0, 0, 0, 0.55), transparent 70%)',
            },
          }}
        >
          <Box
            component="img"
            {...imagen}
            alt=""
            fetchPriority="high"
            sx={{
              position: 'relative',
              zIndex: 1,
              display: 'block',
              width: '100%',
              height: 'auto',
              filter: 'drop-shadow(0 4px 3px rgba(0, 0, 0, 0.18))',
            }}
          />
        </Box>
      ))}
    </Box>
  )
}
