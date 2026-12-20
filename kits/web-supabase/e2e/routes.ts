// Pantallas que audita e2e/screens.spec.ts. Añade aquí cada pantalla nueva de la spec.
// auth: necesita sesión. prepare: deja la pantalla en un estado concreto antes de auditarla.
import type { Page } from "@playwright/test";

export type Screen = { name: string; path: string; auth?: boolean; prepare?: (page: Page) => Promise<void> };

const LONG = "Organización Internacional de Servicios Profesionales Integrales Hernández-Villaseñor y Asociados de América Latina";

export const screens: Screen[] = [
  { name: "portada", path: "/" },
  { name: "login", path: "/login" },
  { name: "app-vacia", path: "/app", auth: true },
  {
    name: "app-datos-dificiles",
    path: "/app",
    auth: true,
    prepare: async (page) => {
      await page.getByPlaceholder("Nueva organización").fill(LONG);
      await page.getByRole("button", { name: "Crear" }).click();
      await page.getByPlaceholder("Nuevo proyecto").fill("correo.larguisimo.sin.espacios@subdominio.ejemplo-muy-largo.com");
      await page.getByRole("button", { name: "Añadir" }).click();
      await page.getByText("subdominio").waitFor();
    },
  },
];
