import particular138 from './particular-138.webp'
import particular200 from './particular-200.webp'
import particular276 from './particular-276.webp'
import particular400 from './particular-400.webp'
import taxi138 from './taxi-138.webp'
import taxi200 from './taxi-200.webp'
import taxi276 from './taxi-276.webp'
import taxi400 from './taxi-400.webp'

// Imágenes de los vehículos desde la sesión 11 (27/11/2026): el sedán lo generó Ivan con ChatGPT y
// el taxi con Gemini; sin logos ni nombres de fabricantes. Van en WebP, más livianas que PNG.
// `width` y `height` dan la proporción, para que la página no salte mientras cargan.

// Los dos carros de la bienvenida, separados (sesión 17): cada uno se ve a 132 px en el celular y
// a 200 px desde 600 px. El navegador elige la versión de 200 o de 400 px según la pantalla.
const tamanosBienvenida = '(min-width: 600px) 200px, 132px'
export const imagenesBienvenida = [
  { src: particular200, srcSet: `${particular200} 200w, ${particular400} 400w`, sizes: tamanosBienvenida, width: 400, height: 161 },
  { src: taxi200, srcSet: `${taxi200} 200w, ${taxi400} 400w`, sizes: tamanosBienvenida, width: 400, height: 178 },
]

// Los carros de la «bahía» se ven a 138 px de ancho (sesión 14). En pantallas de alta densidad,
// como la de un celular, el navegador elige la versión de 276 px para que no se vean borrosos.
export const imagenesVehiculo = {
  TAXI: { src: taxi138, srcSet: `${taxi138} 1x, ${taxi276} 2x`, width: 138, height: 62 },
  PARTICULAR: { src: particular138, srcSet: `${particular138} 1x, ${particular276} 2x`, width: 138, height: 71 },
}
