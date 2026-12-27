import { useEffect, useId, useRef, useState } from 'react'
import BlockOutlined from '@mui/icons-material/BlockOutlined'
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import EditOutlined from '@mui/icons-material/EditOutlined'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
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
import { TODOS_LOS_MESES } from '../../utils/fechas.ts'
import type { FichaVehiculo } from '../../types/vehiculo.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { BotonCerrarSesion } from '../auth/BotonCerrarSesion.tsx'
import { TarjetaDocumentos } from '../documentos/TarjetaDocumentos.tsx'
import { AvisoExito, type EstadoConAviso } from '../../components/AvisoExito.tsx'
import { Dato } from './Dato.tsx'
import { DialogoQuitarVehiculo, type AccionQuitar } from './DialogoQuitarVehiculo.tsx'
import { EstadoDeCarga, noEncontrado } from '../../components/EstadoDeCarga.tsx'
import { TarjetaAhorroPrima } from './TarjetaAhorroPrima.tsx'
import { EtiquetasVehiculo } from './EtiquetasVehiculo.tsx'
import { ROTULO_REGISTROS, TotalesDelMes } from './TotalesDelMes.tsx'
import { comoApiError } from '../../api/api-client.ts'
import { useFichaVehiculo, useTotalesPorMes } from './useVehiculo.ts'
import { contar } from '../../utils/formato.ts'
import type { EstadoVerLista } from '../../utils/useIrALaLista.ts'
import { muestraIngresos, recibeIngresos } from './vehiculo-formato.ts'

// Pantallas 11 y 12 de la evidencia de sesión 3: los datos del vehículo, cuántos
// registros tiene, los totales del mes actual (o del anterior si este aún está
// vacío), cómo están su SOAT y su tecnomecánica, y los caminos a sus ingresos,
// gastos y documentos.
export function PaginaVehiculo() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const carga = useFichaVehiculo(id)
  const vehiculo = carga.datos

  return (
    <AppShell acciones={<BotonCerrarSesion />}>
      <title>{vehiculo ? `${vehiculo.placa} · Control Vehicular` : 'Vehículo · Control Vehicular'}</title>
      {!noEncontrado(carga) && (
        <Box sx={{ mb: 2, ml: -1 }}>
          <BackButton onClick={() => navigate('/vehiculos')} />
        </Box>
      )}
      <AvisoExito />
      <EstadoDeCarga carga={carga} textoCargando="Cargando el vehículo…" principal>
        {vehiculo && <DetalleVehiculo vehiculo={vehiculo} recargar={carga.recargar} />}
      </EstadoDeCarga>
    </AppShell>
  )
}

interface DetalleVehiculoProps {
  vehiculo: FichaVehiculo
  recargar: () => void
}

function DetalleVehiculo({ vehiculo, recargar }: DetalleVehiculoProps) {
  const navigate = useNavigate()
  const { conSesion } = useAcceso()
  const [dialogoAbierto, setDialogoAbierto] = useState(false)
  const [activando, setActivando] = useState(false)
  const [errorActivar, setErrorActivar] = useState<string | null>(null)
  const titulo = useRef<HTMLHeadingElement>(null)
  const idOpciones = useId()
  const totalesPorMes = useTotalesPorMes(vehiculo)
  // El estado que debe tener el vehículo para pasar el foco al título, o null.
  const enfocarCuando = useRef<boolean | null>(null)

  const { ingresos, gastos, documentos } = vehiculo.registros
  const totalRegistros = ingresos + gastos + documentos
  const tieneRegistros = totalRegistros > 0
  // Con registros se desactiva para conservarlos; sin registros se puede eliminar.
  const accion: AccionQuitar | null = tieneRegistros ? (vehiculo.activo ? 'desactivar' : null) : 'eliminar'
  // Los caminos a los registros. Como en las tarjetas de «Mis vehículos», el que no recibe ingresos
  // empieza por el gasto. Un vehículo desactivado no recibe registros nuevos: solo ofrece ver los
  // tipos de registro que tiene, y su acción principal es «Activar» (revisión visual de la sesión 27).
  const { activo } = vehiculo
  const conIngresos = recibeIngresos(vehiculo)
  const verIngresos = muestraIngresos(vehiculo)
  const enlaces = activo
    ? [
        ...(conIngresos ? [{ ruta: 'ingresos', texto: 'Registrar ingreso' }] : []),
        { ruta: 'gastos', texto: 'Registrar gasto' },
        { ruta: 'documentos', texto: 'Registrar documento' },
        ...(!conIngresos && ingresos > 0 ? [{ ruta: 'ingresos', texto: 'Ver ingresos' }] : []),
      ]
    : [
        ...(ingresos > 0 ? [{ ruta: 'ingresos', texto: 'Ver ingresos' }] : []),
        ...(gastos > 0 ? [{ ruta: 'gastos', texto: 'Ver gastos' }] : []),
        ...(documentos > 0 ? [{ ruta: 'documentos', texto: 'Ver documentos' }] : []),
      ]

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
          <Typography color="textSecondary" sx={{ overflowWrap: 'anywhere' }}>
            {vehiculo.marca} · {vehiculo.modelo}
          </Typography>
          <EtiquetasVehiculo vehiculo={vehiculo} />
        </Stack>
      </Card>

      {!activo && (
        <Alert severity="info">
          Este vehículo está desactivado: no cuenta en tu flota ni recibe registros nuevos.
          {tieneRegistros && ' Puedes consultar lo que ya tiene.'}
          <Box sx={{ mt: 1.5 }}>
            <Button variant="contained" startIcon={<CheckCircleOutlined />} onClick={() => void activar()} disabled={activando}>
              {activando ? 'Activando…' : 'Activar'}
            </Button>
          </Box>
        </Alert>
      )}

      {errorActivar && <Alert severity="error">{errorActivar}</Alert>}

      <Stack direction={{ xs: 'column', sm: 'row' }} useFlexGap sx={{ gap: 1.5, flexWrap: 'wrap' }}>
        {/* En un vehículo activo, el primero es la acción principal. */}
        {enlaces.map(({ ruta, texto }, i) => (
          <Button
            key={ruta}
            component={Link}
            to={`/vehiculos/${vehiculo.id}/${ruta}`}
            variant={activo && i === 0 ? 'contained' : 'outlined'}
          >
            {texto}
          </Button>
        ))}
        {/* Desde 600 px, editar y desactivar van a la derecha y sin borde, aparte de los registros
            del día a día; en el celular bajan al final de la página (revisión visual de la sesión 27). */}
        <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1, ml: 'auto' }}>
          <OpcionesDelVehiculo vehiculoId={vehiculo.id} accion={accion} variante="text" onQuitar={() => setDialogoAbierto(true)} />
        </Box>
      </Stack>

      {/* Desde la tableta, dos columnas: a la izquierda los datos y los documentos; a la derecha, los registros. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
          gap: 2,
          alignItems: 'start',
        }}
      >
        {/* En el celular, «Registros» va primero, después de los botones: el neto del mes es lo que más se
            consulta (U4 de la maqueta de las tareas diarias, 18/12/2026). El orden de la página es el mismo
            que se ve, para el teclado y el lector de pantalla; desde la tableta, la cuadrícula lo pasa a la derecha. */}
        <Stack spacing={2} sx={{ gridColumn: { sm: 2 }, gridRow: { sm: 1 } }}>
          <SectionCard title="Registros">
            {/* Los conteos son de toda la historia; los totales de abajo, de un solo mes (sesión 27). */}
            <Typography component="h3" variant="overline" sx={{ ...ROTULO_REGISTROS, mb: 1.5 }}>
              Todos los meses
            </Typography>
            {/* Los contadores van en columnas (tres, o dos sin los ingresos) si caben en la tarjeta; si no, uno debajo del otro,
                como las filas de los totales: por debajo de 360 px y entre 600 y unos 750 px,
                «Documentos ›» se partía a mitad de palabra (decisión de Ivan del 18/12/2026). */}
            <Box sx={{ containerType: 'inline-size' }}>
              <Box component="dl" sx={{ display: 'grid', m: 0, [ENTRAN_TRES]: { gridTemplateColumns: `repeat(${verIngresos ? 3 : 2}, minmax(0, 1fr))` } }}>
                {/* Ingresos y gastos abren «Todos los meses», que es lo que cuentan: con el mes actual, «3
                    ingresos» llevaba a una lista de 2 (UX7 de la auditoría de UX/UI de la sesión 28). */}
                {verIngresos && (
                  <Registro nombre="Ingresos" cantidad={ingresos} ruta={`/vehiculos/${vehiculo.id}/ingresos?mes=${TODOS_LOS_MESES}`} conFormulario={activo && conIngresos} />
                )}
                <Registro nombre="Gastos" cantidad={gastos} ruta={`/vehiculos/${vehiculo.id}/gastos?mes=${TODOS_LOS_MESES}`} conFormulario={activo} />
                <Registro nombre="Documentos" cantidad={documentos} ruta={`/vehiculos/${vehiculo.id}/documentos`} conFormulario={activo} />
              </Box>
            </Box>
            <Box sx={{ mt: 2.5, pt: 2, borderTop: 1, borderColor: 'divider' }}>
              {/* Sin ningún ingreso ni gasto, una frase en lugar de cuatro filas en $ 0 (revisión de las
                  skills de la sesión 27). El botón repite la acción principal de arriba, con borde. */}
              {ingresos + gastos === 0 ? (
                <>
                  <Typography>
                    Aún no tiene {verIngresos ? 'ingresos ni gastos' : 'gastos'}.
                    {activo && ` Cuando registres uno, aquí verás ${verIngresos ? 'los totales' : 'el total'} del mes.`}
                  </Typography>
                  {activo && (
                    <Button component={Link} to={`/vehiculos/${vehiculo.id}/${enlaces[0].ruta}`} variant="outlined" sx={{ mt: 1.5 }}>
                      {enlaces[0].texto}
                    </Button>
                  )}
                </>
              ) : (
                <TotalesDelMes
                  {...totalesPorMes}
                  mesActual={vehiculo.totales.mes}
                  mesVacio={vehiculo.totalesAnteriores ? vehiculo.totales.mes : undefined}
                  soloGastos={!verIngresos}
                />
              )}
            </Box>
          </SectionCard>
          {vehiculo.ahorro_prima && <TarjetaAhorroPrima ahorro={vehiculo.ahorro_prima} />}
        </Stack>
        <Stack spacing={2} sx={{ gridColumn: { sm: 1 }, gridRow: { sm: 1 } }}>
          {/* Sin tipo, marca ni modelo: ya están arriba, en la ficha (revisión visual de la sesión 27). */}
          <SectionCard title="Datos del vehículo">
            <Box
              component="dl"
              sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: 2, rowGap: 2.25, m: 0 }}
            >
              <Dato nombre="Estado">{vehiculo.activo ? 'Activo' : 'Desactivado'}</Dato>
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
          <TarjetaDocumentos documentos={vehiculo.documentos} vehiculoId={vehiculo.id} activo={activo} />
        </Stack>

      </Box>

      {/* En el celular, editar y desactivar van aquí, con la razón de desactivar en lugar de eliminar.
          Desde 600 px están arriba y el diálogo ya da esa razón. */}
      <Box
        component="section"
        aria-labelledby={idOpciones}
        sx={{ display: { xs: 'flex', sm: 'none' }, flexDirection: 'column', gap: 1.5, pt: 2.5, borderTop: 1, borderColor: 'divider' }}
      >
        <Typography component="h2" variant="overline" id={idOpciones} sx={{ display: 'block', color: 'text.secondary' }}>
          Opciones del vehículo
        </Typography>
        <OpcionesDelVehiculo vehiculoId={vehiculo.id} accion={accion} variante="outlined" onQuitar={() => setDialogoAbierto(true)} />
        <Typography variant="body2" color="textSecondary">
          {!tieneRegistros
            ? `Aún no tiene ${verIngresos ? 'ingresos, gastos' : 'gastos'} ni documentos: se puede eliminar.`
            : vehiculo.activo
              ? `Tiene ${contar(totalRegistros, 'registro', 'registros')}: se puede desactivar para ${totalRegistros === 1 ? 'conservarlo' : 'conservarlos'}, pero no eliminar.`
              : `Tiene ${contar(totalRegistros, 'registro', 'registros')}: por eso no se puede eliminar.`}
        </Typography>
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

interface OpcionesDelVehiculoProps {
  vehiculoId: number
  accion: AccionQuitar | null
  variante: 'text' | 'outlined'
  onQuitar: () => void
}

// Editar y desactivar (o eliminar, si no tiene registros): lo que se hace pocas veces.
function OpcionesDelVehiculo({ vehiculoId, accion, variante, onQuitar }: OpcionesDelVehiculoProps) {
  return (
    <>
      <Button component={Link} to={`/vehiculos/${vehiculoId}/editar`} variant={variante} startIcon={<EditOutlined />}>
        Editar
      </Button>
      {accion && (
        // En tinta, como «Editar»: el rojo queda para el botón del diálogo, donde se confirma
        // (auditoría de UX/UI de la sesión 28, opción B de UX16).
        <Button
          variant={variante}
          startIcon={accion === 'eliminar' ? <DeleteOutlined /> : <BlockOutlined />}
          onClick={onQuitar}
        >
          {accion === 'eliminar' ? 'Eliminar' : 'Desactivar'}
        </Button>
      )}
    </>
  )
}

// El ancho de la lista desde el que «Documentos ›» cabe en su columna, con la letra de 13 px y el
// relleno de 12 px (medido: a 360 px la lista mide 294).
const ENTRAN_TRES = '@container (min-width: 290px)'

// Cuántos registros de un tipo tiene el vehículo, con una línea entre cada uno. El nombre es el
// enlace a su lista: antes, para consultar un gasto viejo había que entrar por «Registrar gasto»
// (revisión de las skills de la sesión 27). Toda la columna responde al toque, no solo la palabra.
function Registro({ nombre, cantidad, ruta, conFormulario }: { nombre: string; cantidad: number; ruta: string; conFormulario: boolean }) {
  // Con registros, la página baja hasta la lista. Sin ellos no hay qué consultar, y sin formulario la
  // lista ya está arriba.
  const estado = conFormulario && cantidad > 0 ? ({ verLista: true } satisfies EstadoVerLista) : undefined
  return (
    <Box
      sx={{
        position: 'relative',
        minWidth: 0,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        gap: 2,
        py: 0.75,
        borderTop: 1,
        borderColor: 'divider',
        '&:first-of-type': { borderTop: 0 },
        [ENTRAN_TRES]: {
          display: 'block',
          py: 0,
          pl: 1.5,
          borderTop: 0,
          borderLeft: 1,
          '&:first-of-type': { pl: 0, borderLeft: 0 },
        },
      }}
    >
      {/* La etiqueta va en letra normal en todos los anchos: en mayúscula, «DOCUMENTOS» no cabía en
          el celular (29/11/2026), y como enlace se lee mejor así. Desde el 18/12/2026, un poco más
          grande (F15 de la maqueta de los últimos ajustes, decisión de Ivan), alineada a la izquierda. */}
      <Typography
        component="dt"
        variant="overline"
        sx={{
          display: 'block',
          color: 'text.secondary',
          overflowWrap: 'anywhere',
          textTransform: 'none',
          letterSpacing: 0,
          // A 14 px, «Documentos ›» se partía a 320 y a 600 px (la tarjeta va en dos columnas).
          fontSize: { xs: '0.8125rem', md: '0.875rem' },
          lineHeight: '1.25rem',
        }}
      >
        <ButtonBase
          component={Link}
          to={ruta}
          state={estado}
          sx={{
            font: 'inherit',
            letterSpacing: 'inherit',
            textTransform: 'inherit',
            color: 'text.primary',
            textDecoration: 'underline',
            textUnderlineOffset: 3,
            '@media (hover: hover)': { '&:hover': { textDecorationThickness: 2 } },
            '&::after': { content: '""', position: 'absolute', inset: 0 },
          }}
        >
          {nombre}
          <span aria-hidden="true">&nbsp;›</span>
        </ButtonBase>
      </Typography>
      {/* Del tamaño del neto del mes, para que ningún número compita con él (6/12/2026). En columnas,
          a 6 px de su nombre, que antes quedaba pegado (maqueta de los espacios, 18/12/2026). */}
      <Typography component="dd" sx={{ m: 0, typography: 'h3', [ENTRAN_TRES]: { mt: 0.75 } }}>
        {cantidad}
      </Typography>
    </Box>
  )
}
