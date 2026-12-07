import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // core-service solo acepta peticiones del navegador desde este origen exacto (CORS); por eso el puerto no cambia.
  server: { port: 5173, strictPort: true },
  // Las pruebas unitarias van junto a su archivo; las de e2e/ son del recorrido de Playwright.
  test: { include: ['src/**/*.spec.ts'] },
})
