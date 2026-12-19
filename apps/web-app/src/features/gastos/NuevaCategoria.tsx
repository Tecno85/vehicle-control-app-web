import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import Add from '@mui/icons-material/Add'
import Tune from '@mui/icons-material/Tune'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import { Link, useLocation } from 'react-router'
import { crearCategoria } from '../../api/gastos.api.ts'
import type { Categoria } from '../../types/gasto.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import {
  LARGO_NOMBRE_CATEGORIA,
  mensajeDelNombre,
  validarNombreCategoria,
  type EstadoCategorias,
} from './categoria-formulario.ts'

interface NuevaCategoriaProps {
  // El formulario elige la categoría creada y lleva el foco a la lista.
  onCreada: (categoria: Categoria) => void
  // Si la sesión venció, el formulario conserva lo que ya se escribió del gasto.
  onFallo: (error: unknown) => void
  // Antes de ir a «Administrar», para que el gasto esté igual al volver.
  onAdministrar: () => void
}

// «+ Nueva categoría» dentro del formulario del gasto, como pidió Katerin en la
// prueba del prototipo: crear una categoría («Seguros») sin salir del gasto.
// Está dentro del <form> del gasto, que no puede tener otro <form>: el campo no
// envía nada por sí solo, y Enter agrega la categoría en lugar de guardar el gasto.
export function NuevaCategoria({ onCreada, onFallo, onAdministrar }: NuevaCategoriaProps) {
  const { conSesion } = useAcceso()
  const { pathname, search } = useLocation()
  const [abierta, setAbierta] = useState(false)
  const [nombre, setNombre] = useState('')
  const [error, setError] = useState<string | undefined>()
  const [enviando, setEnviando] = useState(false)
  const botonAbrir = useRef<HTMLButtonElement>(null)
  const campo = useRef<HTMLInputElement>(null)
  const volverAlBoton = useRef(false)
  const idPanel = useId()

  // Al abrir, el foco pasa al campo; al cancelar, vuelve al botón que lo abrió.
  useEffect(() => {
    if (abierta) campo.current?.focus()
    else if (volverAlBoton.current) {
      volverAlBoton.current = false
      botonAbrir.current?.focus()
    }
  }, [abierta])

  function cerrar(devolverFoco: boolean) {
    volverAlBoton.current = devolverFoco
    setAbierta(false)
    setNombre('')
    setError(undefined)
  }

  async function agregar() {
    if (enviando) return
    const mensaje = validarNombreCategoria(nombre)
    if (mensaje) {
      setError(mensaje)
      campo.current?.focus()
      return
    }
    setEnviando(true)
    try {
      const creada = await conSesion((token) => crearCategoria(nombre.trim(), token))
      setEnviando(false)
      cerrar(false)
      onCreada(creada)
    } catch (e) {
      setEnviando(false)
      onFallo(e)
      setError(mensajeDelNombre(e))
      campo.current?.focus()
    }
  }

  function alTeclear(evento: KeyboardEvent<HTMLInputElement>) {
    // Con el teclado de Android (Gboard), Enter puede llegar mientras aún compone la palabra: se espera a
    // que termine, para no agregar el nombre a medias (revisión de las skills de la sesión 27).
    if (evento.key === 'Enter' && !evento.nativeEvent.isComposing) {
      evento.preventDefault()
      void agregar()
    } else if (evento.key === 'Escape') {
      evento.preventDefault()
      cerrar(true)
    }
  }

  return (
    // Pegado a la casilla de categoría y, desde 360 px, en una sola línea: los dos botones apilados
    // cortaban el formulario entre «Categoría» y «Descripción» (revisión visual de la sesión 27).
    // «&&» gana al espacio que el formulario deja entre sus campos.
    <Box sx={{ '&&': { mt: 0.5 } }}>
      <Stack
        direction="row"
        useFlexGap
        sx={{ gap: 0.5, flexWrap: 'wrap', ml: -1.5, '& .MuiButton-root': { fontSize: '0.875rem', whiteSpace: 'nowrap' } }}
      >
        <Button
          ref={botonAbrir}
          size="small"
          startIcon={<Add />}
          aria-expanded={abierta}
          aria-controls={idPanel}
          onClick={() => (abierta ? cerrar(true) : setAbierta(true))}
        >
          Nueva categoría
        </Button>
        {/* Para renombrar o desactivar; «Volver» en esa página regresa aquí. */}
        <Button
          component={Link}
          to="/gastos/categorias"
          state={{ volverA: pathname + search } satisfies EstadoCategorias}
          onClick={onAdministrar}
          size="small"
          startIcon={<Tune />}
          aria-label="Administrar categorías"
        >
          Administrar
        </Button>
      </Stack>
      {/* La línea de la izquierda muestra que el campo es de «Nueva categoría», no del gasto. */}
      <Box id={idPanel} hidden={!abierta} sx={{ mt: 1, pl: 2, borderLeft: 2, borderColor: 'divider' }}>
        {abierta && (
          <Stack spacing={1.5}>
            <TextField
              name="nombre-categoria"
              label="Nombre de la categoría nueva"
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value)
                setError(undefined)
              }}
              onKeyDown={alTeclear}
              inputRef={campo}
              fullWidth
              error={Boolean(error)}
              helperText={error ?? `Hasta ${LARGO_NOMBRE_CATEGORIA} caracteres.`}
              slotProps={{ htmlInput: { maxLength: LARGO_NOMBRE_CATEGORIA, autoComplete: 'off', enterKeyHint: 'done' } }}
            />
            <Stack direction="row" useFlexGap sx={{ gap: 1, flexWrap: 'wrap' }}>
              <Button variant="outlined" onClick={() => void agregar()} disabled={enviando}>
                {enviando ? 'Agregando…' : 'Agregar categoría'}
              </Button>
              <Button onClick={() => cerrar(true)} disabled={enviando}>
                Cancelar
              </Button>
            </Stack>
          </Stack>
        )}
      </Box>
    </Box>
  )
}
