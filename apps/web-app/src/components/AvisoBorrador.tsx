import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'

// Si la sesión venció al guardar, al volver a ingresar el formulario trae lo que se había escrito
// (hallazgo M-04 de la revisión de código); lo mismo al volver después de salir sin guardar (R8 de la
// sesión 29). Este aviso dice por qué está lleno y qué falta hacer (UX2 de la auditoría de UX/UI de la
// sesión 28). Se quita al intentar guardar.
export function AvisoBorrador({ boton, motivo }: { boton: string; motivo: 'sesion' | 'salida' }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!visible) return
    const quitar = () => setVisible(false)
    document.addEventListener('submit', quitar, true)
    return () => document.removeEventListener('submit', quitar, true)
  }, [visible])

  if (!visible) return null
  return (
    <Alert severity="info">
      Lo que escribiste antes de {motivo === 'sesion' ? 'que se cerrara la sesión' : 'salir'} sigue aquí. Revísalo y pulsa «{boton}».
    </Alert>
  )
}
