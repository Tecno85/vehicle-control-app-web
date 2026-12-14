import { useCallback, useEffect, useId, useRef, useState } from 'react'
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
import { AppShell } from '../../components/layout/AppShell.tsx'
import { crearDocumento, listarDocumentos } from '../../api/documentos.api.ts'
import type { DatosDocumento, Documento } from '../../types/documento.ts'
import type { VehiculoConRegistros } from '../../types/vehiculo.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { BotonCerrarSesion } from '../auth/BotonCerrarSesion.tsx'
import { AvisoExito, type EstadoConAviso } from '../../components/AvisoExito.tsx'
import { EstadoDeCarga } from '../../components/EstadoDeCarga.tsx'
import { useDatosRemotos } from '../../utils/useDatosRemotos.ts'
import { useVehiculo } from '../vehiculos/useVehiculo.ts'
import { contar } from '../../utils/formato.ts'
import { AsientoDocumento } from './AsientoDocumento.tsx'
import { DialogoEliminarDocumento } from './DialogoEliminarDocumento.tsx'
import { FormularioDocumento } from './FormularioDocumento.tsx'
import { nombreDelDocumento } from './documento-formato.ts'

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
      <Box sx={{ mb: 2, ml: -1 }}>
        <BackButton onClick={() => navigate(`/vehiculos/${encodeURIComponent(id)}`)} />
      </Box>
      <AvisoExito />
      <EstadoDeCarga carga={carga} textoCargando="Cargando el vehículo…">
        {vehiculo && <DocumentosDelVehiculo key={vehiculo.id} vehiculo={vehiculo} />}
      </EstadoDeCarga>
    </AppShell>
  )
}

function DocumentosDelVehiculo({ vehiculo }: { vehiculo: VehiculoConRegistros }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { conSesion } = useAcceso()
  const cargar = useCallback((token: string) => listarDocumentos(vehiculo.id, token), [vehiculo.id])
  const carga = useDatosRemotos(cargar)
  const [aEliminar, setAEliminar] = useState<Documento | null>(null)
  // Cambia después de guardar, para que el formulario vuelva a empezar vacío.
  const [formulario, setFormulario] = useState(0)
  const tituloLista = useRef<HTMLHeadingElement>(null)
  const enfocarLista = useRef(false)
  const ids = { registrar: useId(), lista: useId() }

  // Al eliminar desaparece el botón que tenía el foco: el foco pasa al título
  // de la lista cuando llega la lista actualizada.
  useEffect(() => {
    if (enfocarLista.current && carga.estado === 'listo') {
      enfocarLista.current = false
      tituloLista.current?.focus()
    }
  }, [carga.estado, carga.datos])

  function avisar(aviso: string) {
    navigate(pathname, { replace: true, state: { aviso } satisfies EstadoConAviso })
  }

  async function registrar(datos: DatosDocumento) {
    await conSesion((token) => crearDocumento(vehiculo.id, datos, token))
    setFormulario((anterior) => anterior + 1)
    avisar('Documento guardado.')
    carga.recargar()
  }

  function alEliminar(documento: Documento) {
    setAEliminar(null)
    enfocarLista.current = true
    avisar(`Eliminaste ${nombreDelDocumento(documento)}.`)
    carga.recargar()
  }

  function alCerrarDialogo(huboError: boolean) {
    setAEliminar(null)
    if (huboError) carga.recargar()
  }

  const documentos = carga.datos ?? []

  return (
    <Stack spacing={3}>
      <Typography variant="h1" sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 1.75, rowGap: 1 }}>
        Documentos de <Placa placa={vehiculo.placa} tipo={vehiculo.tipo} grande />
      </Typography>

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
          <Card component="section" aria-labelledby={ids.registrar} sx={{ p: { xs: 2, sm: 2.5 } }}>
            <Typography component="h2" variant="h3" id={ids.registrar} sx={{ mb: 2 }}>
              Registrar documento
            </Typography>
            <FormularioDocumento
              key={formulario}
              idTitulo={ids.registrar}
              textoGuardar="Guardar documento"
              onGuardar={registrar}
            />
          </Card>
        ) : (
          <Alert severity="info">
            Este vehículo está desactivado: puedes consultar, editar y eliminar sus documentos, pero no registrar nuevos.
          </Alert>
        )}

        <Card component="section" aria-labelledby={ids.lista} sx={{ p: { xs: 2, sm: 2.5 } }}>
          <Box sx={{ pb: 2, borderBottom: 1, borderColor: 'divider' }}>
            <Typography
              component="h2"
              variant="overline"
              id={ids.lista}
              ref={tituloLista}
              tabIndex={-1}
              sx={{ display: 'block', color: 'text.secondary' }}
            >
              Documentos registrados
            </Typography>
            {/* Una sola región de estado: dice cuántos hay, o que no hay ninguno, al cambiar la lista. */}
            {carga.datos && (
              <Typography role="status" color="text.secondary" sx={{ mt: 0.5 }}>
                {documentos.length === 0
                  ? 'Este vehículo aún no tiene documentos. Registra el SOAT o la tecnomecánica.'
                  : `${contar(documentos.length, 'documento', 'documentos')}, del que vence más tarde al que vence primero.`}
              </Typography>
            )}
          </Box>

          <EstadoDeCarga carga={carga} textoCargando="Cargando los documentos…">
            {/* Con la lista vacía también va un fragmento: si no, EstadoDeCarga seguiría mostrando «Cargando». */}
            {carga.datos && (
              <>
                {documentos.length > 0 && (
                  <Bitacora>
                    {documentos.map((documento) => (
                      <FilaDocumento key={documento.id} documento={documento} onEliminar={() => setAEliminar(documento)} />
                    ))}
                  </Bitacora>
                )}
              </>
            )}
          </EstadoDeCarga>
        </Card>
      </Box>

      <DialogoEliminarDocumento documento={aEliminar} onCerrar={alCerrarDialogo} onHecho={alEliminar} />
    </Stack>
  )
}

function FilaDocumento({ documento, onEliminar }: { documento: Documento; onEliminar: () => void }) {
  const nombre = nombreDelDocumento(documento)
  return (
    <AsientoDocumento documento={documento}>
      {/* Cada botón nombra su documento para el lector de pantalla; el nombre empieza con el texto visible. Van
         sin borde para no repetir un recuadro en cada asiento; el margen negativo alinea el ícono con
         el texto de arriba (revisión visual de la sesión 27). */}
      <Stack direction="row" sx={{ gap: 1, mt: 1, ml: -1.5, flexWrap: 'wrap' }}>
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
          color="error"
          startIcon={<DeleteOutlined />}
          aria-label={`Eliminar ${nombre}`}
        >
          Eliminar
        </Button>
      </Stack>
    </AsientoDocumento>
  )
}
