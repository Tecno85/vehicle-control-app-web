import { useCallback, useEffect, useId, useRef, useState } from 'react'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import EditOutlined from '@mui/icons-material/EditOutlined'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { BackButton } from '../../components/BackButton.tsx'
import { Asiento, Bitacora } from '../../components/Bitacora.tsx'
import { Placa } from '../../components/Placa.tsx'
import { AppShell } from '../../components/layout/AppShell.tsx'
import { crearIngreso, listarIngresos } from '../../api/vehiculos.api.ts'
import type { DatosIngreso, Ingreso, VehiculoConRegistros } from '../../types/vehiculo.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { BotonCerrarSesion } from '../auth/BotonCerrarSesion.tsx'
import { AvisoExito } from '../vehiculos/AvisoExito.tsx'
import { EstadoDeCarga } from '../vehiculos/EstadoDeCarga.tsx'
import { useDatosRemotos, useVehiculo } from '../vehiculos/useDatosRemotos.ts'
import { contar, formatearPesos, type EstadoConAviso } from '../vehiculos/vehiculo-formato.ts'
import { DialogoEliminarIngreso } from './DialogoEliminarIngreso.tsx'
import { FormularioIngreso } from './FormularioIngreso.tsx'
import { TODOS_LOS_MESES, esMes, formatearFecha, formatearFechaConDia, mesActual, mesDe, nombreMes } from './ingreso-formato.ts'
import type { ReglasIngreso } from './ingreso-formulario.ts'

// /vehiculos/:id/ingresos: registrar un ingreso y consultar los del vehículo
// por mes (pantallas 17, 18 y 32 de la evidencia de sesión 3).
export function PaginaIngresos() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const carga = useVehiculo(id)
  const vehiculo = carga.datos

  return (
    <AppShell acciones={<BotonCerrarSesion />}>
      <title>{vehiculo ? `Ingresos de ${vehiculo.placa} · Control Vehicular` : 'Ingresos · Control Vehicular'}</title>
      <Box sx={{ mb: 2, ml: -1 }}>
        <BackButton onClick={() => navigate(`/vehiculos/${encodeURIComponent(id)}`)} />
      </Box>
      <AvisoExito />
      <EstadoDeCarga carga={carga} textoCargando="Cargando el vehículo…">
        {vehiculo && <IngresosDelVehiculo key={vehiculo.id} vehiculo={vehiculo} />}
      </EstadoDeCarga>
    </AppShell>
  )
}

function IngresosDelVehiculo({ vehiculo }: { vehiculo: VehiculoConRegistros }) {
  const { conSesion } = useAcceso()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [parametros, setParametros] = useSearchParams()
  const cargar = useCallback((token: string) => listarIngresos(vehiculo.id, token), [vehiculo.id])
  const carga = useDatosRemotos(cargar)
  // Cambia después de guardar, para que el formulario vuelva a empezar vacío.
  const [formulario, setFormulario] = useState(0)
  const [aEliminar, setAEliminar] = useState<Ingreso | null>(null)
  const tituloLista = useRef<HTMLHeadingElement>(null)
  const enfocarLista = useRef(false)
  const ids = { registrar: useId(), lista: useId(), mes: useId() }

  // El mes va en la dirección: se conserva al recargar y al volver de editar.
  // Sin mes, o con uno mal escrito, se abre el mes actual.
  const pedido = parametros.get('mes')
  const mes = pedido === TODOS_LOS_MESES || esMes(pedido) ? pedido : mesActual()
  const todos = mes === TODOS_LOS_MESES

  const recibeIngresos = vehiculo.tipo === 'TAXI' || vehiculo.habilitado_indrive
  const reglas: ReglasIngreso = vehiculo.tipo === 'TAXI'
    ? { tipo: 'TAXI', cuotaReferencia: vehiculo.cuota_diaria }
    : { tipo: 'INDRIVE', cuotaReferencia: null }

  // Al eliminar desaparece el botón que tenía el foco: el foco pasa al título
  // de la lista cuando llega la lista actualizada.
  useEffect(() => {
    if (enfocarLista.current && carga.estado === 'listo') {
      enfocarLista.current = false
      tituloLista.current?.focus()
    }
  }, [carga.estado, carga.datos])

  function mostrarMes(nuevo: string, aviso?: string) {
    navigate(
      { pathname, search: `?mes=${nuevo}` },
      { replace: true, state: aviso ? ({ aviso } satisfies EstadoConAviso) : null },
    )
  }

  async function registrar(datos: DatosIngreso) {
    const guardado = await conSesion((token) => crearIngreso(vehiculo.id, datos, token))
    setFormulario((anterior) => anterior + 1)
    // La lista pasa al mes del ingreso guardado, para que se vea.
    mostrarMes(mesDe(guardado.fecha), 'Ingreso guardado.')
    carga.recargar()
  }

  function alEliminar(ingreso: Ingreso) {
    setAEliminar(null)
    enfocarLista.current = true
    mostrarMes(mes, `Eliminaste el ingreso del ${formatearFecha(ingreso.fecha)}.`)
    carga.recargar()
  }

  function alCerrarDialogo(huboError: boolean) {
    setAEliminar(null)
    if (huboError) carga.recargar()
  }

  const ingresos = carga.datos ?? []
  const visibles = todos ? ingresos : ingresos.filter((ingreso) => mesDe(ingreso.fecha) === mes)
  const total = visibles.reduce((suma, ingreso) => suma + ingreso.valor, 0)
  // El mes actual, los meses con ingresos y el que esté en la dirección, del más reciente al más antiguo.
  const meses = [...new Set([mesActual(), ...(todos ? [] : [mes]), ...ingresos.map((ingreso) => mesDe(ingreso.fecha))])]
    .sort()
    .reverse()
  const etiquetaMes = todos ? 'Todos los meses' : nombreMes(mes, true)
  const sinIngresos = todos ? 'Aún no hay ingresos para este vehículo.' : `No hay ingresos en ${nombreMes(mes)}.`

  return (
    <Stack spacing={3}>
      <Typography variant="h1" sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 1.75, rowGap: 1 }}>
        Ingresos de <Placa placa={vehiculo.placa} tipo={vehiculo.tipo} grande />
      </Typography>

      {/* Desde unos 900 px, el formulario a la izquierda y la bitácora a la derecha. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 380px) minmax(0, 1fr)' },
          gap: 3,
          alignItems: 'start',
        }}
      >
        {!vehiculo.activo ? (
          <Alert severity="info">
            Este vehículo está desactivado: puedes consultar, editar y eliminar sus ingresos, pero no registrar nuevos.
          </Alert>
        ) : !recibeIngresos ? (
          <Alert severity="info">
            Este particular no está habilitado para inDrive, así que no registra ingresos.
          </Alert>
        ) : (
          <Card component="section" aria-labelledby={ids.registrar} sx={{ p: { xs: 2, sm: 2.5 } }}>
            <Typography component="h2" variant="h3" id={ids.registrar} sx={{ mb: 2 }}>
              Registrar ingreso
            </Typography>
            <FormularioIngreso
              key={formulario}
              reglas={reglas}
              idTitulo={ids.registrar}
              textoGuardar="Guardar ingreso"
              onGuardar={registrar}
            />
          </Card>
        )}

        <Card component="section" aria-labelledby={ids.lista} sx={{ p: { xs: 2, sm: 2.5 } }}>
          {/* El medidor: el título, el resumen del mes con el total en grande y el filtro. */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            sx={{
              justifyContent: 'space-between',
              alignItems: { sm: 'flex-end' },
              gap: 2,
              pb: 2,
              borderBottom: 1,
              borderColor: 'divider',
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Typography
                component="h2"
                variant="overline"
                id={ids.lista}
                ref={tituloLista}
                tabIndex={-1}
                sx={{ display: 'block', color: 'text.secondary' }}
              >
                Ingresos registrados
              </Typography>
              {carga.datos && <Resumen etiquetaMes={etiquetaMes} cantidad={visibles.length} total={total} vacio={sinIngresos} />}
            </Box>
            <Box component="search" sx={{ width: { xs: '100%', sm: 240 }, flexShrink: 0 }}>
              <TextField
                select
                id={ids.mes}
                label="Mes"
                value={mes}
                onChange={(e) => setParametros({ mes: e.target.value }, { replace: true })}
                fullWidth
                slotProps={{ select: { native: true } }}
              >
                <option value={TODOS_LOS_MESES}>Todos los meses</option>
                {meses.map((opcion) => (
                  <option key={opcion} value={opcion}>
                    {nombreMes(opcion, true)}
                  </option>
                ))}
              </TextField>
            </Box>
          </Stack>

          {/* Con los datos cargados, el contenido nunca está vacío: un mes sin ingresos no debe volver a
              mostrar «Cargando los ingresos…». El resumen ya dice que no hay ingresos. */}
          <EstadoDeCarga carga={carga} textoCargando="Cargando los ingresos…">
            {carga.datos && (
              <>
                {visibles.length > 0 && (
                  <Bitacora>
                    {visibles.map((ingreso) => (
                      <FilaIngreso key={ingreso.id} ingreso={ingreso} conAno={todos} onEliminar={() => setAEliminar(ingreso)} />
                    ))}
                  </Bitacora>
                )}
              </>
            )}
          </EstadoDeCarga>
        </Card>
      </Box>

      <DialogoEliminarIngreso ingreso={aEliminar} onCerrar={alCerrarDialogo} onHecho={alEliminar} />
    </Stack>
  )
}

interface ResumenProps {
  etiquetaMes: string
  cantidad: number
  total: number
  vacio: string
}

// El resumen del mes en una sola región de estado: al cambiar de mes, el lector de pantalla lee la
// frase completa («Noviembre de 2026: 2 ingresos · $ 100.000»). A la vista, el total va en grande en
// su propia línea; el separador «·» solo lo oye el lector.
function Resumen({ etiquetaMes, cantidad, total, vacio }: ResumenProps) {
  return (
    <Typography role="status" component="div" color="text.secondary" sx={{ position: 'relative', mt: 0.5 }}>
      {cantidad === 0 ? (
        vacio
      ) : (
        <>
          {etiquetaMes}: {contar(cantidad, 'ingreso', 'ingresos')}
          <Box component="span" sx={visualmenteOculto}>
            {' · '}
          </Box>
          <Box
            component="span"
            sx={{
              display: 'block',
              color: 'text.primary',
              fontWeight: 700,
              fontSize: { xs: '1.875rem', sm: '2.25rem' },
              lineHeight: { xs: '2.25rem', sm: '2.75rem' },
              whiteSpace: 'nowrap',
            }}
          >
            {formatearPesos(total)}
          </Box>
        </>
      )}
    </Typography>
  )
}

// Oculto a la vista, pero lo lee el lector de pantalla.
// Texto que solo oye el lector de pantalla. En `sx`, `width: 1` sería el 100 %: van en píxeles.
const visualmenteOculto = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  p: 0,
  m: '-1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
} as const

interface FilaIngresoProps {
  ingreso: Ingreso
  conAno: boolean
  onEliminar: () => void
}

function FilaIngreso({ ingreso, conAno, onEliminar }: FilaIngresoProps) {
  const fecha = formatearFecha(ingreso.fecha)
  const esTaxi = ingreso.tipo === 'TAXI'
  // En el taxi, la cuota de ese día solo se muestra si el valor fue distinto.
  const detalle = !esTaxi
    ? 'inDrive'
    : ingreso.valor === ingreso.cuota_referencia || ingreso.cuota_referencia === null
      ? 'Taxi · Cuota completa'
      : `Taxi · Cuota de ese día: ${formatearPesos(ingreso.cuota_referencia)}`

  return (
    <Asiento>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline', gap: 2 }}>
        <Typography sx={{ fontWeight: 700, fontSize: '1.125rem', lineHeight: '1.5rem' }}>
          {formatearFechaConDia(ingreso.fecha, conAno)}
        </Typography>
        <Typography sx={{ fontWeight: 700, fontSize: '1.25rem', lineHeight: '1.5rem', whiteSpace: 'nowrap' }}>
          {formatearPesos(ingreso.valor)}
        </Typography>
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        {detalle}
      </Typography>
      {ingreso.motivo && (
        <Typography variant="body2" sx={{ mt: 0.5, overflowWrap: 'anywhere' }}>
          <strong>Motivo:</strong> {ingreso.motivo}
        </Typography>
      )}
      {ingreso.nota && (
        <Typography variant="body2" sx={{ mt: 0.5, overflowWrap: 'anywhere' }}>
          <strong>Nota:</strong> {ingreso.nota}
        </Typography>
      )}
      {/* Cada botón nombra su ingreso para el lector de pantalla; el nombre empieza con el texto visible. */}
      <Stack direction="row" sx={{ gap: 1, mt: 1, flexWrap: 'wrap' }}>
        <Button
          component={Link}
          to={`/ingresos/${ingreso.id}/editar`}
          size="small"
          variant="outlined"
          startIcon={<EditOutlined />}
          aria-label={`Editar el ingreso del ${fecha}`}
        >
          Editar
        </Button>
        <Button
          onClick={onEliminar}
          size="small"
          variant="outlined"
          color="error"
          startIcon={<DeleteOutlined />}
          aria-label={`Eliminar el ingreso del ${fecha}`}
        >
          Eliminar
        </Button>
      </Stack>
    </Asiento>
  )
}
