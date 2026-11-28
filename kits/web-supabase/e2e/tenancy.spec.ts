import { expect, test } from "@playwright/test";
import { latestLinkFor } from "./mailpit";

// Flujo completo con base de datos real: login por enlace mágico, crear organización y proyecto.
test("una persona entra, crea su organización y un proyecto", async ({ page }, info) => {
  const email = `e2e-${info.project.name}-${Date.now()}@test.local`;

  await page.goto("/login?next=/app");
  await page.getByLabel("Email").fill(email);
  await page.getByRole("button", { name: "Recibir enlace de acceso" }).click();
  await expect(page.getByText("Revisa tu correo.")).toBeVisible();

  await page.goto(await latestLinkFor(email));
  await expect(page).toHaveURL(/\/app$/);
  await expect(page.getByText("Aún no tienes organizaciones")).toBeVisible();

  await page.getByPlaceholder("Nueva organización").fill("Clínica Demo");
  await page.getByRole("button", { name: "Crear" }).click();
  await expect(page.getByRole("heading", { name: "Clínica Demo" })).toBeVisible();

  await page.getByPlaceholder("Nuevo proyecto").fill("Red planta baja");
  await page.getByRole("button", { name: "Añadir" }).click();
  await expect(page.getByText("Red planta baja")).toBeVisible();

  await page.screenshot({ path: info.outputPath("app.png"), fullPage: true });
});
