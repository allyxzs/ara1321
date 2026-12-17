# ARA 1321 · Guia de Fotografia Antiga

[English](README.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1321 logo" width="120">

> Percorra 1839–1960 um quadro de cada vez.

Conta histórias e monta roteiros pela fotografia antiga, quadro a quadro. Escolha temas e um intervalo de anos; ele pontua um catálogo embutido de processos e marcos fotográficos e monta um roteiro cronológico com narrativa para cada parada.

## O que faz

- Catálogo embutido de 12 processos/marcos (1839–1963) com lugar, temas e história.
- Pontuação por tema e intervalo de anos, roteiro cronológico, estatísticas de abrangência.
- Demo offline determinística; CLI, API JSON e interface web trilíngue.

## Demo offline (saída real)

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

## Entrada de exemplo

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

## Como rodar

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

## Print da interface

![Print da interface](assets/print.png)

## Gráfico

![Gráfico](assets/grafico.svg)

## Testes

```sh
make test
make check   # tests + deterministic chart diff + demo + example
```

Tests cover the core logic, the HTTP API and the trilingual UI/READMEs (same i18n key set in EN/PT/ES, selector, English default, saved preference).

## Privacidade

Local and private: the server binds only to `127.0.0.1:13210`, there is no external network, no CDN, no telemetry and no account. Your input never leaves this machine.

## Limites honestos

O catálogo é um conjunto didático pequeno e curado, não uma história completa da fotografia; as datas são os anos de marco mais citados e as histórias são resumos. Não busca dados de museus nem verifica atribuições — confira fontes primárias para pesquisa.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE). Part of the ARA 13xx family (Culture, Memory & Future).
