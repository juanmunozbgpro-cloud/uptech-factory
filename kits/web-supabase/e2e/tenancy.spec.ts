import { expect, test } from "@playwright/test";
import { signIn } from "./auth";

// Flujo completo con base de datos real: login por enlace mágico, crear organización y proyecto.
test("una persona entra, crea su organización y un proyecto", async ({ page }, info) => {
  const email = `e2e-${info.project.name}-${Date.now()}@test.local`;

  await signIn(page, email);
  await expect(page.getByText("Aún no tienes organizaciones")).toBeVisible();

  await page.getByPlaceholder("Nueva organización").fill("Organización de prueba");
  await page.getByRole("button", { name: "Crear" }).click();
  await expect(page.getByRole("heading", { name: "Organización de prueba" })).toBeVisible();

  await page.getByPlaceholder("Nuevo proyecto").fill("Proyecto de prueba");
  await page.getByRole("button", { name: "Añadir" }).click();
  await expect(page.getByText("Proyecto de prueba")).toBeVisible();

  await page.screenshot({ path: info.outputPath("app.png"), fullPage: true });
});
