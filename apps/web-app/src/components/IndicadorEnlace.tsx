import ChevronRight from '@mui/icons-material/ChevronRight'

// Flecha al final de una fila o tarjeta que es un enlace, para que se note que abre otra pantalla
// (revisión de la sesión 23). Es decorativa: el enlace ya tiene su nombre.
export function IndicadorEnlace() {
  return <ChevronRight aria-hidden sx={{ flexShrink: 0, ml: 'auto', color: 'text.secondary' }} />
}
