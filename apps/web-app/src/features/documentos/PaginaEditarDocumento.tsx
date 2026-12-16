import { useCallback, useId } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import { Link, useNavigate, useParams } from 'react-router'
import { BackButton } from '../../components/BackButton.tsx'
import { Placa } from '../../components/Placa.tsx'
import { TituloConPlaca } from '../../components/TituloConPlaca.tsx'
import { AppShell } from '../../components/layout/AppShell.tsx'
import { actualizarDocumento, obtenerDocumento } from '../../api/documentos.api.ts'
import type { DatosDocumento } from '../../types/documento.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { BotonCerrarSesion } from '../auth/BotonCerrarSesion.tsx'
import { EstadoDeCarga } from '../../components/EstadoDeCarga.tsx'
import { useDatosRemotos } from '../../utils/useDatosRemotos.ts'
import type { EstadoConAviso } from '../../components/AvisoExito.tsx'
import { FormularioDocumento } from './FormularioDocumento.tsx'

// /documentos/:id/editar (pantalla 29 de la evidencia de sesión 3, sin
// reemplazar archivo). Se puede abrir o recargar sola: carga el documento con la
// placa de su vehículo. Al guardar o cancelar, vuelve a los documentos del vehículo.
export function PaginaEditarDocumento() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { conSesion } = useAcceso()
  const cargar = useCallback((token: string) => obtenerDocumento(id, token), [id])
  const carga = useDatosRemotos(cargar)
  const documento = carga.datos
  const idTitulo = useId()

  const lista = documento ? `/vehiculos/${documento.vehiculo_id}/documentos` : '/vehiculos'

  async function guardar(datos: DatosDocumento) {
    if (!documento) return
    const guardado = await conSesion((token) => actualizarDocumento(documento.id, datos, token))
    // Con replace, «Atrás» no vuelve al formulario que ya se guardó.
    navigate(`/vehiculos/${guardado.vehiculo_id}/documentos`, {
      replace: true,
      state: { aviso: 'Documento actualizado.' } satisfies EstadoConAviso,
    })
  }

  return (
    <AppShell acciones={<BotonCerrarSesion />}>
      <title>
        {documento ? `Editar documento de ${documento.vehiculo.placa} · Control Vehicular` : 'Editar documento · Control Vehicular'}
      </title>
      <Box sx={{ mb: 2, ml: -1 }}>
        <BackButton onClick={() => navigate(lista)} />
      </Box>
      <TituloConPlaca id={idTitulo} mb={3}>
        {documento ? (
          <>
            Editar documento de <Placa placa={documento.vehiculo.placa} tipo={documento.vehiculo.tipo} grande />
          </>
        ) : (
          'Editar documento'
        )}
      </TituloConPlaca>
      <EstadoDeCarga carga={carga} textoCargando="Cargando el documento…">
        {documento && (
          <Card sx={{ p: { xs: 2, sm: 3 }, maxWidth: 560 }}>
            <FormularioDocumento
              key={documento.id}
              documento={documento}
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
