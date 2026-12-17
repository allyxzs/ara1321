# ARA 1321 · Old Photography Guide

[Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1321 logo" width="120">

> Walk 1839–1960 one frame at a time.

Tells stories and builds itineraries through old photography, frame by frame. Pick themes and a year range; it scores a built-in catalog of photographic processes and milestones and lays out a chronological story route with a narrative for every stop.

## What it does

- Built-in catalog of 12 processes/milestones (1839–1963) with place, themes and story.
- Theme + year-range scoring, chronological route, span and coverage stats.
- Deterministic offline demo; CLI, JSON API and trilingual web UI.

## Offline demo (real output)

```text
ARA 1321 · Old Photography Guide — offline demo (fictional fixed route)
Themes: portrait, street · 1839-1960
1839 · Daguerreotype (Paris) — Daguerre's silvered copper plate gives the first practical photograph: a unique, mirror-like portrait.
1851 · Wet collodion (London) — Archer's glass negatives are sharp and fast enough for studios and street views.
1855 · Albumen print (Paris) — Egg-white coated paper becomes the century's standard print, carried by travellers everywhere.
1871 · Gelatin dry plate (Liverpool) — Maddox's dry plates free photographers from the portable darkroom tent.
1888 · Kodak camera (Rochester) — 'You press the button, we do the rest': roll film puts photography in every family's hands.
Route: 5 stops over 49 years, 4 places (Paris, London, Liverpool, Rochester).
```

## Example input

`exemplo/roteiro.json`:

```json
{
  "themes": [
    "portrait",
    "street"
  ],
  "fromYear": 1839,
  "toYear": 1960,
  "stops": 5
}
```

## How to run

Requires Node.js 22+ (native TypeScript type stripping). Zero dependencies, standard library only.

```sh
./bin/ara1321 demo
./bin/ara1321 route exemplo/roteiro.json
./bin/ara1321 grafico assets/grafico.svg
./bin/ara1321 serve          # http://127.0.0.1:13210/
make check
```

The web UI is complete in English (default), Portuguese and Spanish, with a visible EN/PT/ES selector; the choice is saved in `localStorage`. The CLI accepts `--lang en|pt|es`.

## Local API

- `GET /api/health` → `{"ok":true,"agente":"ara1321","porta":13210}`
- `GET /api/demo` → deterministic offline demo as JSON
- `POST /api/route` → JSON body like the example above

## Screenshot

![Screenshot](assets/print.png)

## Chart

![Chart](assets/grafico.svg)

## Tests

```sh
make test
make check   # tests + deterministic chart diff + demo + example
```

Tests cover the core logic, the HTTP API and the trilingual UI/READMEs (same i18n key set in EN/PT/ES, selector, English default, saved preference).

## Privacy

Local and private: the server binds only to `127.0.0.1:13210`, there is no external network, no CDN, no telemetry and no account. Your input never leaves this machine.

## Honest limits

The catalog is a small curated teaching set, not a complete history of photography; dates are the commonly cited milestone years and stories are summaries. It does not fetch museum data or verify attributions — check primary sources for research.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE). Part of the ARA 13xx family (Culture, Memory & Future).
