import Box from '@mui/material/Box'
import type { TipoVehiculo } from '../types/vehiculo.ts'

// El punto del tipo de vehículo: relleno de amarillo para el taxi y vacío para el particular.
// Es decorativo, porque el tipo siempre va escrito al lado. Usa borde y no sombra, para que se
// vea también cuando Windows fuerza sus propios colores.
export function PuntoTipo({ tipo, tamano = 10 }: { tipo: TipoVehiculo; tamano?: number }) {
  return (
    <Box
      component="span"
      aria-hidden
      sx={{
        width: tamano,
        height: tamano,
        flexShrink: 0,
        borderRadius: '50%',
        border: '1.5px solid',
        borderColor: 'text.primary',
        bgcolor: tipo === 'TAXI' ? 'primary.main' : 'background.paper',
      }}
    />
  )
}

interface PlacaProps {
  placa: string
  tipo: TipoVehiculo
  // La grande es la de los títulos del vehículo y sus registros; la normal, la de las tarjetas de la
  // flota. La grande mide 24 px, para guardar proporción con el carro del detalle (decisión de Ivan
  // del 6/12/2026, primero en el celular y después también en escritorio). En los títulos de
  // Ingresos, Gastos y Documentos se queda en 24 px, aunque el texto del título sea más grande: Ivan
  // vio la maqueta con 30 px y prefirió dejarla así (7/12/2026).
  grande?: boolean
  // La placa vacía del aviso de «no encontrado»: con el borde punteado, como lo que falta.
  vacia?: boolean
}

// La placa como en el carro: borde de tinta, letra gruesa y espaciada, y el punto del tipo.
export function Placa({ placa, tipo, grande = false, vacia = false }: PlacaProps) {
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1,
        maxWidth: '100%',
        border: '2px solid',
        borderStyle: vacia ? 'dashed' : 'solid',
        borderColor: 'text.primary',
        borderRadius: grande ? '8px' : '6px',
        px: grande ? 1.75 : 1.25,
        py: grande ? '2px' : '1px',
        bgcolor: 'background.paper',
        color: 'text.primary',
        fontWeight: 700,
        fontSize: grande ? '1.5rem' : '1.125rem',
        lineHeight: grande ? '2rem' : '1.625rem',
        letterSpacing: '0.14em',
        overflowWrap: 'anywhere',
      }}
    >
      <PuntoTipo tipo={tipo} />
      {placa}
    </Box>
  )
}
