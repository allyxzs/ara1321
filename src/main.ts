
// main.ts — CLI of ARA 1321 Old Photography Guide (Guia de Fotografia Antiga).
import { readFileSync, writeFileSync } from "node:fs";
import { buildRoute, chartSvg, demo, demoText, RouteError } from "./core.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";
const HELP = `ARA 1321 · Old Photography Guide ${VERSAO}
Stories and itineraries through old photography — local and private.
Usage:
  ./bin/ara1321 demo [--json] [--lang en|pt|es]
  ./bin/ara1321 route exemplo/roteiro.json [--json]
  ./bin/ara1321 grafico [out.svg]
  ./bin/ara1321 serve [--porta ${PORTA_PADRAO}]
  ./bin/ara1321 --version
Input JSON: {"themes":["portrait","street"],"fromYear":1839,"toYear":1960,"stops":5}
`;
export function main(argv: string[]): number {
  const args = argv.filter((x, i) => x !== "--lang" && argv[i - 1] !== "--lang");
  const [cmd, ...rest] = args;
  try {
    if (cmd === "--version" || cmd === "-v") console.log(`ara1321 ${VERSAO}`);
    else if (!cmd || cmd === "help" || cmd === "--help") console.log(HELP);
    else if (cmd === "demo") console.log(rest.includes("--json") ? JSON.stringify(demo(), null, 2) : demoText().trimEnd());
    else if (cmd === "route") {
      if (!rest[0]) throw new RouteError("route needs a JSON file");
      const r = buildRoute(JSON.parse(readFileSync(rest[0], "utf-8")));
      console.log(rest.includes("--json") ? JSON.stringify(r, null, 2) : r.summary.join("\n"));
    } else if (cmd === "grafico") {
      const svg = chartSvg();
      if (rest[0]) writeFileSync(rest[0], svg); else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const i = rest.indexOf("--porta"); servir(i >= 0 ? Number(rest[i + 1]) : PORTA_PADRAO);
    } else { console.error(`unknown command: ${cmd}\n${HELP}`); return 2; }
  } catch (e) { console.error(`error: ${e instanceof Error ? e.message : e}`); return 1; }
  return 0;
}
if (import.meta.url === `file://${process.argv[1]}`) process.exitCode = main(process.argv.slice(2));
