import Add from '@mui/icons-material/Add'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { listarVehiculos } from '../../api/vehiculos.api.ts'
import { Bahia } from '../../components/Bahia.tsx'
import { Cifra } from '../../components/Cifra.tsx'
import { EmptyState } from '../../components/EmptyState.tsx'
import { Placa } from '../../components/Placa.tsx'
import { AppShell } from '../../components/layout/AppShell.tsx'
import type { Flota, Vehiculo } from '../../types/vehiculo.ts'
import { BotonCerrarSesion } from '../auth/BotonCerrarSesion.tsx'
import { ProximosVencimientos } from '../documentos/ProximosVencimientos.tsx'
import { useAcceso } from '../auth/acceso-context.ts'
import { AvisoExito } from '../../components/AvisoExito.tsx'
import { Dato } from './Dato.tsx'
import { EstadoDeCarga } from '../../components/EstadoDeCarga.tsx'
import { EtiquetasVehiculo } from './EtiquetasVehiculo.tsx'
import { useDatosRemotos } from '../../utils/useDatosRemotos.ts'

// Pantalla 08 de la evidencia de sesión 3: los conteos, los próximos vencimientos
// de los documentos y una tarjeta por vehículo.
export function PaginaFlota() {
  const { titular } = useAcceso()
  const carga = useDatosRemotos(listarVehiculos)

  return (
    <AppShell acciones={<BotonCerrarSesion />}>
      <title>Mis vehículos · Control Vehicular</title>
      <AvisoExito />
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ justifyContent: 'space-between', alignItems: { sm: 'flex-end' }, mb: 3 }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>
            Hola, {titular?.nombre}
          </Typography>
          <Typography variant="h1">Mis vehículos</Typography>
        </Box>
        <Button component={Link} to="/vehiculos/nuevo" variant="contained" startIcon={<Add />}>
          Agregar vehículo
        </Button>
      </Stack>
      <EstadoDeCarga carga={carga} textoCargando="Cargando tus vehículos…">
        {carga.datos && <ContenidoFlota flota={carga.datos} />}
      </EstadoDeCarga>
    </AppShell>
  )
}

function ContenidoFlota({ flota }: { flota: Flota }) {
  const { vehiculos, conteos, vencimientos } = flota
  if (vehiculos.length === 0) {
    return (
      <EmptyState
        title="Aún no tienes vehículos"
        description="Agrega el primero con el botón «Agregar vehículo»."
      />
    )
  }

  return (
    <Stack spacing={3}>
      {/* Desde 900 px, los conteos van en una columna al lado de los vencimientos, y las dos
          tarjetas miden lo mismo (decisión de Ivan del 29/11/2026, sesión 17). Por debajo, la
          franja de conteos va arriba y los vencimientos debajo. El orden del código es el de
          lectura y del tabulador en los dos casos. */}
      <Box
        sx={{
          display: 'grid',
          gap: { xs: 3, md: 2 },
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '260px minmax(0, 1fr)' },
        }}
      >
        {/* «Activos»: los conteos no cuentan los vehículos desactivados. */}
        <Card
          component="dl"
          sx={{
            m: 0,
            display: 'grid',
            // En la franja, la primera columna es más ancha para que «Vehículos activos» quepa en una
            // línea (decisión de Ivan del 6/12/2026). Por debajo de 360 px no cabe igual, y las tres
            // columnas iguales evitan que «Particulares» se parta a mitad de palabra. Ese límite va en
            // em para que también se aplique cuando la letra del navegador es más grande.
            gridTemplateColumns: {
              xs: 'minmax(0, 1.5fr) repeat(2, minmax(0, 1fr))',
              md: 'minmax(0, 1fr)',
            },
            '@media (max-width: 22.49em)': { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' },
            // En la columna, las tres filas se reparten el alto de la tarjeta.
            gridAutoRows: { md: '1fr' },
          }}
        >
          <Conteo etiqueta={conteos.vehiculos === 1 ? 'Vehículo activo' : 'Vehículos activos'} valor={conteos.vehiculos} />
          <Conteo etiqueta={conteos.taxis === 1 ? 'Taxi' : 'Taxis'} valor={conteos.taxis} />
          <Conteo etiqueta={conteos.particulares === 1 ? 'Particular' : 'Particulares'} valor={conteos.particulares} />
        </Card>
        <ProximosVencimientos
          vencimientos={vencimientos}
          tipos={Object.fromEntries(vehiculos.map((vehiculo) => [vehiculo.id, vehiculo.tipo]))}
        />
      </Box>
      <Box
        component="ul"
        sx={{
          listStyle: 'none',
          p: 0,
          m: 0,
          display: 'grid',
          gap: 2,
          // minmax(0, …): sin él, una línea larga que no se parte ensancha la
          // columna y la página se desplaza a lo ancho en el celular.
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            sm: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(3, minmax(0, 1fr))',
          },
        }}
      >
        {vehiculos.map((vehiculo) => (
          <li key={vehiculo.id}>
            <TarjetaVehiculo vehiculo={vehiculo} />
          </li>
        ))}
      </Box>
    </Stack>
  )
}

function Conteo({ etiqueta, valor }: { etiqueta: string; valor: number }) {
  return (
    <Box
      sx={{
        minWidth: 0,
        display: 'flex',
        // En la franja, el número va abajo: si una etiqueta baja a dos líneas («Vehículos activos»
        // a 360 px), los tres números siguen a la misma altura. Allí la etiqueta y el número van
        // centrados (decisión de Ivan del 6/12/2026). En la columna, el número va a la derecha.
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: 'space-between',
        alignItems: 'center',
        textAlign: { xs: 'center', md: 'left' },
        columnGap: 1.5,
        py: { xs: 1.5, sm: 1.75, md: 1.25 },
        // En el celular, menos margen a los lados deja más espacio a las etiquetas.
        px: { xs: '10px', sm: 2.5 },
        '@media (max-width: 22.49em)': { px: 1 },
        // Una línea entre cada conteo: a la izquierda en la franja y arriba en la columna.
        borderStyle: 'solid',
        borderColor: 'divider',
        borderWidth: 0,
        borderLeftWidth: { xs: 1, md: 0 },
        borderTopWidth: { xs: 0, md: 1 },
        '&:first-of-type': { borderLeftWidth: 0, borderTopWidth: 0 },
      }}
    >
      {/* En el celular, la etiqueta va en letra normal: en mayúscula, «PARTICULARES» no cabe a 360 px
          (decisión de Ivan del 27/11/2026). */}
      <Typography
        component="dt"
        variant="overline"
        sx={{
          display: 'block',
          color: 'text.secondary',
          overflowWrap: 'anywhere',
          textTransform: { xs: 'none', sm: 'uppercase' },
          letterSpacing: { xs: 0, sm: '0.12em' },
          fontSize: { xs: '0.75rem', sm: '0.6875rem' },
        }}
      >
        {etiqueta}
      </Typography>
      {/* En la franja (celular y tableta), 24 px; en la columna de escritorio, 22 px (decisión de
          Ivan del 6/12/2026). */}
      <Typography component="dd" sx={{ m: 0, fontWeight: 700, fontSize: '1.5rem', lineHeight: '2rem', typography: { md: 'h3' } }}>
        {valor}
      </Typography>
    </Box>
  )
}

// Toda la tarjeta es un enlace al detalle: arriba el carro en su bahía y abajo sus datos.
function TarjetaVehiculo({ vehiculo }: { vehiculo: Vehiculo }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardActionArea
        component={Link}
        to={`/vehiculos/${vehiculo.id}`}
        sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}
      >
        <Bahia vehiculo={vehiculo} />
        <Stack spacing={1.25} sx={{ p: 2, flex: 1, minWidth: 0 }}>
          <Typography component="h2" sx={{ m: 0 }}>
            <Placa placa={vehiculo.placa} tipo={vehiculo.tipo} />
          </Typography>
          <Typography color="text.secondary" noWrap>
            {vehiculo.marca} · {vehiculo.modelo}
          </Typography>
          <EtiquetasVehiculo vehiculo={vehiculo} />
          {vehiculo.tipo === 'TAXI' && (
            <Box
              component="dl"
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                columnGap: 2,
                rowGap: 1.5,
                m: 0,
                pt: 1.5,
                borderTop: 1,
                borderColor: 'divider',
              }}
            >
              <Dato nombre="Conductor">{vehiculo.conductor ?? 'Sin conductor'}</Dato>
              <Dato nombre="Cuota diaria">
                {vehiculo.cuota_diaria === null ? '—' : <Cifra valor={vehiculo.cuota_diaria} />}
              </Dato>
            </Box>
          )}
        </Stack>
      </CardActionArea>
    </Card>
  )
}
