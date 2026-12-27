import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.ts',
  workers: 1,
  timeout: 90000,
  use: {
    baseURL: 'http://127.0.0.1:5187',
    viewport: { width: 390, height: 844 },
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5187 --strictPort',
    port: 5187,
    env: { VITE_USE_EMULATORS: 'true', VITE_N8N_WEBHOOK_URL: '/prueba-n8n' },
    reuseExistingServer: false,
  },
})
