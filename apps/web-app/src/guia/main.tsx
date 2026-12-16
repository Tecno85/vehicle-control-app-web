import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router'
import { AppTheme } from '../theme/AppTheme.tsx'
import { GuiaVisual } from './GuiaVisual.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppTheme>
      {/* AppShell y los enlaces de las piezas leen la dirección: la guía va dentro de un router. */}
      <MemoryRouter>
        <GuiaVisual />
      </MemoryRouter>
    </AppTheme>
  </StrictMode>,
)
