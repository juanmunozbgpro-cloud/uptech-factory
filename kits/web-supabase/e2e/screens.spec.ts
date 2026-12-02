import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { auditPage } from "./audit";
import { signIn } from "./auth";
import { screens } from "./routes";

// Auditoría visual de cada pantalla en móvil pequeño, móvil, escritorio y modo oscuro.
// Las capturas quedan en test-results/screens/ para /design-pass.
const viewports = [
  { name: "320", width: 320, height: 640, scheme: "light" },
  { name: "375", width: 375, height: 812, scheme: "light" },
  { name: "1440", width: 1440, height: 900, scheme: "light" },
  { name: "375-oscuro", width: 375, height: 812, scheme: "dark" },
] as const;

test("ninguna pantalla se desborda, tapa contenido, pierde contraste ni da errores", async ({ page }) => {
  test.setTimeout(240_000);
  const problems: string[] = [];
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

  let signedIn = false;
  for (const s of screens) {
    if (s.auth && !signedIn) {
      await signIn(page, `screens-${Date.now()}@test.local`);
      signedIn = true;
    }
    await page.goto(s.path);
    if (s.prepare) await s.prepare(page);
    for (const v of viewports) {
      await page.setViewportSize({ width: v.width, height: v.height });
      await page.emulateMedia({ colorScheme: v.scheme });
      await page.waitForTimeout(300);
      errors.length = 0;
      for (const p of await auditPage(page)) problems.push(`${s.name} @${v.name}: ${p}`);
      for (const e of errors) problems.push(`${s.name} @${v.name}: error de consola: ${e.slice(0, 120)}`);
      await page.screenshot({ path: join(test.info().project.outputDir, "screens", `${s.name}-${v.name}.png`), fullPage: true });
    }
  }
  expect(problems.length, `Problemas visuales:\n${problems.join("\n")}`).toBe(0);
});
