// Texto que solo oye el lector de pantalla. En `sx`, `width: 1` sería el 100 %: van en píxeles.
// Quien lo use necesita un contenedor con `position: 'relative'`.
export const visualmenteOculto = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  p: 0,
  m: '-1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
} as const
