import type { Page } from "@playwright/test";

// Auditoría visual medible de una pantalla. Devuelve problemas en una línea cada uno.
// Mide: desborde horizontal (también bajando, con animaciones), pantalla en blanco,
// contraste WCAG AA de cada texto visible y elementos fijos/pegajosos que tapan texto o controles.
export async function auditPage(page: Page): Promise<string[]> {
  const issues: string[] = [];
  const steps = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight / window.innerHeight));
  for (let i = 0; i < Math.min(steps, 15); i++) {
    await page.evaluate((y) => window.scrollTo(0, y * window.innerHeight), i);
    await page.waitForTimeout(200);
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (wide > 1) {
      issues.push(`desborda ${wide}px a lo ancho (al bajar, tramo ${i + 1})`);
      break;
    }
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  issues.push(...(await page.evaluate(measureInPage)));
  return issues;
}

function measureInPage(): string[] {
  const out: string[] = [];
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  const rgba = (c: string) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = c;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return { r, g, b, a: a / 255 };
  };
  const lum = ({ r, g, b }: { r: number; g: number; b: number }) => {
    const f = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const label = (el: Element) => {
    const t = (el.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 40);
    return `<${el.tagName.toLowerCase()}> "${t}"`;
  };
  const visible = (el: Element) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && Number(s.opacity) > 0.05 && !el.closest("[aria-hidden=true]");
  };

  if ((document.body.innerText ?? "").trim().length === 0) out.push("la pantalla está en blanco");

  // Contraste: elementos con texto propio.
  const seen = new Set<string>();
  for (const el of Array.from(document.body.querySelectorAll("*"))) {
    const own = Array.from(el.childNodes).some((n) => n.nodeType === 3 && (n.textContent ?? "").trim());
    if (!own || !visible(el) || el.closest("svg, [data-contrast-ok]")) continue;
    let bg = null as null | ReturnType<typeof rgba>;
    for (let a: Element | null = el; a; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.backgroundImage !== "none") { bg = null; break; } // imagen o degradado: no medible aquí
      const c = rgba(s.backgroundColor);
      if (c.a > 0.95) { bg = c; break; }
      if (a === document.documentElement) bg = rgba(getComputedStyle(document.body).backgroundColor);
    }
    if (!bg) continue;
    const s = getComputedStyle(el);
    const fg = rgba(s.color);
    const [l1, l2] = [lum(fg), lum(bg)].sort((x, y) => y - x);
    const ratio = (l1 + 0.05) / (l2 + 0.05);
    const size = parseFloat(s.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700);
    const min = large ? 3 : 4.5;
    const key = `${s.color}|${bg.r},${bg.g},${bg.b}`;
    if (ratio < min && !seen.has(key)) {
      seen.add(key);
      out.push(`contraste ${ratio.toFixed(2)} (< ${min}) en ${label(el)}`);
    }
  }

  // Lo fijo o pegajoso no tapa texto ni controles.
  const floating = Array.from(document.body.querySelectorAll("*")).filter((el) => {
    const p = getComputedStyle(el).position;
    return (p === "fixed" || p === "sticky") && visible(el);
  });
  if (floating.length) {
    const targets = document.body.querySelectorAll("a, button, input, select, textarea, label, h1, h2, h3, p, li, td");
    for (const t of Array.from(targets)) {
      if (!visible(t) || floating.some((f) => f.contains(t))) continue;
      const r = t.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const pts = [[r.left + 2, r.top + 2], [r.right - 2, r.top + 2], [r.left + 2, r.bottom - 2], [r.right - 2, r.bottom - 2]];
      const hidden = pts.some(([x, y]) => {
        const top = document.elementFromPoint(x, y);
        return top && !t.contains(top) && !top.contains(t) && floating.some((f) => f.contains(top));
      });
      if (hidden) out.push(`un elemento fijo tapa ${label(t)}`);
    }
  }
  return out.slice(0, 15);
}
