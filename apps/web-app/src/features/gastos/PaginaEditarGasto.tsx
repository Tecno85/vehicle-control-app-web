import { useCallback, useId } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import { Link, useNavigate, useParams } from 'react-router'
import { BackButton } from '../../components/BackButton.tsx'
import { Placa } from '../../components/Placa.tsx'
import { TituloConPlaca } from '../../components/TituloConPlaca.tsx'
import { AppShell } from '../../components/layout/AppShell.tsx'
import { actualizarGasto, obtenerGasto } from '../../api/gastos.api.ts'
import type { DatosGasto } from '../../types/gasto.ts'
import { mesDe } from '../../utils/fechas.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { BotonCerrarSesion } from '../auth/BotonCerrarSesion.tsx'
import { EstadoDeCarga } from '../../components/EstadoDeCarga.tsx'
import { comoApiError } from '../../api/api-client.ts'
import { useDatosRemotos } from '../../utils/useDatosRemotos.ts'
import type { EstadoConAviso } from '../../components/AvisoExito.tsx'
import { FormularioGasto } from './FormularioGasto.tsx'
import { useCategorias } from './useCategorias.ts'

// /gastos/:id/editar (pantalla 21 de la evidencia de sesión 3). Se puede abrir
// o recargar sola: carga el gasto con la placa de su vehículo y las categorías
// de la cuenta. Al guardar o cancelar, vuelve a la lista del vehículo en el mes
// del gasto.
export function PaginaEditarGasto() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { conSesion } = useAcceso()
  const cargar = useCallback((token: string) => obtenerGasto(id, token), [id])
  const carga = useDatosRemotos(cargar)
  const { carga: cargaCategorias, categorias, actualizar: actualizarCategorias } = useCategorias()
  const gasto = carga.datos
  const idTitulo = useId()

  const lista = gasto ? `/vehiculos/${gasto.vehiculo_id}/gastos?mes=${mesDe(gasto.fecha)}` : '/vehiculos'

  async function guardar(datos: DatosGasto) {
    if (!gasto) return
    try {
      const guardado = await conSesion((token) => actualizarGasto(gasto.id, datos, token))
      // Con replace, «Atrás» no vuelve al formulario que ya se guardó.
      navigate(`/vehiculos/${guardado.vehiculo_id}/gastos?mes=${mesDe(guardado.fecha)}`, {
        replace: true,
        state: { aviso: 'Gasto actualizado.' } satisfies EstadoConAviso,
      })
    } catch (e) {
      // La categoría elegida pudo desactivarse en otra pestaña: se recarga la lista.
      if (comoApiError(e).codigo === 'CATEGORIA_NO_VALIDA') actualizarCategorias()
      throw e
    }
  }

  return (
    <AppShell acciones={<BotonCerrarSesion />}>
      <title>{gasto ? `Editar gasto de ${gasto.vehiculo.placa} · Control Vehicular` : 'Editar gasto · Control Vehicular'}</title>
      <Box sx={{ mb: 2, ml: -1 }}>
        <BackButton onClick={() => navigate(lista)} />
      </Box>
      <TituloConPlaca id={idTitulo} mb={3}>
        {gasto ? (
          <>
            Editar gasto de <Placa placa={gasto.vehiculo.placa} tipo={gasto.vehiculo.tipo} grande />
          </>
        ) : (
          'Editar gasto'
        )}
      </TituloConPlaca>
      <EstadoDeCarga carga={carga} textoCargando="Cargando el gasto…">
        {/* Se llega con una dirección guardada: la lista no ofrece editar este ahorro. */}
        {gasto && gasto.ingreso_id !== null && (
          <Alert severity="info" sx={{ maxWidth: 560 }}>
            Este ahorro se creó con el ingreso de ese día. Para cambiarlo, edita el ingreso.
            <Box sx={{ mt: 1.5 }}>
              <Button component={Link} to={`/ingresos/${gasto.ingreso_id}/editar`} variant="contained">
                Editar el ingreso
              </Button>
            </Box>
          </Alert>
        )}
        {gasto && gasto.ingreso_id === null && (
          <Card sx={{ p: { xs: 2, sm: 3 }, maxWidth: 560 }}>
            {!gasto.categoria.activo && (
              <Alert severity="info" sx={{ mb: 2.5 }}>
                La categoría «{gasto.categoria.nombre}» está desactivada. Puedes conservarla en este gasto, pero no elegirla en otros.
              </Alert>
            )}
            <FormularioGasto
              key={gasto.id}
              categorias={categorias}
              cargaCategorias={cargaCategorias}
              gasto={gasto}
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
