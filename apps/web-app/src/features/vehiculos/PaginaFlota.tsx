import { Fragment, useId } from 'react'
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
import { IndicadorEnlace } from '../../components/IndicadorEnlace.tsx'
import { visualmenteOculto } from '../../components/visualmente-oculto.ts'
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
import { saludoSegunHora } from '../../utils/fechas.ts'
import { recibeIngresos } from './vehiculo-formato.ts'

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
          <Typography color="textSecondary" sx={{ overflowWrap: 'anywhere' }}>
            {saludoSegunHora()}, {titular?.nombre}
          </Typography>
          <Typography variant="h1" sx={{ mt: 0.5 }}>
            Mis vehículos
          </Typography>
          {carga.datos && carga.datos.conteos.vehiculos > 0 && <LineaConteos conteos={carga.datos.conteos} />}
        </Box>
        {/* Con borde: se usa pocas veces y no compite con el registro de cada día (auditoría de UX/UI de
            la sesión 28, opción A de UX5). */}
        <Button component={Link} to="/vehiculos/nuevo" variant="outlined" startIcon={<Add />}>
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
  const { vehiculos, vencimientos } = flota
  if (vehiculos.length === 0) {
    return (
      <EmptyState
        title="Aún no tienes vehículos"
        description="Agrega el primero con el botón «Agregar vehículo»."
      />
    )
  }

  const activos = vehiculos.filter((vehiculo) => vehiculo.activo)
  const desactivados = vehiculos.filter((vehiculo) => !vehiculo.activo)
  return (
    <Stack spacing={3}>
      {activos.length > 0 ? (
        <>
          <ProximosVencimientos
            vencimientos={vencimientos}
            tipos={Object.fromEntries(vehiculos.map((vehiculo) => [vehiculo.id, vehiculo.tipo]))}
          />
          <GrupoActivos vehiculos={activos} />
        </>
      ) : (
        // Todos desactivados: sin conteos ni vencimientos, que solo cuentan los activos (revisión
        // de la sesión 23).
        <EmptyState
          title="No tienes vehículos activos"
          description="Agrega uno con el botón «Agregar vehículo» o vuelve a activar uno de los desactivados."
        />
      )}
      {desactivados.length > 0 && <GrupoDesactivados vehiculos={desactivados} />}
    </Stack>
  )
}

// Los activos llevan un título que solo oye el lector de pantalla, para que sus placas no queden
// al mismo nivel que «Documentos por renovar» (revisión de la sesión 23).
function GrupoActivos({ vehiculos }: { vehiculos: Vehiculo[] }) {
  const idTitulo = useId()
  return (
    <Box component="section" aria-labelledby={idTitulo} sx={{ position: 'relative' }}>
      <Typography component="h2" id={idTitulo} sx={visualmenteOculto}>
        Vehículos activos
      </Typography>
      <ListaVehiculos vehiculos={vehiculos} />
    </Box>
  )
}

// Los desactivados van aparte, al final, para que no se confundan con los que se cuentan arriba
// (revisión de la sesión 23).
function GrupoDesactivados({ vehiculos }: { vehiculos: Vehiculo[] }) {
  const idTitulo = useId()
  return (
    <Box component="section" aria-labelledby={idTitulo}>
      <Typography component="h2" variant="h3" id={idTitulo}>
        Desactivados
      </Typography>
      <Typography color="textSecondary" sx={{ mt: 0.5, mb: 2 }}>
        No reciben registros nuevos. Ábrelos para ver su historial o volver a activarlos.
      </Typography>
      <ListaVehiculos vehiculos={vehiculos} />
    </Box>
  )
}

// Los conteos van en una línea bajo el título (decisión de Ivan del 8/12/2026, sesión 23). Solo
// cuentan los vehículos activos.
function LineaConteos({ conteos }: { conteos: Flota['conteos'] }) {
  const partes = [
    `${conteos.vehiculos} ${conteos.vehiculos === 1 ? 'vehículo activo' : 'vehículos activos'}`,
    `${conteos.taxis} ${conteos.taxis === 1 ? 'taxi' : 'taxis'}`,
    `${conteos.particulares} ${conteos.particulares === 1 ? 'particular' : 'particulares'}`,
  ]
  // Cada parte se queda entera: en 320 px, «2 particulares» no se parte en dos líneas.
  return (
    <Typography color="textSecondary" sx={{ mt: 1 }}>
      {partes.map((parte, i) => (
        <Fragment key={parte}>
          {i > 0 && ' · '}
          <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
            {parte}
          </Box>
        </Fragment>
      ))}
    </Typography>
  )
}

// Cada tarjeta lleva su placa como h3, bajo el título de su grupo.
function ListaVehiculos({ vehiculos }: { vehiculos: Vehiculo[] }) {
  return (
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
  )
}

// Toda la tarjeta es un enlace al detalle: arriba el carro en su bahía y abajo sus datos. En el
// celular, el carro va a la izquierda y los datos a la derecha, para que la lista sea más corta
// (revisión visual de la sesión 27). Si el vehículo está activo, al pie va un atajo, fuera del
// enlace: un botón no puede ir dentro de otro enlace.
function TarjetaVehiculo({ vehiculo }: { vehiculo: Vehiculo }) {
  // «Registrar ingreso» si el vehículo recibe ingresos; si no, «Registrar gasto», que es lo que se
  // le registra, y así ninguna tarjeta de la fila queda con un hueco al pie (los dos los aprobó
  // Katerin en la sesión 27).
  const atajo = recibeIngresos(vehiculo)
    ? { ruta: 'ingresos', texto: 'Registrar ingreso' }
    : { ruta: 'gastos', texto: 'Registrar gasto' }
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea
        component={Link}
        to={`/vehiculos/${vehiculo.id}`}
        sx={{ flex: 1, display: 'flex', flexDirection: { xs: 'row', sm: 'column' }, alignItems: 'stretch', justifyContent: 'flex-start' }}
      >
        <Bahia vehiculo={vehiculo} />
        <Stack spacing={1.25} sx={{ p: { xs: 1.5, sm: 2 }, flex: 1, minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography component="h3" sx={{ m: 0 }}>
              <Placa placa={vehiculo.placa} tipo={vehiculo.tipo} />
            </Typography>
            <IndicadorEnlace />
          </Box>
          {/* En la columna angosta del celular se parte en dos líneas en lugar de cortarse. */}
          <Typography
            color="textSecondary"
            sx={{ overflowWrap: 'anywhere', whiteSpace: { sm: 'nowrap' }, overflow: { sm: 'hidden' }, textOverflow: { sm: 'ellipsis' } }}
          >
            {vehiculo.marca} · {vehiculo.modelo}
          </Typography>
          <EtiquetasVehiculo vehiculo={vehiculo} />
          {vehiculo.tipo === 'TAXI' && (
            <Box
              component="dl"
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
                columnGap: 2,
                // En el celular van uno debajo del otro: 16 px entre un par y el siguiente.
                rowGap: { xs: 2, sm: 1.5 },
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
      {/* Para registrar sin pasar por la ficha. Con borde, como «Agregar vehículo». */}
      {vehiculo.activo && (
        <Box sx={{ px: { xs: 1.5, sm: 2 }, pt: 1.5, pb: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button
            component={Link}
            to={`/vehiculos/${vehiculo.id}/${atajo.ruta}`}
            variant="outlined"
            fullWidth
            startIcon={<Add />}
            aria-label={`${atajo.texto} de ${vehiculo.placa}`}
          >
            {atajo.texto}
          </Button>
        </Box>
      )}
    </Card>
  )
}
