
// servidor.ts — local HTTP server, 127.0.0.1 only, zero dependencies.
import { createServer, type Server } from "node:http";
import { buildRoute, demo, RouteError } from "./core.ts";
import { PAGINA_HTML } from "./pagina.ts";
export const PORTA_PADRAO = 13210;
export const VERSAO = "1.0.0";
function json(res: any, code: number, body: unknown) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}
export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); res.end(PAGINA_HTML);
    } else if (req.method === "GET" && url.pathname === "/api/health") {
      json(res, 200, { ok: true, agente: "ara1321", porta: PORTA_PADRAO });
    } else if (req.method === "GET" && url.pathname === "/api/demo") {
      json(res, 200, demo());
    } else if (req.method === "POST" && url.pathname === "/api/route") {
      let data = ""; req.on("data", (c) => { data += c; if (data.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try { json(res, 200, buildRoute(JSON.parse(data || "{}"))); }
        catch (e) { json(res, 400, { error: e instanceof RouteError ? e.message : "invalid JSON" }); }
      });
    } else json(res, 404, { error: "not found" });
  });
}
export function servir(porta = PORTA_PADRAO): Server {
  const s = criarServidor();
  s.listen(porta, "127.0.0.1", () => console.log(`ARA 1321 at http://127.0.0.1:${porta}/ (local only)`));
  return s;
}
