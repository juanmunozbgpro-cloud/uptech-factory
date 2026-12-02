import { expect, type Page } from "@playwright/test";
import { latestLinkFor } from "./mailpit";

// Entra con un usuario nuevo mediante el enlace mágico (Mailpit) y termina en /app.
export async function signIn(page: Page, email: string) {
  await page.goto("/login?next=/app");
  await page.getByLabel("Email").fill(email);
  await page.getByRole("button", { name: "Recibir enlace de acceso" }).click();
  await expect(page.getByText("Revisa tu correo.")).toBeVisible();
  await page.goto(await latestLinkFor(email));
  await expect(page).toHaveURL(/\/app$/);
}
