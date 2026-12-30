import type { ReactNode } from 'react'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Divider from '@mui/material/Divider'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useTheme } from '@mui/material/styles'
import icono from '../assets/marca/icono.svg'
import { AvisoSellado } from '../components/AvisoExito.tsx'
import { BackButton } from '../components/BackButton.tsx'
import { EmptyState } from '../components/EmptyState.tsx'
import { Cargando } from '../components/EstadoDeCarga.tsx'
import { SectionCard } from '../components/SectionCard.tsx'
import { Bahia } from '../components/Bahia.tsx'
import { Asiento, Bitacora } from '../components/Bitacora.tsx'
import { Cifra } from '../components/Cifra.tsx'
import { Placa } from '../components/Placa.tsx'
import { StatusChip } from '../components/StatusChip.tsx'
import { AppShell } from '../components/layout/AppShell.tsx'
import { CarrosDeBienvenida } from '../components/layout/PantallaBienvenida.tsx'
import { darkColors, lightColors, type ColorSet } from '../theme/colors.ts'
import type { Documento, Vencimiento } from '../types/documento.ts'
import type { Gasto } from '../types/gasto.ts'
import type { Vehiculo } from '../types/vehiculo.ts'
import { AsientoGasto } from '../features/gastos/AsientoGasto.tsx'
import { TotalesDelMes } from '../features/vehiculos/TotalesDelMes.tsx'
import { EstadoConIcono } from '../features/documentos/EstadoConIcono.tsx'
import { ProximosVencimientos } from '../features/documentos/ProximosVencimientos.tsx'
import { TarjetaDocumentos } from '../features/documentos/TarjetaDocumentos.tsx'

// Catálogo de los componentes con el estilo «Bitácora de ruta» (sesión 14), solo para desarrollo.
// Los datos son ficticios: el taxi XYZ789 es el de los datos de prueba de infra/hasura.
export function GuiaVisual() {
  return (
    <AppShell>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Guía visual
      </Typography>
      <Typography color="textSecondary" sx={{ mb: 3 }}>
        Los colores y las piezas de la web-app con el estilo «Bitácora de ruta»: tinta, papel y
        amarillo de ruta. Usa el botón del encabezado para verlos en el otro modo.
      </Typography>
      <Alert severity="info" sx={{ mb: 5 }}>
        <strong>Datos ficticios.</strong> Esta página solo existe en desarrollo y no es una pantalla
        de la aplicación.
      </Alert>
      <Stack spacing={6}>
        <BrandSection />
        <ColorsSection />
        <TypographySection />
        <PiecesSection />
        <GuideSection title="Botones">
          <Stack direction="row" useFlexGap spacing={1.5} sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
            <Button variant="contained">Guardar</Button>
            <Button variant="outlined">Cancelar</Button>
            <Button variant="text">Ver todos</Button>
            <Button variant="outlined" color="error" startIcon={<DeleteOutlined />}>
              Eliminar gasto
            </Button>
            <Button variant="contained" color="error">
              Eliminar
            </Button>
            <BackButton onClick={() => undefined} />
          </Stack>
        </GuideSection>
        <GuideSection title="Etiquetas">
          <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
            <StatusChip label="Taxi" punto="TAXI" />
            <StatusChip label="Particular" punto="PARTICULAR" />
            <StatusChip label="inDrive" />
            <StatusChip label="Desactivado" apagado />
          </Stack>
          <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap', mt: 1.5 }}>
            <StatusChip label="Vigente" />
            <StatusChip label="Por vencer" />
            <StatusChip label="Vencido" />
            <StatusChip label="Renovado" apagado />
          </Stack>
        </GuideSection>
        <DocumentsSection />
        <GuideSection title="Tarjeta con título">
          <SectionCard title="Documentos y vencimientos">
            <Typography sx={{ fontWeight: 600 }}>SOAT de ejemplo</Typography>
            <Typography variant="body2" color="textSecondary">
              Vence el 15 de enero de 2027
            </Typography>
          </SectionCard>
        </GuideSection>
        <GuideSection title="Estado vacío">
          <SectionCard title="Gastos">
            <EmptyState
              title="Sin gastos registrados"
              description="Cuando registres un gasto de este vehículo, aparecerá aquí."
            />
          </SectionCard>
        </GuideSection>
        <GuideSection title="Mensajes">
          <Stack spacing={2}>
            <AvisoSellado>Gasto guardado.</AvisoSellado>
            <Alert severity="error">
              No se pudo guardar el gasto. Revisa tu conexión y vuelve a intentarlo.
            </Alert>
            <Cargando texto="Cargando gastos…" />
          </Stack>
        </GuideSection>
        <GuideSection title="Campos de formulario">
          <Stack spacing={2.5} sx={{ maxWidth: 420 }}>
            <TextField label="Fecha" type="date" defaultValue="2026-10-01" />
            <TextField select label="Categoría" defaultValue="Combustible">
              {['Combustible', 'Lavado', 'Mantenimiento', 'Repuestos', 'Ahorro prima conductor'].map(
                (category) => (
                  <MenuItem key={category} value={category}>
                    {category}
                  </MenuItem>
                ),
              )}
            </TextField>
            <TextField
              label="Valor"
              required
              error
              helperText="Escribe el valor del gasto."
              slotProps={{
                input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
                htmlInput: { inputMode: 'numeric' },
              }}
            />
            <TextField label="Descripción" defaultValue="Gasto de ejemplo" />
          </Stack>
        </GuideSection>
        <GuideSection title="Tarjeta de vehículo (ejemplo de estilo)">
          <VehicleCardExample />
        </GuideSection>
      </Stack>
    </AppShell>
  )
}

function GuideSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box component="section">
      <Typography variant="h3" component="h2" sx={{ mb: 2 }}>
        {title}
      </Typography>
      {children}
    </Box>
  )
}

// El ícono se ve sobre el papel de los dos modos, sin importar el modo elegido, para comparar
// cómo se lee en la pestaña clara y en la oscura. Los dos carros van sobre la vía del ingreso.
function BrandSection() {
  return (
    <GuideSection title="Marca">
      <Typography color="textSecondary" sx={{ mb: 2 }}>
        Imágenes generadas con IA (el sedán con ChatGPT y el taxi con Gemini), sin el logo ni el nombre
        de ningún fabricante. El ícono es un dibujo plano en tinta y amarillo, hecho para tamaños
        pequeños; es también el de la pestaña.
      </Typography>
      <Stack spacing={3}>
        <Box sx={{ maxWidth: 480 }}>
          <CarrosDeBienvenida />
          <Box
            sx={(theme) => ({
              position: 'relative',
              height: 56,
              borderRadius: 1,
              bgcolor: (theme.vars || theme).palette.road,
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
        </Box>
        <Stack direction="row" useFlexGap sx={{ gap: 2, flexWrap: 'wrap' }}>
          {[
            ['Papel claro', lightColors],
            ['Papel oscuro', darkColors],
          ].map(([nombre, colors]) => (
            <Box key={nombre as string}>
              {/* Cada muestra tiene el modo de su papel, para que el ícono se vea como en ese modo
                  (con su borde en el oscuro), esté la guía en claro o en oscuro. */}
              <Stack
                direction="row"
                spacing={3}
                sx={{
                  alignItems: 'flex-end',
                  p: 2,
                  borderRadius: 1,
                  border: 1,
                  borderColor: 'divider',
                  bgcolor: (colors as ColorSet).paper,
                  colorScheme: colors === darkColors ? 'dark' : 'light',
                }}
              >
                {[16, 32, 48].map((size) => (
                  <Box key={size} sx={{ textAlign: 'center' }}>
                    <Box component="img" src={icono} alt="" sx={{ display: 'block', width: size, height: size, mx: 'auto', mb: 0.5 }} />
                    <Typography variant="caption" sx={{ color: (colors as ColorSet).inkSecondary }}>
                      {size} px
                    </Typography>
                  </Box>
                ))}
              </Stack>
              <Typography variant="caption" color="textSecondary">
                {nombre as string}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Stack>
    </GuideSection>
  )
}

// Fórmula de contraste de WCAG con colores #RRGGBB. No uso getContrastRatio de Material UI
// porque redondea la luminancia y puede dar unas centésimas distintas a la medición de la evidencia.
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function ratio(foreground: string, background: string) {
  const [light, dark] = [luminance(foreground), luminance(background)].sort((a, b) => b - a)
  return `${((light + 0.05) / (dark + 0.05)).toFixed(2).replace('.', ',')}:1`
}

type NombreColor = keyof ColorSet

// Cada color con su uso y contra qué fondo se mide. El amarillo y los fondos de las piezas no
// llevan texto: su contraste se muestra solo como referencia.
const filasPaleta: { color: NombreColor; uso: string; fondo: NombreColor; minimo?: string }[] = [
  { color: 'ink', uso: 'Texto, foco y bordes de las piezas', fondo: 'paper', minimo: '4,5' },
  { color: 'inkSecondary', uso: 'Texto secundario y rótulos', fondo: 'paper', minimo: '4,5' },
  { color: 'inputBorder', uso: 'Borde de los campos', fondo: 'paper', minimo: '3' },
  { color: 'route', uso: 'Solo relleno: botón principal, línea de ruta y marcadores', fondo: 'paper' },
  { color: 'onRoute', uso: 'Texto sobre el amarillo', fondo: 'route', minimo: '4,5' },
  { color: 'success', uso: 'Éxito y documentos vigentes', fondo: 'successSoft', minimo: '4,5' },
  { color: 'error', uso: 'Error, documentos vencidos y botones para eliminar', fondo: 'errorSoft', minimo: '4,5' },
  { color: 'info', uso: 'Enlaces e información', fondo: 'infoSoft', minimo: '4,5' },
  { color: 'warning', uso: 'Advertencia y documentos que vencen en 7 días o menos', fondo: 'warningSoft', minimo: '4,5' },
  { color: 'surface', uso: 'Tarjetas', fondo: 'paper' },
  { color: 'border', uso: 'Borde de las tarjetas y separadores', fondo: 'paper' },
  { color: 'bay', uso: 'Bahía de cada carro', fondo: 'paper' },
  { color: 'chip', uso: 'Fondo de las etiquetas', fondo: 'paper' },
  { color: 'road', uso: 'Vía de la pantalla para ingresar', fondo: 'paper' },
]

function ColorsSection() {
  return (
    <GuideSection title="Colores">
      <Typography color="textSecondary" sx={{ mb: 2 }}>
        Los dos modos, con el contraste de cada color sobre su fondo. El texto necesita al menos
        4,5:1, y el borde de los campos, 3:1. El amarillo no se usa como texto ni como borde.
      </Typography>
      {/* En pantallas angostas la tabla se desplaza a lo ancho: el contenedor se puede enfocar para
          moverla con el teclado, y por eso lleva nombre y el foco de tinta. */}
      <Box
        role="region"
        aria-label="Tabla de colores"
        tabIndex={0}
        sx={(theme) => ({
          overflowX: 'auto',
          borderRadius: '8px',
          '&:focus-visible': { outline: `2px solid ${(theme.vars || theme).palette.text.primary}`, outlineOffset: 2 },
        })}
      >
        <Box
          component="table"
          sx={{
            borderCollapse: 'collapse',
            minWidth: 640,
            width: '100%',
            '& th, & td': { textAlign: 'left', verticalAlign: 'top', p: 1.25, borderBottom: 1, borderColor: 'divider' },
            '& th': { typography: 'overline', color: 'text.secondary' },
          }}
        >
          <thead>
            <tr>
              <th scope="col">Color</th>
              <th scope="col">Uso</th>
              <th scope="col">Claro</th>
              <th scope="col">Oscuro</th>
            </tr>
          </thead>
          <tbody>
            {filasPaleta.map((fila) => (
              <tr key={fila.color}>
                <Typography component="th" scope="row" variant="body2" sx={{ fontWeight: 600, textTransform: 'none', letterSpacing: 0 }}>
                  {fila.color}
                </Typography>
                <Typography component="td" variant="body2">
                  {fila.uso}
                </Typography>
                <CeldaColor colors={lightColors} fila={fila} />
                <CeldaColor colors={darkColors} fila={fila} />
              </tr>
            ))}
          </tbody>
        </Box>
      </Box>
    </GuideSection>
  )
}

function CeldaColor({ colors, fila }: { colors: ColorSet; fila: (typeof filasPaleta)[number] }) {
  const color = colors[fila.color]
  return (
    <Typography component="td" variant="body2">
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        {/* La muestra va sobre su fondo, con borde de tinta para que se vea aunque se parezcan. */}
        <Box
          aria-hidden
          sx={{ display: 'grid', placeItems: 'center', width: 36, height: 28, flexShrink: 0, borderRadius: '6px', bgcolor: colors[fila.fondo], border: 1, borderColor: 'text.secondary' }}
        >
          <Box sx={{ width: 20, height: 14, borderRadius: '3px', bgcolor: color }} />
        </Box>
        <Box>
          <Box component="span" sx={{ display: 'block', fontWeight: 600 }}>
            {color}
          </Box>
          <Box component="span" sx={{ color: 'text.secondary' }}>
            {ratio(color, colors[fila.fondo])} sobre {fila.fondo}
            {fila.minimo && ` (mínimo ${fila.minimo}:1)`}
          </Box>
        </Box>
      </Stack>
    </Typography>
  )
}

const typeSamples = [
  ['h1', 'Título de la página'],
  ['h2', 'Nombre en el encabezado'],
  ['h3', 'Título de sección'],
  ['h4', 'Subtítulo grande'],
  ['h5', 'Subtítulo'],
  ['h6', 'Título de tarjeta'],
  ['body1', 'Texto normal, para leer con calma.'],
  ['body2', 'Texto secundario y de detalles.'],
  ['caption', 'Notas pequeñas'],
  ['overline', 'Rótulo de un dato'],
  ['button', 'Texto de botón'],
] as const

const weightNames: Record<string, string> = {
  '400': 'normal',
  '500': 'media',
  '600': 'seminegrita',
  '700': 'negrita',
}

function TypographySection() {
  const { typography } = useTheme()

  return (
    <GuideSection title="Tipografía">
      <Stack spacing={2}>
        {typeSamples.map(([variant, text]) => {
          const { fontSize, fontWeight } = typography[variant]
          const px = typeof fontSize === 'string' ? parseFloat(fontSize) * 16 : fontSize
          return (
            <Box key={variant}>
              <Typography variant={variant} component="p">
                {text}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                {variant} · {px} px · {weightNames[String(fontWeight)] ?? fontWeight}
              </Typography>
            </Box>
          )
        })}
      </Stack>
    </GuideSection>
  )
}

// Las piezas de la sesión 14: placa, cifras y la bitácora de ingresos.
function PiecesSection() {
  return (
    <GuideSection title="Piezas">
      <Stack spacing={3}>
        <Box>
          <Typography variant="overline" component="h3" sx={{ color: 'text.secondary', mb: 1 }}>
            Placa normal y grande
          </Typography>
          <Stack direction="row" useFlexGap sx={{ gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
            <Placa placa="XYZ789" tipo="TAXI" />
            <Placa placa="ABC123" tipo="PARTICULAR" />
            <Placa placa="XYZ789" tipo="TAXI" grande />
          </Stack>
        </Box>
        <Box>
          <Typography variant="overline" component="h3" sx={{ color: 'text.secondary', mb: 1 }}>
            Cifras alineadas
          </Typography>
          <Box sx={{ display: 'inline-grid', justifyItems: 'end', gap: 0.5, fontSize: '1.25rem' }}>
            <Cifra valor={111111} />
            <Cifra valor={60000} />
            <Cifra valor={5000} />
          </Box>
        </Box>
        <Box sx={{ maxWidth: 520 }}>
          <Typography variant="overline" component="h3" sx={{ color: 'text.secondary', mb: 1 }}>
            Bitácora
          </Typography>
          <Card sx={{ px: 2.5, py: 1 }}>
            <Bitacora>
              <Asiento>
                <Typography sx={{ fontWeight: 700 }}>Jueves, 26 de noviembre</Typography>
                <Typography variant="body2" color="textSecondary">
                  Cuota diaria · <Cifra valor={60000} />
                </Typography>
              </Asiento>
              <Asiento>
                <Typography sx={{ fontWeight: 700 }}>Miércoles, 25 de noviembre</Typography>
                <Typography variant="body2" color="textSecondary">
                  Cuota diaria · <Cifra valor={40000} />
                </Typography>
              </Asiento>
            </Bitacora>
          </Card>
        </Box>
        <Box sx={{ maxWidth: 520 }}>
          <Typography variant="overline" component="h3" sx={{ color: 'text.secondary', mb: 1 }}>
            Asiento de un gasto
          </Typography>
          <Card sx={{ px: 2.5, py: 1 }}>
            <Bitacora>
              {gastosDeEjemplo.map((gasto) => (
                <AsientoGasto key={gasto.id} gasto={gasto} todosLosMeses={false} acciones={<Button size="small">Editar</Button>} />
              ))}
            </Bitacora>
          </Card>
        </Box>
        <Box sx={{ maxWidth: 420 }}>
          <Typography variant="overline" component="h3" sx={{ color: 'text.secondary', mb: 1 }}>
            Totales del mes, con el neto negativo
          </Typography>
          <Card sx={{ p: 2.5 }}>
            <TotalesDelMes mes="2026-11" mesActual="2026-11" irA={() => {}} totales={{ mes: '2026-11', ingresos: 60000, gastos: 155000, neto: -95000, registros: { ingresos: 1, gastos: 3 } }} />
          </Card>
        </Box>
        <Box sx={{ maxWidth: 420 }}>
          <Typography variant="overline" component="h3" sx={{ color: 'text.secondary', mb: 1 }}>
            Total del mes de un particular sin inDrive
          </Typography>
          <Card sx={{ p: 2.5 }}>
            <TotalesDelMes soloGastos mes="2026-11" totales={{ mes: '2026-11', ingresos: 0, gastos: 155000, neto: -155000, registros: { ingresos: 0, gastos: 3 } }} />
          </Card>
        </Box>
      </Stack>
    </GuideSection>
  )
}

// Sesión 16: la tarjeta de documentos del detalle, las frases de estado y los
// próximos vencimientos de la flota, con y sin avisos. Los avisos son enlaces:
// van dentro de un enrutador en memoria, porque la guía no tiene direcciones.
function DocumentsSection() {
  return (
    <GuideSection title="Documentos">
      <Stack spacing={3}>
        <Box>
          <Typography variant="overline" component="h3" sx={{ color: 'text.secondary', mb: 1 }}>
            Estado en una frase
          </Typography>
          <Stack spacing={1}>
            <EstadoConIcono documento={{ estado: 'VIGENTE', dias: 48 }}>Vigente hasta el 15 de enero de 2027</EstadoConIcono>
            <EstadoConIcono documento={{ estado: 'POR_VENCER', dias: 9 }}>Vence en 9 días</EstadoConIcono>
            <EstadoConIcono documento={{ estado: 'POR_VENCER', dias: 0 }}>Vence hoy</EstadoConIcono>
            <EstadoConIcono documento={{ estado: 'VENCIDO', dias: -3 }}>Venció hace 3 días</EstadoConIcono>
            <EstadoConIcono documento={null}>Sin registrar</EstadoConIcono>
          </Stack>
        </Box>
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' }, maxWidth: 840 }}>
          <TarjetaDocumentos documentos={{ SOAT: soatDeEjemplo, TECNOMECANICA: null }} vehiculoId={1} activo />
          <TarjetaDocumentos documentos={{ SOAT: soatVencido, TECNOMECANICA: tecnomecanicaPorVencer }} vehiculoId={1} activo />
        </Box>
        <Stack spacing={2} sx={{ maxWidth: 560 }}>
          <ProximosVencimientos vencimientos={vencimientosDeEjemplo} tipos={{ 1: 'TAXI', 3: 'PARTICULAR' }} />
          <ProximosVencimientos vencimientos={[]} tipos={{}} />
        </Stack>
      </Stack>
    </GuideSection>
  )
}

const soatDeEjemplo: Documento = { id: 1, vehiculo_id: 1, tipo: 'SOAT', nombre: 'SOAT de ejemplo', vencimiento: '2027-01-15', estado: 'VIGENTE', dias: 48 }
const soatVencido: Documento = { id: 4, vehiculo_id: 3, tipo: 'SOAT', nombre: 'SOAT 2026', vencimiento: '2026-11-25', estado: 'VENCIDO', dias: -3 }
const tecnomecanicaPorVencer: Documento = { id: 3, vehiculo_id: 1, tipo: 'TECNOMECANICA', nombre: 'Tecnomecánica 2026', vencimiento: '2026-12-07', estado: 'POR_VENCER', dias: 9 }
const vencimientosDeEjemplo: Vencimiento[] = [
  { ...soatVencido, vehiculo: { id: 3, placa: 'QWE456' } },
  { ...tecnomecanicaPorVencer, vehiculo: { id: 1, placa: 'XYZ789' } },
]

// Un gasto de una categoría activa y uno de una categoría desactivada.
const gastosDeEjemplo: Gasto[] = [
  {
    id: 1,
    vehiculo_id: 1,
    categoria_id: 1,
    ingreso_id: null,
    fecha: '2026-11-24',
    valor: 5000,
    descripcion: 'Ahorro del día para la prima',
    categoria: { id: 1, nombre: 'Ahorro prima conductor', activo: true },
  },
  {
    id: 2,
    vehiculo_id: 1,
    categoria_id: 6,
    ingreso_id: null,
    fecha: '2026-11-20',
    valor: 30000,
    descripcion: 'Parqueadero del mes',
    categoria: { id: 6, nombre: 'Parqueadero', activo: false },
  },
]

const taxiDeEjemplo: Vehiculo = {
  id: 1,
  placa: 'XYZ789',
  marca: 'Vehículo de ejemplo',
  modelo: 'Taxi',
  tipo: 'TAXI',
  habilitado_indrive: false,
  conductor: 'Conductor de ejemplo',
  cuota_diaria: 60000,
  activo: true,
}

function VehicleCardExample() {
  return (
    <Card sx={{ maxWidth: 360 }}>
      <Bahia vehiculo={taxiDeEjemplo} />
      <Box sx={{ p: 2 }}>
        <Typography variant="h4" component="h3" sx={{ m: 0 }}>
          <Placa placa={taxiDeEjemplo.placa} tipo={taxiDeEjemplo.tipo} />
        </Typography>
        <Typography color="textSecondary" sx={{ mt: 1 }}>
          Vehículo de ejemplo · Taxi
        </Typography>
        <Stack direction="row" useFlexGap sx={{ gap: 1, mt: 1, flexWrap: 'wrap' }}>
          <StatusChip label="Taxi" punto="TAXI" />
        </Stack>
        <Divider sx={{ my: 1.5 }} />
        <Stack component="dl" direction="row" spacing={2} sx={{ m: 0 }}>
          <InfoItem label="Conductor" value="Conductor de ejemplo" />
          <InfoItem label="Cuota diaria" value={<Cifra valor={60000} />} />
        </Stack>
      </Box>
    </Card>
  )
}

function InfoItem({ label, value }: { label: string; value: ReactNode }) {
  return (
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Typography component="dt" variant="overline" sx={{ display: 'block', color: 'text.secondary' }}>
        {label}
      </Typography>
      <Typography component="dd" sx={{ m: 0, fontWeight: 600 }}>
        {value}
      </Typography>
    </Box>
  )
}
