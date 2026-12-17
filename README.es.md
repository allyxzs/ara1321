# ARA 1321 · Guía de Fotografía Antigua

[English](README.md) · [Português](README.pt-BR.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1321 logo" width="120">

> Recorre 1839–1960 un cuadro a la vez.

Cuenta historias y arma itinerarios por la fotografía antigua, cuadro a cuadro. Elige temas y un rango de años; puntúa un catálogo integrado de procesos y hitos fotográficos y arma una ruta cronológica con narrativa para cada parada.

## Qué hace

- Catálogo integrado de 12 procesos/hitos (1839–1963) con lugar, temas e historia.
- Puntuación por tema y rango de años, ruta cronológica y estadísticas de cobertura.
- Demo determinista sin conexión; CLI, API JSON e interfaz web trilingüe.

## Demo sin conexión (salida real)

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

## Entrada de ejemplo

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

## Cómo ejecutarlo

Requires Node.js 22+ (native TypeScript type stripping). Zero dependencies, standard library only.

```sh
./bin/ara1321 demo
./bin/ara1321 route exemplo/roteiro.json
./bin/ara1321 grafico assets/grafico.svg
./bin/ara1321 serve          # http://127.0.0.1:13210/
make check
```

The web UI is complete in English (default), Portuguese and Spanish, with a visible EN/PT/ES selector; the choice is saved in `localStorage`. The CLI accepts `--lang en|pt|es`.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1321","porta":13210}`
- `GET /api/demo` → deterministic offline demo as JSON
- `POST /api/route` → JSON body like the example above

## Captura de la interfaz

![Captura de la interfaz](assets/print.png)

## Gráfico

![Gráfico](assets/grafico.svg)

## Pruebas

```sh
make test
make check   # tests + deterministic chart diff + demo + example
```

Tests cover the core logic, the HTTP API and the trilingual UI/READMEs (same i18n key set in EN/PT/ES, selector, English default, saved preference).

## Privacidad

Local and private: the server binds only to `127.0.0.1:13210`, there is no external network, no CDN, no telemetry and no account. Your input never leaves this machine.

## Límites honestos

El catálogo es un conjunto didáctico pequeño y curado, no una historia completa de la fotografía; las fechas son los años de hito más citados y las historias son resúmenes. No busca datos de museos ni verifica atribuciones: consulta fuentes primarias para investigar.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE). Part of the ARA 13xx family (Culture, Memory & Future).
