// Celulares de menos de 360 px, como los de 320: ahí el nombre va más pequeño para caber en una línea.
export const angosto = '@media (max-width: 359.95px)'

// El carrito y los botones del encabezado se ven del mismo tamaño: 40 px en el celular, 32 en los más
// angostos y 44 desde 600 px (decisión de Ivan, sesión 36).
export const tamanoIcono = {
  width: { xs: 40, sm: 44 },
  height: { xs: 40, sm: 44 },
  [angosto]: { width: 32, height: 32 },
}

// Aunque el botón se vea más pequeño, el área que responde al toque sigue siendo de 44 × 44 px.
export const areaDeToque = {
  '&::after': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 44,
    height: 44,
    transform: 'translate(-50%, -50%)',
  },
}
