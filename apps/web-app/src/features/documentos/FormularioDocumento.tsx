import { useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import type { DatosDocumento, Documento, TipoDocumento } from '../../types/documento.ts'
import { comoApiError } from '../../api/api-client.ts'
import type { EnvioDudoso } from '../../utils/registrar-sin-repetir.ts'
import { useBorrador } from '../../utils/useBorrador.ts'
import { alTerminarElClic } from '../../utils/al-terminar-el-clic.ts'
import { NOMBRE_TIPO } from './documento-formato.ts'
import { AvisoBorrador } from '../../components/AvisoBorrador.tsx'
import {
  LARGO_NOMBRE_DOCUMENTO,
  datosParaEnviar,
  erroresDelServidor,
  nombrePropuesto,
  primerCampoConError,
  validar,
  validarCampo,
  valoresIniciales,
  type CampoDocumento,
  type ErroresDocumento,
} from './documento-formulario.ts'

interface FormularioDocumentoProps {
  // Sin `documento` registra uno nuevo; con él, lo edita.
  documento?: Documento
  // Al renovar un documento: su tipo ya viene elegido y el foco empieza en el vencimiento, el campo que sigue.
  tipoInicial?: TipoDocumento
  // Nombre del formulario para el lector de pantalla: el id de su título.
  idTitulo: string
  textoGuardar: string
  // Guarda y sigue. Si core-service rechaza los datos, lanza el error y el
  // formulario lo muestra.
  onGuardar: (datos: DatosDocumento) => Promise<void>
  // El envío sin respuesta que recuerda la página, para conservarlo con lo escrito.
  envioDudoso?: RefObject<EnvioDudoso<DatosDocumento> | null>
  cancelar?: ReactNode
}

// Pantallas 13 y 29 de la evidencia de sesión 3, sin archivo: registrar y
// editar un documento. Funciona como los formularios de ingreso y gasto: revisa
// cada campo al salir de él y, si algo falla al guardar, lleva el foco al primer
// campo con error.
export function FormularioDocumento({ documento, tipoInicial, idTitulo, textoGuardar, onGuardar, envioDudoso, cancelar }: FormularioDocumentoProps) {
  const { valores, setValores, editados, setEditados, conservarSiVencio, guardar, recuperado } = useBorrador(
    () => valoresIniciales(documento, tipoInicial),
    tipoInicial ? ['tipo'] : [],
    envioDudoso,
  )
  const [errores, setErrores] = useState<ErroresDocumento>({})
  const [enviando, setEnviando] = useState(false)
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)
  const [pedidosDeFoco, setPedidosDeFoco] = useState(0)
  const destinoFoco = useRef<CampoDocumento | 'aviso' | null>(null)
  const campos = useRef<Partial<Record<CampoDocumento, HTMLInputElement | HTMLSelectElement | null>>>({})
  const aviso = useRef<HTMLDivElement>(null)
  // El último nombre que propuso el formulario. No se calcula con la fecha anterior: al cambiar el año
  // queda vacía o a medio escribir, y el nombre propuesto parecía escrito por la persona.
  const ultimoPropuesto = useRef(nombrePropuesto(valores))

  useEffect(() => {
    const destino = destinoFoco.current
    destinoFoco.current = null
    if (destino === 'aviso') aviso.current?.focus()
    else if (destino) campos.current[destino]?.focus()
  }, [pedidosDeFoco])

  // Sin desplazar la página: la que renueva ya lleva el formulario a la vista.
  useEffect(() => {
    if (tipoInicial) campos.current.vencimiento?.focus({ preventScroll: true })
  }, [tipoInicial])

  // El foco se mueve después de pintar, cuando el campo o el aviso ya existen.
  function enfocar(destino: CampoDocumento | 'aviso') {
    destinoFoco.current = destino
    setPedidosDeFoco((anterior) => anterior + 1)
  }

  function cambiar(campo: CampoDocumento, valor: string) {
    const siguientes = { ...valores, [campo]: valor }
    const cambiados: CampoDocumento[] = [campo]
    // En un documento nuevo, el nombre se propone con el tipo y el año del vencimiento mientras la
    // persona no escriba otro: solo se cambia si está vacío o tiene el que se propuso antes.
    if (!documento && campo !== 'nombre') {
      const propuesto = nombrePropuesto(siguientes)
      if (propuesto && (valores.nombre === '' || valores.nombre === ultimoPropuesto.current)) {
        ultimoPropuesto.current = propuesto
        siguientes.nombre = propuesto
        cambiados.push('nombre')
      }
    }
    setValores(siguientes)
    setEditados((anteriores) => (cambiados.every((c) => anteriores.has(c)) ? anteriores : new Set([...anteriores, ...cambiados])))
    // El mensaje se borra mientras se corrige y vuelve a revisarse al salir del campo.
    setErrores((anteriores) => {
      const sinError = { ...anteriores }
      for (const c of cambiados) delete sinError[c]
      return sinError
    })
  }

  // Solo se revisa un campo que se editó: no se marca un error en un campo que
  // la usuaria apenas recorrió con el tabulador.
  function alSalir(campo: CampoDocumento) {
    if (!editados.has(campo)) return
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
      // Los errores de datos traen un mensaje por campo; el vehículo
      // desactivado y los demás van en el aviso de arriba.
      const { errores: delServidor, sinCampo } = erroresDelServidor(error.campos)
      const campoConError = primerCampoConError(delServidor)
      setErrores(delServidor)
      if (sinCampo || !campoConError) setErrorGeneral(error.message)
      enfocar(campoConError ?? 'aviso')
    }
  }

  // Muestra el mensaje de error o, si no hay, la ayuda del campo.
  function ayuda(campo: CampoDocumento, texto?: string) {
    return { error: Boolean(errores[campo]), helperText: errores[campo] ?? texto }
  }

  function guardarCampo(campo: CampoDocumento) {
    return (elemento: HTMLInputElement | HTMLSelectElement | null) => {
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

      {/* Una lista nativa: el celular la abre con su propio selector. La primera opción no se
          puede elegir: solo dice qué hacer mientras no se ha elegido un tipo. */}
      <TextField
        select
        name="tipo"
        label="Tipo"
        value={valores.tipo}
        onChange={(e) => cambiar('tipo', e.target.value)}
        onBlur={() => alSalir('tipo')}
        inputRef={guardarCampo('tipo')}
        required
        fullWidth
        {...ayuda('tipo')}
        slotProps={{ select: { native: true } }}
      >
        <option value="" disabled>
          Elige el tipo
        </option>
        <option value="SOAT">{NOMBRE_TIPO.SOAT}</option>
        <option value="TECNOMECANICA">{NOMBRE_TIPO.TECNOMECANICA}</option>
      </TextField>
      {/* El vencimiento va antes que el nombre, porque el nombre se propone con su año (R2 de la
          revisión independiente de la sesión 29). */}
      <TextField
        name="vencimiento"
        label="Vencimiento"
        type="date"
        value={valores.vencimiento}
        onChange={(e) => cambiar('vencimiento', e.target.value)}
        onBlur={() => alSalir('vencimiento')}
        inputRef={guardarCampo('vencimiento')}
        required
        fullWidth
        {...ayuda('vencimiento', 'El último día en que el documento está vigente.')}
      />
      <TextField
        name="nombre"
        label="Nombre"
        value={valores.nombre}
        onChange={(e) => cambiar('nombre', e.target.value)}
        onBlur={() => alSalir('nombre')}
        inputRef={guardarCampo('nombre')}
        required
        fullWidth
        {...ayuda('nombre', `Hasta ${LARGO_NOMBRE_DOCUMENTO} caracteres. Por ejemplo, «SOAT 2027».`)}
        slotProps={{ htmlInput: { maxLength: LARGO_NOMBRE_DOCUMENTO, autoComplete: 'off' } }}
      />

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
        <Button type="submit" variant="contained" disabled={enviando}>
          {enviando ? 'Guardando…' : textoGuardar}
        </Button>
        {cancelar}
      </Stack>
    </Stack>
  )
}
