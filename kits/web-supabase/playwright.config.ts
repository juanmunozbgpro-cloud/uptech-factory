import { defineConfig, devices } from "@playwright/test";

// Las pruebas e2e corren contra la preview de producción (imagen Docker), no contra `next dev`.
export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  retries: process.env.CI ? 1 : 0,
  // "github" anota los fallos en el PR; el resumen final deja el motivo en las últimas líneas.
  reporter: [[process.env.CI ? "github" : "list"], ["./e2e/summary-reporter.ts"]],
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3100",
    // En CI la salida debe ser corta: el error, no las rutas de los adjuntos.
    trace: process.env.CI ? "off" : "retain-on-failure",
    screenshot: process.env.CI ? "off" : "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] }, testIgnore: /(screens|audit)\.spec/ },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testIgnore: /(screens|audit)\.spec/ },
    { name: "screens", use: { ...devices["Desktop Chrome"] }, testMatch: /(screens|audit)\.spec/ },
  ],
  // Si E2E_BASE_URL apunta a otra app (p. ej. `npm run dev`), no se levanta la preview.
  webServer: process.env.E2E_BASE_URL ? undefined : {
    command: "node scripts/preview.mjs",
    url: "http://localhost:3100/api/health",
    reuseExistingServer: true,
    timeout: 900_000,
    stdout: "pipe",
  },
});
