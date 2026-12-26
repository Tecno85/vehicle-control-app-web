import { useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import InputAdornment from '@mui/material/InputAdornment'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import type { Categoria, DatosGasto, Gasto } from '../../types/gasto.ts'
import { fechaHoy } from '../../utils/fechas.ts'
import type { DatosRemotos } from '../../utils/useDatosRemotos.ts'
import type { EnvioDudoso } from '../../utils/registrar-sin-repetir.ts'
import { useBorrador } from '../../utils/useBorrador.ts'
import { useFechaAlDia } from '../../utils/useFechaAlDia.ts'
import { conPuntosDeMiles, formatearPesos } from '../../utils/formato.ts'
import { alTerminarElClic } from '../../utils/al-terminar-el-clic.ts'
import { comoApiError } from '../../api/api-client.ts'
import {
  LARGO_DESCRIPCION,
  categoriasParaElegir,
  unirCategorias,
  datosParaEnviar,
  erroresDelServidor,
  primerCampoConError,
  validar,
  validarCampo,
  valoresIniciales,
  type CampoGasto,
  type ErroresGasto,
} from './gasto-formulario.ts'
import { NuevaCategoria } from './NuevaCategoria.tsx'
import { AvisoBorrador } from '../../components/AvisoBorrador.tsx'
import { EstadoDeCarga } from '../../components/EstadoDeCarga.tsx'

interface FormularioGastoProps {
  // Todas las de la cuenta, o null mientras cargan; el formulario ofrece las que se pueden elegir.
  categorias: Categoria[] | null
  cargaCategorias: DatosRemotos<Categoria[]>
  // Sin `gasto` registra uno nuevo; con él, lo edita.
  gasto?: Gasto
  // Nombre del formulario para el lector de pantalla: el id de su título.
  idTitulo: string
  textoGuardar: string
  // Guarda y sigue (vuelve a la lista o limpia el formulario). Si core-service
  // rechaza los datos, lanza el error y el formulario lo muestra.
  onGuardar: (datos: DatosGasto) => Promise<void>
  // El envío sin respuesta que recuerda la página, para conservarlo con lo escrito.
  envioDudoso?: RefObject<EnvioDudoso<DatosGasto> | null>
  // Los gastos del vehículo, para avisar si el día ya tiene el ahorro que se guardó con su ingreso.
  previos?: Gasto[] | null
  cancelar?: ReactNode
}

// Pantallas 19 y 21 de la evidencia de sesión 3: registrar y editar un gasto.
// Funciona como el formulario de ingreso: revisa cada campo al salir de él y,
// si algo falla al guardar, lleva el foco al primer campo con error.
export function FormularioGasto({ categorias, cargaCategorias, gasto, idTitulo, textoGuardar, onGuardar, envioDudoso, previos, cancelar }: FormularioGastoProps) {
  const { valores, setValores, editados, setEditados, conservarSiVencio, guardar, recuperado } = useBorrador(() => valoresIniciales(gasto), [], envioDudoso)
  const [errores, setErrores] = useState<ErroresGasto>({})
  useFechaAlDia(!gasto && !editados.has('fecha'), setValores)
  const [enviando, setEnviando] = useState(false)
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)
  // Las creadas con «+ Nueva categoría», hasta que la página vuelva a cargar la lista.
  const [creadas, setCreadas] = useState<Categoria[]>([])
  const [pedidosDeFoco, setPedidosDeFoco] = useState(0)
  const destinoFoco = useRef<CampoGasto | 'aviso' | null>(null)
  const campos = useRef<Partial<Record<CampoGasto, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null>>>({})
  const aviso = useRef<HTMLDivElement>(null)

  const opciones = categorias ? categoriasParaElegir(unirCategorias(categorias, creadas), gasto) : []

  // Antes los $5.000 se registraban a mano: por costumbre, quedarían dos en el mismo día (A5 de la
  // maqueta del 25/12/2026, sesión 32). Solo avisa; no impide guardar.
  const ahorroDelDia = previos?.find((x) => x.ingreso_id !== null && x.fecha === valores.fecha && String(x.categoria_id) === valores.categoria)

  useEffect(() => {
    const destino = destinoFoco.current
    destinoFoco.current = null
    if (destino === 'aviso') aviso.current?.focus()
    else if (destino) campos.current[destino]?.focus()
  }, [pedidosDeFoco])

  // El foco se mueve después de pintar, cuando el campo o el aviso ya existen.
  function enfocar(destino: CampoGasto | 'aviso') {
    destinoFoco.current = destino
    setPedidosDeFoco((anterior) => anterior + 1)
  }

  // La categoría nueva queda elegida y el foco vuelve a la lista de categorías.
  function alCrearCategoria(categoria: Categoria) {
    setCreadas((anteriores) => [...anteriores, categoria])
    cambiar('categoria', String(categoria.id))
    enfocar('categoria')
  }

  function cambiar(campo: CampoGasto, valor: string) {
    setValores((anteriores) => ({ ...anteriores, [campo]: valor }))
    setEditados((anteriores) => (anteriores.has(campo) ? anteriores : new Set(anteriores).add(campo)))
    // El mensaje se borra mientras se corrige y vuelve a revisarse al salir del campo.
    setErrores((anteriores) => {
      const siguientes = { ...anteriores }
      delete siguientes[campo]
      return siguientes
    })
  }

  // Solo se revisa un campo que se editó: no se marca un error en un campo que
  // la usuaria apenas recorrió con el tabulador.
  function alSalir(campo: CampoGasto) {
    if (!editados.has(campo)) return
    // El valor se muestra con sus puntos de miles, como en la lista: así se nota un cero de más.
    if (campo === 'valor') setValores((anteriores) => ({ ...anteriores, valor: conPuntosDeMiles(anteriores.valor) }))
    const mensaje = validarCampo(campo, valores)
    if (mensaje) alTerminarElClic(() => setErrores((anteriores) => ({ ...anteriores, [campo]: mensaje })))
  }

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    if (enviando) return
    setErrorGeneral(null)
    const encontrados = validar(valores)
    const primero = primerCampoConError(encontrados)
    setErrores(encontrados)
    if (primero) {
      enfocar(primero)
      return
    }

    setEnviando(true)
    try {
      await guardar(() => onGuardar(datosParaEnviar(valores)))
    } catch (e) {
      setEnviando(false)
      conservarSiVencio(e)
      const error = comoApiError(e)
      // FECHA_FUTURA y CATEGORIA_NO_VALIDA traen un mensaje por campo; el
      // vehículo desactivado y los demás errores van en el aviso de arriba.
      const { errores: delServidor, sinCampo } = erroresDelServidor(error.campos)
      const campoConError = primerCampoConError(delServidor)
      setErrores(delServidor)
      if (sinCampo || !campoConError) setErrorGeneral(error.message)
      enfocar(campoConError ?? 'aviso')
    }
  }

  // Muestra el mensaje de error o, si no hay, la ayuda del campo.
  function ayuda(campo: CampoGasto, texto?: string) {
    return { error: Boolean(errores[campo]), helperText: errores[campo] ?? texto }
  }

  function guardarCampo(campo: CampoGasto) {
    return (elemento: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null) => {
      campos.current[campo] = elemento
    }
  }

  return (
    <Stack component="form" spacing={2.5} onSubmit={enviar} noValidate aria-labelledby={idTitulo}>
      {errorGeneral && (
        <Alert severity="error" ref={aviso} tabIndex={-1}>
          {errorGeneral}
        </Alert>
      )}
      {recuperado && <AvisoBorrador boton={textoGuardar} motivo={recuperado} />}
      <Typography variant="body2" color="text.secondary">
        Los campos con * son obligatorios.
      </Typography>

      <TextField
        name="fecha"
        label="Fecha"
        type="date"
        value={valores.fecha}
        onChange={(e) => cambiar('fecha', e.target.value)}
        onBlur={() => alSalir('fecha')}
        inputRef={guardarCampo('fecha')}
        required
        fullWidth
        {...ayuda('fecha')}
        slotProps={{ htmlInput: { max: fechaHoy() } }}
      />
      <TextField
        name="valor"
        label="Valor"
        value={valores.valor}
        onChange={(e) => cambiar('valor', e.target.value)}
        onBlur={() => alSalir('valor')}
        inputRef={guardarCampo('valor')}
        required
        fullWidth
        {...ayuda('valor', 'En pesos, sin decimales.')}
        slotProps={{
          input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
          htmlInput: { inputMode: 'numeric', autoComplete: 'off' },
        }}
      />
      {/* El formulario se muestra completo desde el principio y solo la categoría espera: si aparecía al
          llegar las categorías, en el celular empujaba la lista de gastos 529 px (opción A de la maqueta
          del 22/12/2026, sesión 29). Si no cargan, el aviso va aquí y lo escrito sigue. */}
      <EstadoDeCarga carga={cargaCategorias} textoCargando="Cargando las categorías…">
        {/* Una lista nativa: el celular la abre con su propio selector. */}
        <TextField
          select
          name="categoria"
          label="Categoría"
          value={categorias ? valores.categoria : ''}
          onChange={(e) => cambiar('categoria', e.target.value)}
          onBlur={() => alSalir('categoria')}
          inputRef={guardarCampo('categoria')}
          required
          fullWidth
          {...ayuda('categoria')}
          slotProps={{ select: { native: true, disabled: !categorias } }}
        >
          <option value="">{categorias ? 'Elige una categoría' : 'Cargando las categorías…'}</option>
          {opciones.map((categoria) => (
            <option key={categoria.id} value={String(categoria.id)}>
              {categoria.activo ? categoria.nombre : `${categoria.nombre} (desactivada)`}
            </option>
          ))}
        </TextField>
        {ahorroDelDia && (
          <Alert severity="info" sx={{ mt: 1 }}>
            Este día ya tiene {formatearPesos(ahorroDelDia.valor)} de ahorro para la prima: se guardó con el ingreso. No hace falta registrarlo otra vez.
          </Alert>
        )}
        <NuevaCategoria deshabilitada={!categorias} onCreada={alCrearCategoria} onFallo={conservarSiVencio} />
      </EstadoDeCarga>
      <TextField
        name="descripcion"
        label="Descripción"
        value={valores.descripcion}
        onChange={(e) => cambiar('descripcion', e.target.value)}
        onBlur={() => alSalir('descripcion')}
        inputRef={guardarCampo('descripcion')}
        required
        fullWidth
        multiline
        minRows={2}
        {...ayuda('descripcion', `Hasta ${LARGO_DESCRIPCION} caracteres.`)}
        slotProps={{ htmlInput: { maxLength: LARGO_DESCRIPCION } }}
      />

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
        <Button type="submit" variant="contained" disabled={enviando || !categorias}>
          {enviando ? 'Guardando…' : textoGuardar}
        </Button>
        {cancelar}
      </Stack>
    </Stack>
  )
}
