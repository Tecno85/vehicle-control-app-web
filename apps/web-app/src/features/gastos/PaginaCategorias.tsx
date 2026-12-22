import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import BlockOutlined from '@mui/icons-material/BlockOutlined'
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined'
import EditOutlined from '@mui/icons-material/EditOutlined'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useLocation, useNavigate } from 'react-router'
import { AvisoSellado } from '../../components/AvisoExito.tsx'
import { BackButton } from '../../components/BackButton.tsx'
import { AppShell } from '../../components/layout/AppShell.tsx'
import { activarCategoria, crearCategoria, listarCategorias, renombrarCategoria } from '../../api/gastos.api.ts'
import type { Categoria } from '../../types/gasto.ts'
import { esObjeto } from '../../api/api-client.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { BotonCerrarSesion } from '../auth/BotonCerrarSesion.tsx'
import { EstadoDeCarga } from '../../components/EstadoDeCarga.tsx'
import { comoApiError } from '../../api/api-client.ts'
import { useDatosRemotos } from '../../utils/useDatosRemotos.ts'
import {
  LARGO_NOMBRE_CATEGORIA,
  mensajeDelNombre,
  nombreDeLaCategoria,
  ordenarCategorias,
  validarNombreCategoria,
} from './categoria-formulario.ts'
import { DialogoDesactivarCategoria } from './DialogoDesactivarCategoria.tsx'

// A dónde vuelve «Volver»: a los gastos (o a la edición del gasto) desde donde
// se abrió la página. Si se abrió sola, a la flota.
function volverADe(estado: unknown): string {
  const volverA = esObjeto(estado) ? estado.volverA : undefined
  return typeof volverA === 'string' && volverA.startsWith('/') && !volverA.startsWith('//') ? volverA : '/vehiculos'
}

// /gastos/categorias (pantallas 20, 24 y 25 de la evidencia de sesión 3):
// agregar, renombrar, desactivar y volver a activar las categorías de gasto.
// No se eliminan: una desactivada se conserva en los gastos que ya la usan.
export function PaginaCategorias() {
  const navigate = useNavigate()
  const { state } = useLocation()
  // Se guarda al abrir: la dirección no cambia mientras se trabaja en la página.
  const [volverA] = useState(() => volverADe(state))
  const carga = useDatosRemotos(listarCategorias)

  return (
    <AppShell acciones={<BotonCerrarSesion />}>
      <title>Categorías de gasto · Control Vehicular</title>
      <Box sx={{ mb: 2, ml: -1 }}>
        <BackButton onClick={() => navigate(volverA)} />
      </Box>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Categorías de gasto
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3, maxWidth: 640 }}>
        Una categoría desactivada deja de aparecer al registrar gastos nuevos, pero se conserva en los gastos que ya la
        usan. Las categorías no se eliminan.
      </Typography>
      <EstadoDeCarga carga={carga} textoCargando="Cargando las categorías…">
        {carga.datos && <Categorias cargadas={carga.datos} recargar={carga.recargar} />}
      </EstadoDeCarga>
    </AppShell>
  )
}

// El aviso sale junto a lo que se tocó: bajo «Agregar» o en la fila de la categoría. Arriba de la
// página no se veía desde la lista en el celular, y movía la casilla al agregar varias (M1 y M2 de la
// maqueta del 22/12/2026, sesión 29).
interface AvisoDeCategorias {
  lugar: 'agregar' | number
  texto: string
  error?: boolean
}

interface CategoriasProps {
  cargadas: Categoria[]
  recargar: () => void
}

function Categorias({ cargadas, recargar }: CategoriasProps) {
  const { conSesion } = useAcceso()
  // La lista cambia aquí con cada respuesta de core-service, sin volver a
  // pedirla; si core-service la vuelve a enviar (después de un error), se reemplaza.
  const [base, setBase] = useState(cargadas)
  const [categorias, setCategorias] = useState(() => ordenarCategorias(cargadas))
  if (cargadas !== base) {
    setBase(cargadas)
    setCategorias(ordenarCategorias(cargadas))
  }
  const [editando, setEditando] = useState<number | null>(null)
  const [aDesactivar, setADesactivar] = useState<Categoria | null>(null)
  const [aviso, setAviso] = useState<AvisoDeCategorias | null>(null)
  const avisoPendiente = useRef<AvisoDeCategorias | null>(null)
  const botones = useRef(new Map<number, HTMLButtonElement | null>())
  // Al terminar de renombrar, el foco vuelve a «Renombrar» de esa fila. Se mueve
  // en un efecto, cuando la fila ya se volvió a pintar con su botón.
  const [focoEnFila, setFocoEnFila] = useState<{ id: number } | null>(null)
  const ids = { agregar: useId(), lista: useId() }

  useEffect(() => {
    if (focoEnFila) botones.current.get(focoEnFila.id)?.focus()
  }, [focoEnFila])

  // El texto llega un momento después del cambio, para que el lector de pantalla
  // no lo pierda mientras anuncia el foco. El aviso anterior se cambia de una vez
  // por el nuevo: si se quitara antes, la página subiría y volvería a bajar.
  function anunciar(nuevo: AvisoDeCategorias) {
    setTimeout(() => setAviso(nuevo), 100)
  }

  function quitarAviso() {
    setAviso(null)
  }

  function reemplazar(categoria: Categoria) {
    setCategorias((anteriores) => ordenarCategorias([...anteriores.filter((c) => c.id !== categoria.id), categoria]))
  }

  function alAgregar(categoria: Categoria) {
    reemplazar(categoria)
    anunciar({ lugar: 'agregar', texto: `Agregaste ${nombreDeLaCategoria(categoria)}.` })
  }

  function alRenombrar(categoria: Categoria) {
    reemplazar(categoria)
    setEditando(null)
    anunciar({
      lugar: categoria.id,
      texto: `Ahora se llama «${categoria.nombre}». Los gastos que ya la usan muestran el nombre nuevo.`,
    })
    setFocoEnFila({ id: categoria.id })
  }

  function empezarRenombre(id: number) {
    quitarAviso()
    setEditando(id)
  }

  function cancelarRenombre(id: number) {
    setEditando(null)
    setFocoEnFila({ id })
  }

  async function activar(categoria: Categoria) {
    try {
      reemplazar(await conSesion((token) => activarCategoria(categoria.id, token)))
      anunciar({ lugar: categoria.id, texto: `Activaste ${nombreDeLaCategoria(categoria)}. Ya aparece al registrar gastos.` })
    } catch (e) {
      setAviso({ lugar: categoria.id, texto: comoApiError(e).message, error: true })
      recargar()
    }
  }

  function alDesactivar(categoria: Categoria) {
    reemplazar({ ...categoria, activo: false })
    setADesactivar(null)
    // Mientras el diálogo está abierto, el resto de la página está oculto para
    // el lector de pantalla: el aviso espera a que termine de cerrarse.
    avisoPendiente.current = {
      lugar: categoria.id,
      texto: `Desactivaste ${nombreDeLaCategoria(categoria)}. Ya no aparece al registrar gastos.`,
    }
  }

  function alCerrarDialogo(huboError: boolean) {
    setADesactivar(null)
    if (huboError) recargar()
  }

  function alTerminarDeCerrar() {
    if (avisoPendiente.current) anunciar(avisoPendiente.current)
    avisoPendiente.current = null
  }

  // Primero las activas y al final las desactivadas, cada grupo por nombre (el orden es estable).
  const ordenadas = [...categorias].sort((a, b) => Number(b.activo) - Number(a.activo))
  const primeraDesactivada = ordenadas.find((categoria) => !categoria.activo)?.id

  return (
    <Stack spacing={3}>
      {/* Desde unos 900 px, agregar a la izquierda y la lista a la derecha, como en los gastos. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 380px) minmax(0, 1fr)' },
          gap: 3,
          alignItems: 'start',
        }}
      >
        <Card component="section" aria-labelledby={ids.agregar} sx={{ p: { xs: 2, sm: 2.5 } }}>
          <Typography component="h2" variant="h3" id={ids.agregar} sx={{ mb: 2 }}>
            Agregar categoría
          </Typography>
          <AgregarCategoria idTitulo={ids.agregar} onAgregada={alAgregar} onFallo={quitarAviso} />
          <AvisoEnSuLugar aviso={aviso?.lugar === 'agregar' ? aviso : null} />
        </Card>

        <Card component="section" aria-labelledby={ids.lista} sx={{ p: { xs: 2, sm: 2.5 } }}>
          <Typography component="h2" variant="h3" id={ids.lista} sx={{ mb: 1 }}>
            Tus categorías
          </Typography>
          {/* Las desactivadas van al final, bajo su título, en la misma lista: así, al desactivar una,
              su fila se mueve sin volver a crearse y el foco regresa a su botón, que ya dice «Activar»
              (revisión visual de la sesión 27). */}
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
            {ordenadas.map((categoria) => (
              <Box
                component="li"
                key={categoria.id}
                sx={{
                  py: 2,
                  borderTop: 1,
                  borderColor: 'divider',
                  '&:first-of-type': { borderTop: 0 },
                  ...(categoria.id === primeraDesactivada && { borderTop: 0, pt: 3 }),
                }}
              >
                {categoria.id === primeraDesactivada && (
                  <Typography
                    component="h3"
                    variant="overline"
                    sx={{ display: 'block', color: 'text.secondary', pb: 1, mb: 2, borderBottom: 1, borderColor: 'divider' }}
                  >
                    Desactivadas
                  </Typography>
                )}
                {editando === categoria.id ? (
                  <Renombrar
                    categoria={categoria}
                    onRenombrada={alRenombrar}
                    onCancelar={() => cancelarRenombre(categoria.id)}
                  />
                ) : (
                  <FilaCategoria
                    categoria={categoria}
                    refRenombrar={(boton) => botones.current.set(categoria.id, boton)}
                    onRenombrar={() => empezarRenombre(categoria.id)}
                    onDesactivar={() => setADesactivar(categoria)}
                    onActivar={() => void activar(categoria)}
                  />
                )}
                <AvisoEnSuLugar aviso={aviso?.lugar === categoria.id ? aviso : null} />
              </Box>
            ))}
          </Box>
        </Card>
      </Box>

      <DialogoDesactivarCategoria
        categoria={aDesactivar}
        onCerrar={alCerrarDialogo}
        onHecho={alDesactivar}
        onCerrado={alTerminarDeCerrar}
      />
    </Stack>
  )
}

// La región de estado está desde el principio en cada lugar, para que el lector de pantalla anuncie el
// texto cuando llega. Un error lleva su propio role="alert".
function AvisoEnSuLugar({ aviso }: { aviso: AvisoDeCategorias | null }) {
  const caja = useRef<HTMLDivElement>(null)

  // Al desactivar, la fila baja a su grupo y el aviso puede quedar a medias: se muestra completo.
  // Si ya se ve, no se mueve nada.
  useEffect(() => {
    if (!aviso) return
    const suave = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    caja.current?.scrollIntoView({ block: 'nearest', behavior: suave ? 'smooth' : 'auto' })
  }, [aviso])

  return (
    <Box ref={caja} sx={{ scrollMarginBlock: 16 }}>
      <Box role="status">{aviso && !aviso.error && <AvisoSellado sx={{ mt: 2 }}>{aviso.texto}</AvisoSellado>}</Box>
      {aviso?.error && <Alert severity="error" sx={{ mt: 2 }}>{aviso.texto}</Alert>}
    </Box>
  )
}

interface FilaCategoriaProps {
  categoria: Categoria
  refRenombrar: (boton: HTMLButtonElement | null) => void
  onRenombrar: () => void
  onDesactivar: () => void
  onActivar: () => void
}

// El nombre y sus botones, sin borde para no repetir un recuadro en cada fila. Desde 600 px van en la
// misma línea; una desactivada lleva el nombre en gris, bajo el título «Desactivadas».
function FilaCategoria({ categoria, refRenombrar, onRenombrar, onDesactivar, onActivar }: FilaCategoriaProps) {
  const nombre = nombreDeLaCategoria(categoria)
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      useFlexGap
      sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between', columnGap: 2, rowGap: 0.5 }}
    >
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: '1.125rem',
          overflowWrap: 'anywhere',
          minWidth: 0,
          color: categoria.activo ? 'text.primary' : 'text.secondary',
        }}
      >
        {categoria.nombre}
      </Typography>
      {/* Cada botón nombra su categoría para el lector de pantalla; el nombre empieza con el texto visible.
          El margen negativo alinea el ícono con el nombre en el celular y el borde derecho desde 600 px. */}
      <Stack direction="row" useFlexGap sx={{ gap: 0.5, flexWrap: 'wrap', flexShrink: 0, ml: { xs: -1.5, sm: 0 }, mr: { sm: -1.5 } }}>
        <Button
          ref={refRenombrar}
          size="small"
          variant="text"
          startIcon={<EditOutlined />}
          aria-label={`Renombrar ${nombre}`}
          onClick={onRenombrar}
        >
          Renombrar
        </Button>
        {/* Un solo botón que cambia: al cerrar el diálogo, el foco vuelve a él y ya dice «Activar». */}
        <Button
          size="small"
          variant="text"
          startIcon={categoria.activo ? <BlockOutlined /> : <CheckCircleOutlined />}
          aria-label={`${categoria.activo ? 'Desactivar' : 'Activar'} ${nombre}`}
          onClick={categoria.activo ? onDesactivar : onActivar}
        >
          {categoria.activo ? 'Desactivar' : 'Activar'}
        </Button>
      </Stack>
    </Stack>
  )
}

interface RenombrarProps {
  categoria: Categoria
  onRenombrada: (categoria: Categoria) => void
  onCancelar: () => void
}

// Pantalla 24: el nombre se cambia en la misma fila. Esc cancela.
function Renombrar({ categoria, onRenombrada, onCancelar }: RenombrarProps) {
  const { conSesion } = useAcceso()
  const [nombre, setNombre] = useState(categoria.nombre)
  const [error, setError] = useState<string | undefined>()
  const [enviando, setEnviando] = useState(false)
  const campo = useRef<HTMLInputElement>(null)

  useEffect(() => {
    campo.current?.select()
  }, [])

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    if (enviando) return
    const mensaje = validarNombreCategoria(nombre)
    if (mensaje) {
      setError(mensaje)
      campo.current?.focus()
      return
    }
    // Sin cambios no hay nada que guardar.
    if (nombre.trim() === categoria.nombre) {
      onCancelar()
      return
    }
    setEnviando(true)
    try {
      const renombrada = await conSesion((token) => renombrarCategoria(categoria.id, nombre.trim(), token))
      onRenombrada(renombrada)
    } catch (e) {
      setEnviando(false)
      setError(mensajeDelNombre(e))
      campo.current?.focus()
    }
  }

  function alTeclear(evento: KeyboardEvent<HTMLInputElement>) {
    if (evento.key === 'Escape') {
      evento.preventDefault()
      onCancelar()
    }
  }

  return (
    <Stack component="form" spacing={1.5} onSubmit={guardar} noValidate aria-label={`Renombrar ${nombreDeLaCategoria(categoria)}`}>
      <TextField
        name="nombre"
        label={`Nombre nuevo de «${categoria.nombre}»`}
        value={nombre}
        onChange={(e) => {
          setNombre(e.target.value)
          setError(undefined)
        }}
        onKeyDown={alTeclear}
        inputRef={campo}
        autoFocus
        fullWidth
        error={Boolean(error)}
        helperText={error ?? `Hasta ${LARGO_NOMBRE_CATEGORIA} caracteres.`}
        slotProps={{ htmlInput: { maxLength: LARGO_NOMBRE_CATEGORIA, autoComplete: 'off' } }}
      />
      <Stack direction="row" useFlexGap sx={{ gap: 1, flexWrap: 'wrap' }}>
        <Button type="submit" size="small" variant="outlined" disabled={enviando}>
          {enviando ? 'Guardando…' : 'Guardar nombre'}
        </Button>
        <Button size="small" onClick={onCancelar} disabled={enviando}>
          Cancelar
        </Button>
      </Stack>
    </Stack>
  )
}

interface AgregarCategoriaProps {
  idTitulo: string
  onAgregada: (categoria: Categoria) => void
  // Si falla, no quedan juntos el error y el aviso verde de la anterior.
  onFallo: () => void
}

// Pantalla 20. Después de agregar, el campo queda vacío y con el foco, para agregar otra.
function AgregarCategoria({ idTitulo, onAgregada, onFallo }: AgregarCategoriaProps) {
  const { conSesion } = useAcceso()
  const [nombre, setNombre] = useState('')
  const [error, setError] = useState<string | undefined>()
  const [enviando, setEnviando] = useState(false)
  const campo = useRef<HTMLInputElement>(null)

  async function agregar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    if (enviando) return
    const mensaje = validarNombreCategoria(nombre)
    if (mensaje) {
      setError(mensaje)
      onFallo()
      campo.current?.focus()
      return
    }
    setEnviando(true)
    try {
      const creada = await conSesion((token) => crearCategoria(nombre.trim(), token))
      setNombre('')
      onAgregada(creada)
    } catch (e) {
      setError(mensajeDelNombre(e))
      onFallo()
    } finally {
      setEnviando(false)
      campo.current?.focus()
    }
  }

  return (
    <Stack component="form" spacing={2} onSubmit={agregar} noValidate aria-labelledby={idTitulo}>
      <TextField
        name="nombre"
        label="Nombre"
        value={nombre}
        onChange={(e) => {
          setNombre(e.target.value)
          setError(undefined)
        }}
        inputRef={campo}
        required
        fullWidth
        error={Boolean(error)}
        helperText={error ?? `Hasta ${LARGO_NOMBRE_CATEGORIA} caracteres. Por ejemplo, «Seguros».`}
        slotProps={{ htmlInput: { maxLength: LARGO_NOMBRE_CATEGORIA, autoComplete: 'off' } }}
      />
      <Box>
        <Button type="submit" variant="contained" disabled={enviando}>
          {enviando ? 'Agregando…' : 'Agregar'}
        </Button>
      </Box>
    </Stack>
  )
}
