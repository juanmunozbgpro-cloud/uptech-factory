import { expect, test } from "@playwright/test";
import { auditPage } from "./audit";

// La auditoría también se prueba: cada defecto plantado tiene que aparecer, y una página limpia no da nada.
const page = (body: string) => `<!doctype html><html><body style="margin:0;background:#fff;color:#111;font:16px sans-serif">${body}</body></html>`;

const cases = [
  { name: "limpia", html: page("<main><h1>Hola</h1><p>Texto legible.</p></main>"), expect: null },
  { name: "desborde", html: page('<p>ok</p><div style="width:900px">ancho</div>'), expect: "desborda" },
  { name: "contraste", html: page('<p style="color:#ddd">gris muy claro</p>'), expect: "contraste" },
  { name: "en blanco", html: page(""), expect: "en blanco" },
  {
    name: "fijo que tapa",
    html: page('<p style="margin-top:40px">Texto importante</p><div style="position:fixed;top:30px;left:0;width:100%;height:60px;background:#fff">Barra</div>'),
    expect: "tapa",
  },
];

for (const c of cases) {
  test(`auditoría: ${c.name}`, async ({ page: p }) => {
    await p.setViewportSize({ width: 375, height: 812 });
    await p.setContent(c.html);
    const issues = await auditPage(p);
    if (c.expect === null) expect(issues).toEqual([]);
    else expect(issues.join("\n")).toContain(c.expect);
  });
}
