import bienvenida600 from './bienvenida-600.webp'
import bienvenida900 from './bienvenida-900.webp'
import particular138 from './particular-138.webp'
import particular276 from './particular-276.webp'
import taxi138 from './taxi-138.webp'
import taxi276 from './taxi-276.webp'

// Imágenes de los vehículos desde la sesión 11 (27/11/2026): el sedán lo generó Ivan con ChatGPT y
// el taxi con Gemini; sin logos ni nombres de fabricantes. Van en WebP, más livianas que PNG.
// `width` y `height` dan la proporción, para que la página no salte mientras cargan.

// La pareja del ingreso se ve a 220 px en el celular y a 300 px desde 600 px.
export const imagenBienvenida = {
  src: bienvenida600,
  srcSet: `${bienvenida600} 600w, ${bienvenida900} 900w`,
  sizes: '(min-width: 600px) 300px, 220px',
  width: 900,
  height: 463,
}

// Los carros de la «bahía» se ven a 138 px de ancho (sesión 14). En pantallas de alta densidad,
// como la de un celular, el navegador elige la versión de 276 px para que no se vean borrosos.
export const imagenesVehiculo = {
  TAXI: { src: taxi138, srcSet: `${taxi138} 1x, ${taxi276} 2x`, width: 138, height: 62 },
  PARTICULAR: { src: particular138, srcSet: `${particular138} 1x, ${particular276} 2x`, width: 138, height: 71 },
}
