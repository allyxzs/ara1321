
// core.ts — ARA 1321 Old Photography Guide: story routes over a curated
// catalog of photographic processes and milestones. Pure, deterministic.
export interface Milestone { year:number; name:string; place:string; themes:string[]; story:string }
export const CATALOG: Milestone[] = [
 {year:1839,name:"Daguerreotype",place:"Paris",themes:["portrait","invention"],story:"Daguerre's silvered copper plate gives the first practical photograph: a unique, mirror-like portrait."},
 {year:1841,name:"Calotype",place:"Lacock",themes:["landscape","invention"],story:"Talbot's paper negative makes photography reproducible: one negative, many prints."},
 {year:1851,name:"Wet collodion",place:"London",themes:["portrait","street"],story:"Archer's glass negatives are sharp and fast enough for studios and street views."},
 {year:1855,name:"Albumen print",place:"Paris",themes:["portrait","travel"],story:"Egg-white coated paper becomes the century's standard print, carried by travellers everywhere."},
 {year:1871,name:"Gelatin dry plate",place:"Liverpool",themes:["street","landscape"],story:"Maddox's dry plates free photographers from the portable darkroom tent."},
 {year:1888,name:"Kodak camera",place:"Rochester",themes:["family","street"],story:"'You press the button, we do the rest': roll film puts photography in every family's hands."},
 {year:1907,name:"Autochrome",place:"Lyon",themes:["color","landscape"],story:"The Lumiere brothers' potato-starch plates bring practical colour to amateurs."},
 {year:1925,name:"Leica I",place:"Wetzlar",themes:["street","travel"],story:"The small 35mm Leica makes candid street photography a new art form."},
 {year:1935,name:"Kodachrome",place:"Rochester",themes:["color","family"],story:"Kodachrome film gives vivid colour slides to a generation of families."},
 {year:1948,name:"Polaroid Land camera",place:"Cambridge",themes:["family","invention"],story:"Edwin Land's instant camera develops the picture in your hand in a minute."},
 {year:1957,name:"Digital image scan",place:"Gaithersburg",themes:["invention"],story:"Russell Kirsch scans a baby photo into the first digital image, 176x176 pixels."},
 {year:1963,name:"Instamatic",place:"Rochester",themes:["family","travel"],story:"The drop-in cartridge Instamatic makes snapshot photography effortless."},
];
export class RouteError extends Error {}
export interface RouteInput { themes?: string[]; fromYear?: number; toYear?: number; stops?: number }
export function buildRoute(input: RouteInput) {
  if (input === null || typeof input !== "object" || Array.isArray(input)) throw new RouteError("input must be a JSON object");
  const themes = (input.themes ?? []).map((t) => String(t).toLowerCase().trim()).filter(Boolean);
  const fromYear = input.fromYear ?? 1839, toYear = input.toYear ?? 1963, stops = input.stops ?? 5;
  if (!Number.isInteger(fromYear) || !Number.isInteger(toYear) || fromYear < 1800 || toYear > 2100 || fromYear > toYear)
    throw new RouteError("fromYear/toYear must be integers with 1800 <= fromYear <= toYear <= 2100");
  if (!Number.isInteger(stops) || stops < 1 || stops > 12) throw new RouteError("stops must be an integer between 1 and 12");
  const scored = CATALOG.filter((m) => m.year >= fromYear && m.year <= toYear).map((m) => {
    const hits = m.themes.filter((t) => themes.includes(t));
    return { ...m, score: 50 + hits.length * 25, matchedThemes: hits };
  });
  if (scored.length === 0) throw new RouteError("no milestones in that year range");
  const chosen = [...scored].sort((x, y) => y.score - x.score || x.year - y.year).slice(0, stops)
    .sort((x, y) => x.year - y.year);
  const span = chosen[chosen.length - 1].year - chosen[0].year;
  const places = [...new Set(chosen.map((c) => c.place))];
  const summary = chosen.map((c) => `${c.year} · ${c.name} (${c.place}) — ${c.story}`);
  summary.push(`Route: ${chosen.length} stops over ${span} years, ${places.length} places (${places.join(", ")}).`);
  return { agente: "ara1321", themes, fromYear, toYear, stops: chosen, spanYears: span, places,
    stats: { stops: chosen.length, spanYears: span, places: places.length, topScore: Math.max(...chosen.map((c) => c.score)) },
    summary };
}
export const DEMO_INPUT: RouteInput = { themes: ["portrait", "street"], fromYear: 1839, toYear: 1960, stops: 5 };
export function demo() { return buildRoute(DEMO_INPUT); }
export function demoText(r = demo()): string {
  return [`ARA 1321 · Old Photography Guide — offline demo (fictional fixed route)`,
    `Themes: ${r.themes.join(", ")} · ${r.fromYear}-${r.toYear}`, ...r.summary].join("\n") + "\n";
}
export function chartSvg(r = demo()): string {
  const rows = r.stops.map((s, i) => {
    const w = Math.round(s.score * 4.4), y = 56 + i * 44;
    return `<text x="16" y="${y + 18}" font-family="sans-serif" font-size="14" fill="#fff7e0">${s.name} ${s.year}</text>` +
      `<rect x="240" y="${y}" width="${w}" height="24" rx="6" fill="#f5b53f"/>` +
      `<text x="${252 + w}" y="${y + 18}" font-family="sans-serif" font-size="14" fill="#f5b53f">${s.score}</text>`;
  }).join("\n");
  const h = 80 + r.stops.length * 44;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" width="760" height="${h}">\n` +
    `<rect width="760" height="${h}" fill="#140d03"/><text x="16" y="34" font-family="sans-serif" font-size="20" font-weight="bold" fill="#fff7e0">ARA 1321 · route stop scores</text>\n${rows}\n</svg>\n`;
}
