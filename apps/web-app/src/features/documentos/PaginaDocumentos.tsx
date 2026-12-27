import { useCallback, useEffect, useId, useRef, useState } from 'react'
import AutorenewOutlined from '@mui/icons-material/AutorenewOutlined'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import EditOutlined from '@mui/icons-material/EditOutlined'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { BackButton } from '../../components/BackButton.tsx'
import { Bitacora } from '../../components/Bitacora.tsx'
import { Placa } from '../../components/Placa.tsx'
import { TituloConPlaca } from '../../components/TituloConPlaca.tsx'
import { AppShell } from '../../components/layout/AppShell.tsx'
import { crearDocumento, listarDocumentos } from '../../api/documentos.api.ts'
import type { DatosDocumento, Documento, TipoDocumento } from '../../types/documento.ts'
import type { VehiculoConRegistros } from '../../types/vehiculo.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { BotonCerrarSesion } from '../auth/BotonCerrarSesion.tsx'
import { AvisoExito, type EstadoConAviso } from '../../components/AvisoExito.tsx'
import { EstadoDeCarga, noEncontrado } from '../../components/EstadoDeCarga.tsx'
import { comoApiError } from '../../api/api-client.ts'
import { registrarSinRepetir, YA_GUARDADO, type EnvioDudoso } from '../../utils/registrar-sin-repetir.ts'
import { useDatosRemotos } from '../../utils/useDatosRemotos.ts'
import { useIrALaLista } from '../../utils/useIrALaLista.ts'
import { useVehiculo } from '../vehiculos/useVehiculo.ts'
import { contar } from '../../utils/formato.ts'
import { AsientoDocumento } from './AsientoDocumento.tsx'
import { DialogoEliminarDocumento } from './DialogoEliminarDocumento.tsx'
import { FormularioDocumento } from './FormularioDocumento.tsx'
import type { EstadoRenovar } from './TarjetaDocumentos.tsx'
import { NOMBRE_TIPO, nombreDelDocumento } from './documento-formato.ts'

// /vehiculos/:id/documentos: registrar el SOAT o la tecnomecánica y consultar
// los del vehículo (pantallas 13 y 14 de la evidencia de sesión 3, sin archivo).
// Tiene la forma de las páginas de ingresos y gastos, sin filtro por mes: cada
// vehículo tiene pocos documentos, así que se muestran todos.
export function PaginaDocumentos() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const carga = useVehiculo(id)
  const vehiculo = carga.datos

  return (
    <AppShell acciones={<BotonCerrarSesion />}>
      <title>{vehiculo ? `Documentos de ${vehiculo.placa} · Control Vehicular` : 'Documentos · Control Vehicular'}</title>
      {!noEncontrado(carga) && (
        <Box sx={{ mb: 2, ml: -1 }}>
          <BackButton onClick={() => navigate(`/vehiculos/${encodeURIComponent(id)}`)} />
        </Box>
      )}
      <AvisoExito />
      <EstadoDeCarga carga={carga} textoCargando="Cargando el vehículo…" principal>
        {vehiculo && <DocumentosDelVehiculo key={vehiculo.id} vehiculo={vehiculo} />}
      </EstadoDeCarga>
    </AppShell>
  )
}

function DocumentosDelVehiculo({ vehiculo }: { vehiculo: VehiculoConRegistros }) {
  const navigate = useNavigate()
  const { pathname, state } = useLocation()
  const { conSesion } = useAcceso()
  const cargar = useCallback((token: string) => listarDocumentos(vehiculo.id, token), [vehiculo.id])
  const carga = useDatosRemotos(cargar)
  const [aEliminar, setAEliminar] = useState<Documento | null>(null)
  // Cambia después de guardar, para que el formulario vuelva a empezar vacío, y al pulsar
  // «Renovar», para que empiece con el tipo del documento que se renueva. «Renovar» o «Registrar»
  // en la ficha del vehículo traen ese tipo en la navegación.
  const [formulario, setFormulario] = useState<{ vez: number; tipo?: TipoDocumento }>(() => ({
    vez: 0,
    tipo: (state as Partial<EstadoRenovar> | null)?.tipo,
  }))
  const envioDudoso = useRef<EnvioDudoso<DatosDocumento> | null>(null)
  const seccionRegistrar = useRef<HTMLElement>(null)
  const tituloLista = useRef<HTMLHeadingElement>(null)
  const enfocarLista = useRef(false)
  useIrALaLista(tituloLista, carga.estado === 'cargando')
  const ids = { registrar: useId(), lista: useId() }

  // Al eliminar desaparece el botón que tenía el foco: el foco pasa al título
  // de la lista cuando llega la lista actualizada.
  useEffect(() => {
    if (enfocarLista.current && carga.estado === 'listo') {
      enfocarLista.current = false
      tituloLista.current?.focus()
    }
  }, [carga.estado, carga.datos])

  function avisar(aviso: string, enLista = false) {
    navigate(pathname, { replace: true, state: { aviso, enLista } satisfies EstadoConAviso })
  }

  async function registrar(datos: DatosDocumento) {
    try {
      await registrarSinRepetir(envioDudoso, {
        datos,
        previos: carga.datos,
        listar: () => conSesion((token) => listarDocumentos(vehiculo.id, token)),
        crear: () => conSesion((token) => crearDocumento(vehiculo.id, datos, token)),
      })
    } catch (e) {
      // Un envío anterior sí se había guardado: la lista todavía no lo muestra.
      if (comoApiError(e).codigo === YA_GUARDADO) carga.recargar()
      throw e
    }
    setFormulario((anterior) => ({ vez: anterior.vez + 1 }))
    avisar('Documento guardado.')
    carga.recargar()
  }

  // En el celular el formulario queda arriba de la lista: se lleva a la vista.
  function renovar(documento: Documento) {
    setFormulario((anterior) => ({ vez: anterior.vez + 1, tipo: documento.tipo }))
    const suave = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    seccionRegistrar.current?.scrollIntoView({ block: 'nearest', behavior: suave ? 'smooth' : 'auto' })
  }

  function alEliminar(documento: Documento) {
    setAEliminar(null)
    enfocarLista.current = true
    avisar(`Eliminaste ${nombreDelDocumento(documento)}.`, true)
    carga.recargar()
  }

  function alCerrarDialogo(huboError: boolean) {
    setAEliminar(null)
    if (huboError) carga.recargar()
  }

  const documentos = carga.datos ?? []

  return (
    <Stack spacing={3}>
      <TituloConPlaca>
        Documentos de <Placa placa={vehiculo.placa} tipo={vehiculo.tipo} grande />
      </TituloConPlaca>

      {/* Desde unos 900 px, el formulario a la izquierda y la lista a la derecha. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 380px) minmax(0, 1fr)' },
          gap: 3,
          alignItems: 'start',
        }}
      >
        {vehiculo.activo ? (
          <Card
            component="section"
            ref={seccionRegistrar}
            aria-labelledby={ids.registrar}
            sx={{ p: { xs: 2, sm: 2.5 }, scrollMarginTop: 16 }}
          >
            <Typography component="h2" variant="h3" id={ids.registrar} sx={{ mb: 2 }}>
              Registrar documento
            </Typography>
            <FormularioDocumento
              key={formulario.vez}
              tipoInicial={formulario.tipo}
              idTitulo={ids.registrar}
              textoGuardar="Guardar documento"
              onGuardar={registrar}
              envioDudoso={envioDudoso}
            />
          </Card>
        ) : (
          <Alert severity="info">
            Este vehículo está desactivado: puedes consultar, editar y eliminar sus documentos, pero no registrar nuevos.
          </Alert>
        )}

        <Card component="section" aria-labelledby={ids.lista} sx={{ p: { xs: 2, sm: 2.5 }, scrollMarginTop: 16 }}>
          {/* La línea separa la cabecera de los documentos: sin documentos quedaba suelta (sesión 27). */}
          <Box sx={documentos.length > 0 ? { pb: 2, borderBottom: 1, borderColor: 'divider' } : undefined}>
            <Typography
              component="h2"
              variant="h3"
              id={ids.lista}
              ref={tituloLista}
              tabIndex={-1}
              sx={{ display: 'block' }}
            >
              Documentos registrados
            </Typography>
            {/* Una sola región de estado: dice cuántos hay, o que no hay ninguno, al cambiar la lista. */}
            {carga.datos && (
              <Typography role="status" color="textSecondary" sx={{ mt: 1 }}>
                {documentos.length === 0
                  ? 'Este vehículo aún no tiene documentos. Registra el SOAT o la tecnomecánica.'
                  : `${contar(documentos.length, 'documento', 'documentos')}, por tipo. Arriba, el que vence primero.`}
              </Typography>
            )}
          </Box>

          <AvisoExito enLista />

          <EstadoDeCarga carga={carga} textoCargando="Cargando los documentos…" lista>
            {/* Con la lista vacía también va un fragmento: si no, EstadoDeCarga seguiría mostrando «Cargando». */}
            {carga.datos && (
              <>
                {agruparPorTipo(documentos).map((grupo, i) => (
                  <Box component="section" key={grupo[0].tipo} aria-labelledby={`${ids.lista}-${grupo[0].tipo}`} sx={{ mt: i === 0 ? 2 : 3 }}>
                    <Typography
                      component="h3"
                      variant="overline"
                      id={`${ids.lista}-${grupo[0].tipo}`}
                      sx={{ display: 'block', color: 'text.secondary' }}
                    >
                      {NOMBRE_TIPO[grupo[0].tipo]} · {contar(grupo.length, 'registro', 'registros')}
                    </Typography>
                    <Bitacora>
                      {grupo.map((documento) => (
                        <FilaDocumento
                          key={documento.id}
                          documento={documento}
                          onRenovar={vehiculo.activo ? () => renovar(documento) : undefined}
                          onEliminar={() => setAEliminar(documento)}
                        />
                      ))}
                    </Bitacora>
                  </Box>
                ))}
              </>
            )}
          </EstadoDeCarga>
        </Card>
      </Box>

      <DialogoEliminarDocumento documento={aEliminar} onCerrar={alCerrarDialogo} onHecho={alEliminar} />
    </Stack>
  )
}

// Los documentos de cada tipo juntos, para que el que pide atención no quede debajo de uno vigente de
// otro tipo (revisión de las skills de la sesión 27). Llegan del que vence más tarde al que vence
// primero, así que en cada grupo el actual va arriba y sus renovados debajo; arriba va el grupo cuyo
// documento actual vence primero.
function agruparPorTipo(documentos: Documento[]): Documento[][] {
  const grupos = new Map<TipoDocumento, Documento[]>()
  for (const documento of documentos) grupos.set(documento.tipo, [...(grupos.get(documento.tipo) ?? []), documento])
  return [...grupos.values()].sort((a, b) => a[0].vencimiento.localeCompare(b[0].vencimiento))
}

interface FilaDocumentoProps {
  documento: Documento
  // Solo en un vehículo activo, que puede recibir el documento nuevo.
  onRenovar?: () => void
  onEliminar: () => void
}

function FilaDocumento({ documento, onRenovar, onEliminar }: FilaDocumentoProps) {
  const nombre = nombreDelDocumento(documento)
  const renovable = onRenovar && (documento.estado === 'VENCIDO' || documento.estado === 'POR_VENCER')
  return (
    <AsientoDocumento documento={documento}>
      {/* En el celular, «Renovar» va con borde en su propia línea: con los tres botones en una fila,
         «Eliminar» bajaba solo a otra. Desde 600 px caben juntos (sesión 27). Solo uno de los dos
         «Renovar» se muestra a la vez, así que el lector de pantalla no lo oye dos veces. */}
      {renovable && (
        <Box sx={{ display: { xs: 'block', sm: 'none' }, mt: 1.5 }}>
          <Button onClick={onRenovar} size="small" variant="outlined" startIcon={<AutorenewOutlined />} aria-label={`Renovar ${nombre}`}>
            Renovar
          </Button>
        </Box>
      )}
      {/* Cada botón nombra su documento para el lector de pantalla; el nombre empieza con el texto visible. Van
         sin borde para no repetir un recuadro en cada asiento; el margen negativo alinea el ícono con
         el texto de arriba (revisión visual de la sesión 27). «Eliminar» va en gris para que el único rojo
         sea el del documento vencido; el diálogo que confirma sí va en rojo. */}
      <Stack direction="row" sx={{ gap: 1, mt: 1, ml: -1.5, flexWrap: 'wrap' }}>
        {renovable && (
          <Button
            onClick={onRenovar}
            size="small"
            variant="text"
            startIcon={<AutorenewOutlined />}
            aria-label={`Renovar ${nombre}`}
            sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
          >
            Renovar
          </Button>
        )}
        <Button
          component={Link}
          to={`/documentos/${documento.id}/editar`}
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
      </Stack>
    </AsientoDocumento>
  )
}
