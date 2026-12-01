import { defineConfig, devices } from '@playwright/test'

// Recorrido E2E del navegador (sesión 19, semana 10 de la cartilla). Enciende
// un Hasura falso con datos ficticios, core-service compilado y la web
// compilada, sin Neon ni los .env. Los puertos son los de siempre porque
// core-service solo acepta el origen http://localhost:5173; si uno está ocupado,
// por ejemplo por los servidores de desarrollo, la prueba se detiene en lugar
// de usarlos.
export const PUERTO_HASURA = 8099
export const SECRETO_HASURA = 'secreto-solo-para-el-recorrido-e2e'

export default defineConfig({
  testDir: './e2e',
  globalSetup: './e2e/hasura-falso.ts',
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:5173',
    // Sin capturas guardadas: solo si algo falla, en test-results/, fuera de Git.
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      // Desde e2e/, que no tiene .env: core-service no lee el de su carpeta.
      command: 'npm run build --prefix ../../core-service && node ../../core-service/dist/main.js',
      cwd: './e2e',
      url: 'http://localhost:3000/api/health',
      reuseExistingServer: false,
      timeout: 120_000,
      env: {
        HASURA_GRAPHQL_URL: `http://localhost:${PUERTO_HASURA}/v1/graphql`,
        HASURA_ADMIN_SECRET: SECRETO_HASURA,
        JWT_SECRET: 'clave-solo-para-el-recorrido-e2e-de-la-web-app',
      },
    },
    {
      command: 'npm run build && npx vite preview --port 5173 --strictPort',
      url: 'http://localhost:5173',
      reuseExistingServer: false,
      timeout: 120_000,
      env: { VITE_API_URL: 'http://localhost:3000/api' },
    },
  ],
})
