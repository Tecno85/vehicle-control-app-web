import { ApiError } from '../api/api-client.ts'

// Un envío que falló sin saber si la base alcanzó a guardarlo: lo que se envió y los registros que
// ya había antes de enviarlo.
export interface EnvioDudoso<Datos> {
  datos: Datos
  idsPrevios: ReadonlySet<number>
}

interface Registro<Datos, Guardado> {
  datos: Datos
  // Los que muestra la lista; null si todavía no cargó.
  previos: Guardado[] | null
  listar: () => Promise<Guardado[]>
  crear: () => Promise<Guardado>
}

export const YA_GUARDADO = 'YA_GUARDADO'

// Registra un gasto o un documento sin repetirlo al reintentar. La base no puede distinguir un
// reintento de dos registros iguales, que son válidos, y si se pierde la respuesta no se sabe si
// guardó (hallazgo M-01 de la revisión del 19/12/2026). Por eso, después de un envío dudoso, antes
// de volver a enviar se busca en la lista uno nuevo con los mismos datos.
// `dudoso` es la ref de la página: recuerda el envío entre un intento y el siguiente.
export async function registrarSinRepetir<Datos extends object, Guardado extends Datos & { id: number }>(
  dudoso: { current: EnvioDudoso<Datos> | null },
  { datos, previos, listar, crear }: Registro<Datos, Guardado>,
): Promise<Guardado> {
  let antes = previos
  if (dudoso.current) {
    const { datos: enviados, idsPrevios } = dudoso.current
    antes = await listar()
    const guardado = antes.find((registro) => !idsPrevios.has(registro.id) && coincide(registro, enviados))
    dudoso.current = null
    if (guardado) {
      if (coincide(guardado, datos)) return guardado
      throw new ApiError(
        'Lo que enviaste antes sí se guardó y ya está en la lista. Si querías corregirlo, edítalo allí; si es otro registro, vuelve a guardar.',
        409,
        YA_GUARDADO,
      )
    }
  }
  try {
    return await crear()
  } catch (error) {
    // Sin la lista de antes no se puede reconocer uno nuevo: el reintento envía otra vez.
    if (esDudoso(error) && antes) dudoso.current = { datos, idsPrevios: new Set(antes.map(({ id }) => id)) }
    throw error
  }
}

// Con un 4xx, core-service rechazó los datos y no guardó nada. Sin respuesta o con un 5xx no se sabe.
function esDudoso(error: unknown): boolean {
  return !(error instanceof ApiError) || error.status === undefined || error.status >= 500
}

function coincide<Datos extends object>(registro: Datos, datos: Datos): boolean {
  return (Object.keys(datos) as (keyof Datos)[]).every((campo) => registro[campo] === datos[campo])
}
