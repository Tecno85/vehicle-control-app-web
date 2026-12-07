import particular200 from './particular-200.webp'
import particular276 from './particular-276.webp'
import particular340 from './particular-340.webp'
import particular400 from './particular-400.webp'
import particular510 from './particular-510.webp'
import taxi200 from './taxi-200.webp'
import taxi276 from './taxi-276.webp'
import taxi340 from './taxi-340.webp'
import taxi400 from './taxi-400.webp'
import taxi510 from './taxi-510.webp'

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

// Los carros de la «bahía» (sesión 14): se ven a 155 px en las tarjetas de la flota y a 170 px en la
// ficha del detalle (sesión 20). Cada bahía dice en `sizes` cuánto mide, y el navegador elige la
// versión que alcanza para la densidad de la pantalla; con 510 px, un celular de 3× no la agranda y
// no se ve borrosa. `width` y `height` son los de la versión de 276 px: solo dan la proporción.
const anchosBahia = (v276: string, v340: string, v510: string) => `${v276} 276w, ${v340} 340w, ${v510} 510w`
export const imagenesVehiculo = {
  TAXI: { src: taxi276, srcSet: anchosBahia(taxi276, taxi340, taxi510), width: 276, height: 123 },
  PARTICULAR: {
    src: particular276,
    srcSet: anchosBahia(particular276, particular340, particular510),
    width: 276,
    height: 142,
  },
}
