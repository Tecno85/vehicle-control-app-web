import { useEffect, useRef, useState } from 'react'
import BlockOutlined from '@mui/icons-material/BlockOutlined'
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import EditOutlined from '@mui/icons-material/EditOutlined'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link, useNavigate, useParams } from 'react-router'
import { activarVehiculo } from '../../api/vehiculos.api.ts'
import { BackButton } from '../../components/BackButton.tsx'
import { Bahia } from '../../components/Bahia.tsx'
import { Cifra } from '../../components/Cifra.tsx'
import { Placa } from '../../components/Placa.tsx'
import { SectionCard } from '../../components/SectionCard.tsx'
import { AppShell } from '../../components/layout/AppShell.tsx'
import type { VehiculoConRegistros } from '../../types/vehiculo.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { BotonCerrarSesion } from '../auth/BotonCerrarSesion.tsx'
import { TarjetaDocumentos } from '../documentos/TarjetaDocumentos.tsx'
import { AvisoExito, type EstadoConAviso } from '../../components/AvisoExito.tsx'
import { Dato } from './Dato.tsx'
import { DialogoQuitarVehiculo, type AccionQuitar } from './DialogoQuitarVehiculo.tsx'
import { EstadoDeCarga } from './EstadoDeCarga.tsx'
import { EtiquetasVehiculo } from './EtiquetasVehiculo.tsx'
import { TotalesDelMes } from './TotalesDelMes.tsx'
import { comoApiError, useVehiculo } from './useDatosRemotos.ts'
import { contar } from '../../utils/formato.ts'
import { nombreTipo } from './vehiculo-formato.ts'

// Pantallas 11 y 12 de la evidencia de sesión 3: los datos del vehículo, cuántos
// registros tiene, los totales del mes actual, cómo están su SOAT y su tecnomecánica,
// y los caminos a sus ingresos, gastos y documentos.
export function PaginaVehiculo() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const carga = useVehiculo(id)
  const vehiculo = carga.datos

  return (
    <AppShell acciones={<BotonCerrarSesion />}>
      <title>{vehiculo ? `${vehiculo.placa} · Control Vehicular` : 'Vehículo · Control Vehicular'}</title>
      <Box sx={{ mb: 2, ml: -1 }}>
        <BackButton onClick={() => navigate('/vehiculos')} />
      </Box>
      <AvisoExito />
      <EstadoDeCarga carga={carga} textoCargando="Cargando el vehículo…">
        {vehiculo && <DetalleVehiculo vehiculo={vehiculo} recargar={carga.recargar} />}
      </EstadoDeCarga>
    </AppShell>
  )
}

interface DetalleVehiculoProps {
  vehiculo: VehiculoConRegistros
  recargar: () => void
}

function DetalleVehiculo({ vehiculo, recargar }: DetalleVehiculoProps) {
  const navigate = useNavigate()
  const { conSesion } = useAcceso()
  const [dialogoAbierto, setDialogoAbierto] = useState(false)
  const [activando, setActivando] = useState(false)
  const [errorActivar, setErrorActivar] = useState<string | null>(null)
  const titulo = useRef<HTMLHeadingElement>(null)
  // El estado que debe tener el vehículo para pasar el foco al título, o null.
  const enfocarCuando = useRef<boolean | null>(null)

  const { ingresos, gastos, documentos } = vehiculo.registros
  const totalRegistros = ingresos + gastos + documentos
  const tieneRegistros = totalRegistros > 0
  // Con registros se desactiva para conservarlos; sin registros se puede eliminar.
  const accion: AccionQuitar | null = tieneRegistros ? (vehiculo.activo ? 'desactivar' : null) : 'eliminar'

  // Al desactivarlo o activarlo desaparece el botón que tenía el foco: el foco
  // pasa al título cuando llega el vehículo actualizado.
  useEffect(() => {
    if (enfocarCuando.current !== null && vehiculo.activo === enfocarCuando.current) {
      enfocarCuando.current = null
      titulo.current?.focus()
    }
  }, [vehiculo])

  function avisar(aviso: string) {
    navigate(`/vehiculos/${vehiculo.id}`, { replace: true, state: { aviso } satisfies EstadoConAviso })
    recargar()
  }

  // Sin confirmación, como al activar una categoría: no borra ni esconde nada y se puede deshacer.
  async function activar() {
    setActivando(true)
    setErrorActivar(null)
    try {
      await conSesion((token) => activarVehiculo(vehiculo.id, token))
      enfocarCuando.current = true
      avisar('Vehículo activado. Ya puede recibir registros nuevos.')
    } catch (e) {
      setErrorActivar(comoApiError(e).message)
      recargar()
    } finally {
      setActivando(false)
    }
  }

  function alTerminar() {
    if (accion === 'eliminar') {
      // Con replace, «Atrás» no regresa al vehículo que ya no existe.
      navigate('/vehiculos', { replace: true, state: { aviso: 'Vehículo eliminado.' } satisfies EstadoConAviso })
      return
    }
    setDialogoAbierto(false)
    enfocarCuando.current = false
    avisar('Vehículo desactivado.')
  }

  function alCerrar(huboError: boolean) {
    setDialogoAbierto(false)
    if (huboError) recargar()
  }

  return (
    <Stack spacing={3}>
      {/* La ficha: el carro en su bahía, la placa como título y las etiquetas. */}
      <Card
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: { xs: 2, sm: 3 },
          p: { xs: 2, sm: 2.5 },
        }}
      >
        <Bahia vehiculo={vehiculo} ficha />
        <Stack spacing={1} sx={{ minWidth: 0, maxWidth: '100%' }}>
          <Typography variant="h1" ref={titulo} tabIndex={-1} sx={{ m: 0 }}>
            <Placa placa={vehiculo.placa} tipo={vehiculo.tipo} grande />
          </Typography>
          <Typography color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>
            {vehiculo.marca} · {vehiculo.modelo}
          </Typography>
          <EtiquetasVehiculo vehiculo={vehiculo} />
        </Stack>
      </Card>

      <Stack direction={{ xs: 'column', sm: 'row' }} useFlexGap sx={{ gap: 1.5, flexWrap: 'wrap' }}>
        {/* Un vehículo desactivado no recibe registros nuevos, pero los suyos se pueden consultar. */}
        <Button component={Link} to={`/vehiculos/${vehiculo.id}/ingresos`} variant="contained">
          {vehiculo.activo ? 'Registrar ingreso' : 'Ver ingresos'}
        </Button>
        <Button component={Link} to={`/vehiculos/${vehiculo.id}/gastos`} variant="outlined">
          {vehiculo.activo ? 'Registrar gasto' : 'Ver gastos'}
        </Button>
        <Button component={Link} to={`/vehiculos/${vehiculo.id}/documentos`} variant="outlined">
          {vehiculo.activo ? 'Registrar documento' : 'Ver documentos'}
        </Button>
        <Button
          component={Link}
          to={`/vehiculos/${vehiculo.id}/editar`}
          variant="outlined"
          startIcon={<EditOutlined />}
        >
          Editar
        </Button>
        {!vehiculo.activo && (
          <Button
            variant="outlined"
            startIcon={<CheckCircleOutlined />}
            onClick={() => void activar()}
            disabled={activando}
          >
            {activando ? 'Activando…' : 'Activar'}
          </Button>
        )}
        {accion && (
          <Button
            variant="outlined"
            color={accion === 'eliminar' ? 'error' : 'primary'}
            startIcon={accion === 'eliminar' ? <DeleteOutlined /> : <BlockOutlined />}
            onClick={() => setDialogoAbierto(true)}
          >
            {accion === 'eliminar' ? 'Eliminar' : 'Desactivar'}
          </Button>
        )}
      </Stack>

      {errorActivar && <Alert severity="error">{errorActivar}</Alert>}

      {!vehiculo.activo && (
        <Alert severity="info">
          Este vehículo está desactivado: no cuenta en tu flota ni recibe registros nuevos. Cuando vuelva a
          trabajar, pulsa «Activar».
        </Alert>
      )}

      {/* Desde la tableta, dos columnas: a la izquierda los datos y los documentos; a la derecha, los registros. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
          gap: 2,
          alignItems: 'start',
        }}
      >
        <Stack spacing={2}>
          <SectionCard title="Datos del vehículo">
            <Box
              component="dl"
              sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: 2, rowGap: 2.25, m: 0 }}
            >
              <Dato nombre="Tipo">{nombreTipo(vehiculo.tipo)}</Dato>
              <Dato nombre="Estado">{vehiculo.activo ? 'Activo' : 'Desactivado'}</Dato>
              <Dato nombre="Marca">{vehiculo.marca}</Dato>
              <Dato nombre="Modelo">{vehiculo.modelo}</Dato>
              {vehiculo.tipo === 'TAXI' ? (
                <>
                  <Dato nombre="Conductor">{vehiculo.conductor ?? 'Sin conductor'}</Dato>
                  <Dato nombre="Cuota diaria">
                    {vehiculo.cuota_diaria === null ? '—' : <Cifra valor={vehiculo.cuota_diaria} />}
                  </Dato>
                </>
              ) : (
                <Dato nombre="inDrive">{vehiculo.habilitado_indrive ? 'Habilitado' : 'No habilitado'}</Dato>
              )}
            </Box>
          </SectionCard>
          <TarjetaDocumentos documentos={vehiculo.documentos} />
        </Stack>

        <SectionCard title="Registros">
          <Box component="dl" sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', m: 0 }}>
            <Registro nombre="Ingresos" cantidad={ingresos} />
            <Registro nombre="Gastos" cantidad={gastos} />
            <Registro nombre="Documentos" cantidad={documentos} />
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            {!tieneRegistros
              ? 'Aún no tiene ingresos, gastos ni documentos: se puede eliminar.'
              : vehiculo.activo
                ? `Tiene ${contar(totalRegistros, 'registro', 'registros')}: se puede desactivar para ${totalRegistros === 1 ? 'conservarlo' : 'conservarlos'}, pero no eliminar.`
                : `Tiene ${contar(totalRegistros, 'registro', 'registros')}: por eso no se puede eliminar.`}
          </Typography>
          <Box sx={{ mt: 2.5, pt: 2, borderTop: 1, borderColor: 'divider' }}>
            <TotalesDelMes totales={vehiculo.totales} />
          </Box>
        </SectionCard>
      </Box>

      {accion && (
        <DialogoQuitarVehiculo
          vehiculo={vehiculo}
          accion={accion}
          abierto={dialogoAbierto}
          onCerrar={alCerrar}
          onHecho={alTerminar}
        />
      )}
    </Stack>
  )
}

// Cuántos registros de un tipo tiene el vehículo, con una línea entre cada uno.
function Registro({ nombre, cantidad }: { nombre: string; cantidad: number }) {
  return (
    <Box sx={{ minWidth: 0, pl: 2, borderLeft: 1, borderColor: 'divider', '&:first-of-type': { pl: 0, borderLeft: 0 } }}>
      {/* Por debajo de 900 px, la etiqueta va en letra normal: con Saira, «DOCUMENTOS» en mayúscula
          no cabía y se partía a mitad de palabra (decisión de Ivan del 29/11/2026). */}
      <Typography
        component="dt"
        variant="overline"
        sx={{
          display: 'block',
          color: 'text.secondary',
          overflowWrap: 'anywhere',
          textTransform: { xs: 'none', md: 'uppercase' },
          letterSpacing: { xs: 0, md: '0.12em' },
          fontSize: { xs: '0.75rem', md: '0.6875rem' },
        }}
      >
        {nombre}
      </Typography>
      {/* Del tamaño del neto del mes, para que ningún número compita con él (6/12/2026). */}
      <Typography
        component="dd"
        sx={{ m: 0, fontWeight: 700, fontSize: '1.375rem', lineHeight: '1.75rem' }}
      >
        {cantidad}
      </Typography>
    </Box>
  )
}
