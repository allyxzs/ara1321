
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { buildRoute, chartSvg, demo, CATALOG } from "../src/core.ts";
import { PAGINA_HTML } from "../src/pagina.ts";
import { criarServidor } from "../src/servidor.ts";

test("catalog has 12 milestones in chronological order", () => {
  assert.equal(CATALOG.length, 12);
  assert.ok(CATALOG.every((m, i) => i === 0 || m.year > CATALOG[i - 1].year));
});
test("demo route is deterministic and chronological", () => {
  assert.deepEqual(demo(), demo());
  const years = demo().stops.map((s) => s.year);
  assert.deepEqual(years, [...years].sort((x, y) => x - y));
  assert.equal(demo().stats.stops, 5);
});
test("theme matches raise the score", () => {
  const r = buildRoute({ themes: ["color"], fromYear: 1900, toYear: 1940, stops: 2 });
  assert.ok(r.stops.every((s) => s.matchedThemes.includes("color")));
  assert.equal(r.stats.topScore, 75);
});
test("year range filters the catalog", () => {
  const r = buildRoute({ fromYear: 1880, toYear: 1900, stops: 5 });
  assert.deepEqual(r.stops.map((s) => s.year), [1888]);
});
test("invalid inputs are rejected", () => {
  assert.throws(() => buildRoute({ fromYear: 1960, toYear: 1839 }));
  assert.throws(() => buildRoute({ stops: 0 }));
  assert.throws(() => buildRoute({ fromYear: 1700, toYear: 1750 }));
});
test("chart svg is deterministic and mentions stops", () => {
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().includes("Daguerreotype"));
});
test("i18n dictionaries share the exact same key set, all non-empty", () => {
  const m = PAGINA_HTML.match(/<script id="i18n-data" type="application\/json">(.*?)<\/script>/s);
  assert.ok(m); const data = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(data).sort(), ["en", "es", "pt"]);
  const en = Object.keys(data.en).sort();
  assert.deepEqual(Object.keys(data.pt).sort(), en);
  assert.deepEqual(Object.keys(data.es).sort(), en);
  for (const lang of ["en", "pt", "es"]) for (const v of Object.values(data[lang])) assert.ok(String(v).trim().length > 0);
});
test("page has selector, EN default, localStorage, no external resources", () => {
  for (const l of ["en", "pt", "es"]) assert.ok(PAGINA_HTML.includes(`data-lang="${l}"`));
  assert.ok(PAGINA_HTML.includes('localStorage.getItem("ara1321-lang") || "en"'));
  assert.ok(PAGINA_HTML.includes('localStorage.setItem("ara1321-lang"'));
  assert.ok(PAGINA_HTML.includes('<html lang="en">'));
  assert.ok(!/https?:\/\/(?!127\.0\.0\.1)/.test(PAGINA_HTML));
});
test("the 3 READMEs exist and link to each other at the top", () => {
  const files = ["README.md", "README.pt-BR.md", "README.es.md"];
  for (const f of files) {
    assert.ok(existsSync(new URL("../" + f, import.meta.url)), f);
    const head = readFileSync(new URL("../" + f, import.meta.url), "utf-8").slice(0, 600);
    for (const other of files) if (other !== f) assert.ok(head.includes(other), `${f} -> ${other}`);
    assert.ok(head.includes("assets/demo.gif") || readFileSync(new URL("../" + f, import.meta.url), "utf-8").includes("assets/demo.gif"));
  }
});
test("HTTP API: health, demo, route, 400 and 404 on 127.0.0.1", async () => {
  const srv = criarServidor();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as any).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1321", porta: 13210 });
    const d = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.equal(d.stats.stops, 5);
    const ok = await fetch(`http://127.0.0.1:${port}/api/route`, { method: "POST", body: JSON.stringify({ themes: ["family"], stops: 3 }) });
    assert.equal(ok.status, 200); assert.equal((await ok.json()).stats.stops, 3);
    const bad = await fetch(`http://127.0.0.1:${port}/api/route`, { method: "POST", body: "{nope" });
    assert.equal(bad.status, 400);
    assert.equal((await fetch(`http://127.0.0.1:${port}/nope`)).status, 404);
    const home = await (await fetch(`http://127.0.0.1:${port}/`)).text();
    assert.ok(home.includes("ARA 1321"));
  } finally { srv.close(); }
});
