import { useCallback, useEffect, useId, useRef, useState } from 'react'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import EditOutlined from '@mui/icons-material/EditOutlined'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { BackButton } from '../../components/BackButton.tsx'
import { AsientoPlegable, Bitacora } from '../../components/Bitacora.tsx'
import { FiltroMes } from '../../components/FiltroMes.tsx'
import { ResumenDelMes } from '../../components/ResumenDelMes.tsx'
import { Placa } from '../../components/Placa.tsx'
import { TituloConPlaca } from '../../components/TituloConPlaca.tsx'
import { AppShell } from '../../components/layout/AppShell.tsx'
import { crearIngreso, listarIngresos } from '../../api/vehiculos.api.ts'
import { comoApiError } from '../../api/api-client.ts'
import type { DatosIngreso, Ingreso, IngresoCreado, VehiculoConRegistros } from '../../types/vehiculo.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { BotonCerrarSesion } from '../auth/BotonCerrarSesion.tsx'
import { AvisoExito, type EstadoConAviso } from '../../components/AvisoExito.tsx'
import { EstadoDeCarga, noEncontrado } from '../../components/EstadoDeCarga.tsx'
import { useDatosRemotos } from '../../utils/useDatosRemotos.ts'
import { useIrALaLista } from '../../utils/useIrALaLista.ts'
import { useVehiculo } from '../vehiculos/useVehiculo.ts'
import { recibeIngresos } from '../vehiculos/vehiculo-formato.ts'
import { formatearPesos } from '../../utils/formato.ts'
import { DialogoEliminarIngreso } from './DialogoEliminarIngreso.tsx'
import { FormularioIngreso } from './FormularioIngreso.tsx'
import { TODOS_LOS_MESES, fechaEnLista, formatearFecha, mesDe, mesDelFiltro, mesesDelFiltro, nombreMes } from '../../utils/fechas.ts'
import { siguienteDiaSinIngreso, type ReglasIngreso } from './ingreso-formulario.ts'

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
      {!noEncontrado(carga) && (
        <Box sx={{ mb: 2, ml: -1 }}>
          <BackButton onClick={() => navigate(`/vehiculos/${encodeURIComponent(id)}`)} />
        </Box>
      )}
      <AvisoExito />
      <EstadoDeCarga carga={carga} textoCargando="Cargando el vehículo…" principal>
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
  const [fechaPropuesta, setFechaPropuesta] = useState<string | null>(null)
  const [aEliminar, setAEliminar] = useState<Ingreso | null>(null)
  const tituloLista = useRef<HTMLHeadingElement>(null)
  const enfocarLista = useRef(false)
  useIrALaLista(tituloLista, carga.estado === 'cargando')
  const ids = { registrar: useId(), lista: useId() }

  // El mes va en la dirección: se conserva al recargar y al volver de editar.
  // Sin mes, o con uno mal escrito, se abre el mes actual.
  const mes = mesDelFiltro(parametros.get('mes'))
  const todos = mes === TODOS_LOS_MESES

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

  function mostrarMes(nuevo: string, aviso?: EstadoConAviso) {
    navigate(
      { pathname, search: `?mes=${nuevo}` },
      { replace: true, state: aviso ?? null },
    )
  }

  // Desde el aviso de un mes vacío: el botón desaparece al cambiar de mes, así que el foco pasa al
  // título de la lista.
  function verMes(nuevo: string) {
    setParametros({ mes: nuevo }, { replace: true })
    tituloLista.current?.focus()
  }

  async function registrar(datos: DatosIngreso) {
    let guardado: IngresoCreado
    try {
      guardado = await conSesion((token) => crearIngreso(vehiculo.id, datos, token))
    } catch (e) {
      // El ingreso de ese día se registró en otra pestaña o en otro equipo: la lista todavía no lo muestra.
      if (comoApiError(e).codigo === 'INGRESO_DUPLICADO') carga.recargar()
      throw e
    }
    // La lista todavía no trae el ingreso recién guardado: se suma su fecha.
    const conIngreso = [...(carga.datos ?? []).map((x) => x.fecha), guardado.fecha]
    setFechaPropuesta(siguienteDiaSinIngreso(guardado.fecha, conIngreso))
    setFormulario((anterior) => anterior + 1)
    // La lista pasa al mes del ingreso guardado, para que se vea.
    mostrarMes(mesDe(guardado.fecha), {
      aviso: avisoDelGuardado(guardado),
    })
    carga.recargar()
  }

  function alEliminar(ingreso: Ingreso) {
    setAEliminar(null)
    enfocarLista.current = true
    // Un particular sin inDrive pierde la lista al eliminar su último ingreso: el aviso va arriba.
    const quedaLista = recibeIngresos(vehiculo) || ingresos.length > 1
    mostrarMes(mes, { aviso: `Eliminaste el ingreso del ${formatearFecha(ingreso.fecha)}.`, enLista: quedaLista })
    carga.recargar()
  }

  function alCerrarDialogo(huboError: boolean) {
    setAEliminar(null)
    if (huboError) carga.recargar()
  }

  const ingresos = carga.datos ?? []
  const visibles = todos ? ingresos : ingresos.filter((ingreso) => mesDe(ingreso.fecha) === mes)
  const total = visibles.reduce((suma, ingreso) => suma + ingreso.valor, 0)
  const meses = mesesDelFiltro(ingresos.map((ingreso) => ingreso.fecha), mes)
  const etiquetaMes = todos ? 'Todos los meses' : nombreMes(mes, true)
  const sinIngresos = todos ? 'Aún no hay ingresos para este vehículo.' : `No hay ingresos en ${nombreMes(mes)}.`
  // Un particular sin inDrive que nunca tuvo ingresos: la lista vacía y el filtro no le sirven, así
  // que solo queda el aviso. Si tuvo ingresos cuando estaba en inDrive, la lista sigue (sesión 27).
  const sinLista = !recibeIngresos(vehiculo) && carga.estado !== 'error' && ingresos.length === 0

  return (
    <Stack spacing={3}>
      <TituloConPlaca>
        Ingresos de <Placa placa={vehiculo.placa} tipo={vehiculo.tipo} grande />
      </TituloConPlaca>

      {/* Desde unos 900 px, el formulario a la izquierda y la bitácora a la derecha. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: sinLista ? 'minmax(0, 1fr)' : 'minmax(0, 380px) minmax(0, 1fr)' },
          gap: 3,
          alignItems: 'start',
        }}
      >
        {!vehiculo.activo ? (
          <Alert severity="info">
            Este vehículo está desactivado: puedes consultar, editar y eliminar sus ingresos, pero no registrar nuevos.
          </Alert>
        ) : !recibeIngresos(vehiculo) ? (
          <Alert severity="info">
            Este particular no está habilitado para inDrive, así que no registra ingresos.
            <Box sx={{ mt: 1.5 }}>
              <Button component={Link} to={`/vehiculos/${vehiculo.id}/gastos`} variant="contained">
                Registrar gasto
              </Button>
            </Box>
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
              ingresoDelDia={(fecha) => carga.datos?.find((x) => x.fecha === fecha)}
              fechaPropuesta={fechaPropuesta}
            />
          </Card>
        )}

        {!sinLista && (
          <Card component="section" aria-labelledby={ids.lista} sx={{ p: { xs: 2, sm: 2.5 }, scrollMarginTop: 16 }}>
            {/* El medidor: el título, el resumen del mes con el total en grande y el filtro. */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              sx={{
                justifyContent: 'space-between',
                // Arriba: así «Mes» queda a la altura del título de la lista (revisión visual de la sesión 27).
                alignItems: { sm: 'flex-start' },
                gap: 2,
                // La línea separa la cabecera de los registros: sin registros quedaba suelta (sesión 27).
                ...(visibles.length > 0 && { pb: 2, borderBottom: 1, borderColor: 'divider' }),
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  component="h2"
                  variant="h3"
                  id={ids.lista}
                  ref={tituloLista}
                  tabIndex={-1}
                  sx={{ display: 'block' }}
                >
                  Ingresos registrados
                </Typography>
                {carga.datos && (
                  <ResumenDelMes
                    etiquetaMes={etiquetaMes}
                    cantidad={visibles.length}
                    singular="ingreso"
                    plural="ingresos"
                    total={total}
                    vacio={sinIngresos}
                    fechas={ingresos.map((ingreso) => ingreso.fecha)}
                    onVerMes={verMes}
                  />
                )}
              </Box>
              {/* Si la lista no cargó, cambiar de mes no sirve: «Mes» vuelve con los datos (R7 de la revisión
                  independiente de la sesión 29). */}
              {carga.estado !== 'error' && (
                <FiltroMes mes={mes} meses={meses} onCambiar={(nuevo) => setParametros({ mes: nuevo }, { replace: true })} />
              )}
            </Stack>

            <AvisoExito enLista />

            {/* Con los datos cargados, el contenido nunca está vacío: un mes sin ingresos no debe volver a
                mostrar «Cargando los ingresos…». El resumen ya dice que no hay ingresos. */}
            <EstadoDeCarga carga={carga} textoCargando="Cargando los ingresos…" lista>
              {carga.datos && (
                <>
                  {visibles.length > 0 && (
                    <Bitacora>
                      {visibles.map((ingreso) => (
                        <FilaIngreso key={ingreso.id} ingreso={ingreso} todosLosMeses={todos} onEliminar={() => setAEliminar(ingreso)} />
                      ))}
                    </Bitacora>
                  )}
                </>
              )}
            </EstadoDeCarga>
          </Card>
        )}
      </Box>

      <DialogoEliminarIngreso ingreso={aEliminar} onCerrar={alCerrarDialogo} onHecho={alEliminar} />
    </Stack>
  )
}

interface FilaIngresoProps {
  ingreso: Ingreso
  todosLosMeses: boolean
  onEliminar: () => void
}

// Si no se creó el ahorro, dice por qué (P2 de la maqueta del 26/12/2026, sesión 32).
function avisoDelGuardado({ ahorro_prima, ahorro_omitido }: IngresoCreado): string {
  if (ahorro_prima !== null) return `Ingreso guardado, con ${formatearPesos(ahorro_prima)} de ahorro para la prima.`
  if (ahorro_omitido === 'CATEGORIA_DESACTIVADA') return 'Ingreso guardado, sin ahorro para la prima: su categoría está desactivada.'
  if (ahorro_omitido === 'YA_REGISTRADO') return 'Ingreso guardado. Ese día ya tenía el ahorro para la prima, así que no se creó otro.'
  return 'Ingreso guardado.'
}

function detalleTaxi(valor: number, cuota: number | null): string {
  if (cuota === null || valor === cuota) return 'Taxi · Cuota completa'
  if (valor === 0) return `Taxi · Sin ingreso ese día (la cuota era ${formatearPesos(cuota)})`
  const diferencia = formatearPesos(Math.abs(cuota - valor))
  return `Taxi · ${diferencia} ${valor < cuota ? 'menos' : 'más'} que la cuota de ${formatearPesos(cuota)}`
}

// Cada botón nombra su ingreso para el lector de pantalla; el nombre empieza con el texto visible.
// «Eliminar» va en gris, como en documentos: el rojo queda para el diálogo que confirma (decisión de
// Ivan del 17/12/2026).
function FilaIngreso({ ingreso, todosLosMeses, onEliminar }: FilaIngresoProps) {
  const fecha = formatearFecha(ingreso.fecha)
  const esTaxi = ingreso.tipo === 'TAXI'
  // En el taxi, si el valor fue distinto de la cuota de ese día, la diferencia va ya restada
  // (revisión de las skills de la sesión 27).
  const detalle = !esTaxi ? 'inDrive' : detalleTaxi(ingreso.valor, ingreso.cuota_referencia)

  return (
    <AsientoPlegable
      fecha={fechaEnLista(ingreso.fecha, todosLosMeses)}
      valor={formatearPesos(ingreso.valor)}
      acciones={
        <>
          <Button
            component={Link}
            to={`/ingresos/${ingreso.id}/editar`}
            size="small"
            variant="text"
            startIcon={<EditOutlined />}
            aria-label={`Editar el ingreso del ${fecha}`}
          >
            Editar
          </Button>
          <Button
            onClick={onEliminar}
            size="small"
            variant="text"
            color="inherit"
            startIcon={<DeleteOutlined />}
            aria-label={`Eliminar el ingreso del ${fecha}`}
            sx={{ color: 'text.secondary' }}
          >
            Eliminar
          </Button>
        </>
      }
    >
      <Typography variant="body2" color="textSecondary">
        {detalle}
      </Typography>
      {ingreso.motivo && (
        <Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>
          <strong>Motivo:</strong> {ingreso.motivo}
        </Typography>
      )}
      {ingreso.nota && (
        <Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>
          <strong>Nota:</strong> {ingreso.nota}
        </Typography>
      )}
    </AsientoPlegable>
  )
}
