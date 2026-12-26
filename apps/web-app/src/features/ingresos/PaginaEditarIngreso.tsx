import { useCallback, useId } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import { Link, useNavigate, useParams } from 'react-router'
import { BackButton } from '../../components/BackButton.tsx'
import { Placa } from '../../components/Placa.tsx'
import { TituloConPlaca } from '../../components/TituloConPlaca.tsx'
import { AppShell } from '../../components/layout/AppShell.tsx'
import { actualizarIngreso, obtenerIngreso } from '../../api/vehiculos.api.ts'
import type { DatosIngreso } from '../../types/vehiculo.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { BotonCerrarSesion } from '../auth/BotonCerrarSesion.tsx'
import { EstadoDeCarga } from '../../components/EstadoDeCarga.tsx'
import { useDatosRemotos } from '../../utils/useDatosRemotos.ts'
import type { EstadoConAviso } from '../../components/AvisoExito.tsx'
import { FormularioIngreso } from './FormularioIngreso.tsx'
import { formatearPesos } from '../../utils/formato.ts'
import { mesDe } from '../../utils/fechas.ts'

// /ingresos/:id/editar (pantalla 31 de la evidencia de sesión 3). Se puede
// abrir o recargar sola: carga el ingreso con la placa de su vehículo. Al
// guardar o cancelar, vuelve a la lista del vehículo en el mes del ingreso.
export function PaginaEditarIngreso() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { conSesion } = useAcceso()
  const cargar = useCallback((token: string) => obtenerIngreso(id, token), [id])
  const carga = useDatosRemotos(cargar)
  const ingreso = carga.datos
  const idTitulo = useId()

  const lista = ingreso ? `/vehiculos/${ingreso.vehiculo_id}/ingresos?mes=${mesDe(ingreso.fecha)}` : '/vehiculos'

  async function guardar(datos: DatosIngreso) {
    if (!ingreso) return
    const guardado = await conSesion((token) => actualizarIngreso(ingreso.id, datos, token))
    // Solo se nombra el ahorro si esta edición lo quitó o lo creó.
    let aviso = 'Ingreso actualizado.'
    if (guardado.ahorro_prima !== ingreso.ahorro_prima) {
      aviso = guardado.ahorro_prima === null
        ? 'Ingreso actualizado, sin ahorro para la prima.'
        : `Ingreso actualizado, con ${formatearPesos(guardado.ahorro_prima)} de ahorro para la prima.`
    }
    // Con replace, «Atrás» no vuelve al formulario que ya se guardó.
    navigate(`/vehiculos/${guardado.vehiculo_id}/ingresos?mes=${mesDe(guardado.fecha)}`, {
      replace: true,
      state: { aviso } satisfies EstadoConAviso,
    })
  }

  return (
    <AppShell acciones={<BotonCerrarSesion />}>
      <title>{ingreso ? `Editar ingreso de ${ingreso.vehiculo.placa} · Control Vehicular` : 'Editar ingreso · Control Vehicular'}</title>
      <Box sx={{ mb: 2, ml: -1 }}>
        <BackButton onClick={() => navigate(lista)} />
      </Box>
      <TituloConPlaca id={idTitulo} mb={3}>
        {ingreso ? (
          <>
            Editar ingreso de <Placa placa={ingreso.vehiculo.placa} tipo={ingreso.vehiculo.tipo} grande />
          </>
        ) : (
          'Editar ingreso'
        )}
      </TituloConPlaca>
      <EstadoDeCarga carga={carga} textoCargando="Cargando el ingreso…">
        {ingreso && (
          <Card sx={{ p: { xs: 2, sm: 3 }, maxWidth: 560 }}>
            <FormularioIngreso
              key={ingreso.id}
              reglas={{ tipo: ingreso.tipo, cuotaReferencia: ingreso.cuota_referencia }}
              ingreso={ingreso}
              idTitulo={idTitulo}
              textoGuardar="Guardar cambios"
              onGuardar={guardar}
              cancelar={
                <Button component={Link} to={lista} variant="outlined">
                  Cancelar
                </Button>
              }
            />
          </Card>
        )}
      </EstadoDeCarga>
    </AppShell>
  )
}
