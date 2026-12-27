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
import { Bitacora } from '../../components/Bitacora.tsx'
import { FiltroMes } from '../../components/FiltroMes.tsx'
import { Placa } from '../../components/Placa.tsx'
import { TituloConPlaca } from '../../components/TituloConPlaca.tsx'
import { ResumenDelMes } from '../../components/ResumenDelMes.tsx'
import { AppShell } from '../../components/layout/AppShell.tsx'
import { crearGasto, listarGastos } from '../../api/gastos.api.ts'
import type { DatosGasto, Gasto } from '../../types/gasto.ts'
import type { VehiculoConRegistros } from '../../types/vehiculo.ts'
import { TODOS_LOS_MESES, formatearFecha, mesDe, mesDelFiltro, mesesDelFiltro, nombreMes } from '../../utils/fechas.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { BotonCerrarSesion } from '../auth/BotonCerrarSesion.tsx'
import { AvisoExito, type EstadoConAviso } from '../../components/AvisoExito.tsx'
import { EstadoDeCarga, noEncontrado } from '../../components/EstadoDeCarga.tsx'
import { comoApiError } from '../../api/api-client.ts'
import { registrarSinRepetir, YA_GUARDADO, type EnvioDudoso } from '../../utils/registrar-sin-repetir.ts'
import { useDatosRemotos } from '../../utils/useDatosRemotos.ts'
import { useIrALaLista } from '../../utils/useIrALaLista.ts'
import { useVehiculo } from '../vehiculos/useVehiculo.ts'
import { AsientoGasto } from './AsientoGasto.tsx'
import { DialogoEliminarGasto } from './DialogoEliminarGasto.tsx'
import { FormularioGasto } from './FormularioGasto.tsx'
import { useCategorias } from './useCategorias.ts'
import { nombreDelGasto } from './gasto-formato.ts'

// /vehiculos/:id/gastos: registrar un gasto y consultar los del vehículo por
// mes (pantallas 19, 22 y 23 de la evidencia de sesión 3). Tiene la misma forma
// que la página de ingresos.
export function PaginaGastos() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const carga = useVehiculo(id)
  const vehiculo = carga.datos

  return (
    <AppShell acciones={<BotonCerrarSesion />}>
      <title>{vehiculo ? `Gastos de ${vehiculo.placa} · Control Vehicular` : 'Gastos · Control Vehicular'}</title>
      {!noEncontrado(carga) && (
        <Box sx={{ mb: 2, ml: -1 }}>
          <BackButton onClick={() => navigate(`/vehiculos/${encodeURIComponent(id)}`)} />
        </Box>
      )}
      <AvisoExito />
      <EstadoDeCarga carga={carga} textoCargando="Cargando el vehículo…" principal>
        {vehiculo && <GastosDelVehiculo key={vehiculo.id} vehiculo={vehiculo} />}
      </EstadoDeCarga>
    </AppShell>
  )
}

function GastosDelVehiculo({ vehiculo }: { vehiculo: VehiculoConRegistros }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [parametros, setParametros] = useSearchParams()
  const cargar = useCallback((token: string) => listarGastos(vehiculo.id, token), [vehiculo.id])
  const carga = useDatosRemotos(cargar)
  const [aEliminar, setAEliminar] = useState<Gasto | null>(null)
  const tituloLista = useRef<HTMLHeadingElement>(null)
  const enfocarLista = useRef(false)
  useIrALaLista(tituloLista, carga.estado === 'cargando')
  const ids = { registrar: useId(), lista: useId() }

  // El mes va en la dirección: se conserva al recargar y al volver de editar.
  const mes = mesDelFiltro(parametros.get('mes'))
  const todos = mes === TODOS_LOS_MESES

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

  function alGuardar(guardado: Gasto) {
    // La lista pasa al mes del gasto guardado, para que se vea.
    mostrarMes(mesDe(guardado.fecha), { aviso: 'Gasto guardado.' })
    carga.recargar()
  }

  function alEliminar(gasto: Gasto) {
    setAEliminar(null)
    enfocarLista.current = true
    mostrarMes(mes, { aviso: `Eliminaste ${nombreDelGasto(gasto)}.`, enLista: true })
    carga.recargar()
  }

  function alCerrarDialogo(huboError: boolean) {
    setAEliminar(null)
    if (huboError) carga.recargar()
  }

  const gastos = carga.datos ?? []
  const visibles = todos ? gastos : gastos.filter((gasto) => mesDe(gasto.fecha) === mes)
  const total = visibles.reduce((suma, gasto) => suma + gasto.valor, 0)
  const meses = mesesDelFiltro(gastos.map((gasto) => gasto.fecha), mes)
  const etiquetaMes = todos ? 'Todos los meses' : nombreMes(mes, true)
  const sinGastos = todos ? 'Aún no hay gastos para este vehículo.' : `No hay gastos en ${nombreMes(mes)}.`

  return (
    <Stack spacing={3}>
      <TituloConPlaca>
        Gastos de <Placa placa={vehiculo.placa} tipo={vehiculo.tipo} grande />
      </TituloConPlaca>

      {/* Desde unos 900 px, el formulario a la izquierda y la bitácora a la derecha. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 380px) minmax(0, 1fr)' },
          gap: 3,
          alignItems: 'start',
        }}
      >
        {vehiculo.activo ? (
          <Card component="section" aria-labelledby={ids.registrar} sx={{ p: { xs: 2, sm: 2.5 } }}>
            <Typography component="h2" variant="h3" id={ids.registrar} sx={{ mb: 2 }}>
              Registrar gasto
            </Typography>
            <RegistrarGasto
              vehiculoId={vehiculo.id}
              previos={carga.datos}
              idTitulo={ids.registrar}
              onGuardado={alGuardar}
              onYaGuardado={carga.recargar}
            />
          </Card>
        ) : (
          <Alert severity="info">
            Este vehículo está desactivado: puedes consultar, editar y eliminar sus gastos, pero no registrar nuevos.
          </Alert>
        )}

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
                Gastos registrados
              </Typography>
              {carga.datos && (
                <ResumenDelMes
                  etiquetaMes={etiquetaMes}
                  cantidad={visibles.length}
                  singular="gasto"
                  plural="gastos"
                  total={total}
                  vacio={sinGastos}
                  fechas={gastos.map((gasto) => gasto.fecha)}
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

          {/* Con los datos cargados, el contenido nunca está vacío: un mes sin gastos no debe volver a
              mostrar «Cargando los gastos…». El resumen ya dice que no hay gastos. */}
          <EstadoDeCarga carga={carga} textoCargando="Cargando los gastos…" lista>
            {carga.datos && (
              <>
                {visibles.length > 0 && (
                  <Bitacora>
                    {visibles.map((gasto) => (
                      <FilaGasto key={gasto.id} gasto={gasto} todosLosMeses={todos} onEliminar={() => setAEliminar(gasto)} />
                    ))}
                  </Bitacora>
                )}
              </>
            )}
          </EstadoDeCarga>
        </Card>
      </Box>

      <DialogoEliminarGasto gasto={aEliminar} onCerrar={alCerrarDialogo} onHecho={alEliminar} />
    </Stack>
  )
}

interface RegistrarGastoProps {
  vehiculoId: number
  // Los gastos de la lista, para reconocer uno que se guardó sin que llegara la respuesta.
  previos: Gasto[] | null
  idTitulo: string
  onGuardado: (gasto: Gasto) => void
  // Un envío anterior sí se había guardado: la lista todavía no lo muestra.
  onYaGuardado: () => void
}

// El formulario de registro con las categorías de la cuenta, que se cargan aparte.
function RegistrarGasto({ vehiculoId, previos, idTitulo, onGuardado, onYaGuardado }: RegistrarGastoProps) {
  const { conSesion } = useAcceso()
  const { carga: cargaCategorias, categorias, actualizar: actualizarCategorias } = useCategorias()
  // Cambia después de guardar, para que el formulario vuelva a empezar vacío.
  const [formulario, setFormulario] = useState(0)
  const envioDudoso = useRef<EnvioDudoso<DatosGasto> | null>(null)

  async function registrar(datos: DatosGasto) {
    try {
      const guardado = await registrarSinRepetir(envioDudoso, {
        datos,
        previos,
        listar: () => conSesion((token) => listarGastos(vehiculoId, token)),
        crear: () => conSesion((token) => crearGasto(vehiculoId, datos, token)),
      })
      setFormulario((anterior) => anterior + 1)
      onGuardado(guardado)
    } catch (e) {
      // La categoría pudo desactivarse en otra pestaña: se recarga la lista.
      if (comoApiError(e).codigo === 'CATEGORIA_NO_VALIDA') actualizarCategorias()
      if (comoApiError(e).codigo === YA_GUARDADO) onYaGuardado()
      throw e
    }
  }

  return (
    <FormularioGasto
      key={formulario}
      categorias={categorias}
      cargaCategorias={cargaCategorias}
      idTitulo={idTitulo}
      textoGuardar="Guardar gasto"
      onGuardar={registrar}
      envioDudoso={envioDudoso}
      previos={previos}
    />
  )
}

interface FilaGastoProps {
  gasto: Gasto
  todosLosMeses: boolean
  onEliminar: () => void
}

// Cada botón nombra su gasto para el lector de pantalla; el nombre empieza con el texto visible.
// «Eliminar» va en gris, como en documentos: el rojo queda para el diálogo que confirma (decisión de
// Ivan del 17/12/2026).
function FilaGasto({ gasto, todosLosMeses, onEliminar }: FilaGastoProps) {
  const nombre = nombreDelGasto(gasto)
  // El ahorro que creó un ingreso solo se cambia desde él: core-service rechaza editarlo o eliminarlo aquí.
  if (gasto.ingreso_id !== null) {
    return (
      <AsientoGasto
        gasto={gasto}
        todosLosMeses={todosLosMeses}
        acciones={
          <>
            <Typography variant="body2" sx={{ flexBasis: '100%', ml: 1.5 }}>
              Se creó con el ingreso de ese día. Para cambiarlo, edita el ingreso.
            </Typography>
            <Button
              component={Link}
              to={`/ingresos/${gasto.ingreso_id}/editar`}
              size="small"
              variant="text"
              startIcon={<EditOutlined />}
              aria-label={`Editar el ingreso del ${formatearFecha(gasto.fecha)}`}
            >
              Editar el ingreso
            </Button>
          </>
        }
      />
    )
  }
  return (
    <AsientoGasto
      gasto={gasto}
      todosLosMeses={todosLosMeses}
      acciones={
        <>
          <Button
            component={Link}
            to={`/gastos/${gasto.id}/editar`}
            size="small"
            variant="text"
            startIcon={<EditOutlined />}
            aria-label={`Editar ${nombre}`}
          >
            Editar
          </Button>
          <Button
            onClick={onEliminar}
            size="small"
            variant="text"
            color="inherit"
            startIcon={<DeleteOutlined />}
            aria-label={`Eliminar ${nombre}`}
            sx={{ color: 'text.secondary' }}
          >
            Eliminar
          </Button>
        </>
      }
    />
  )
}
