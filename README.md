# best-national-statistics-site-20261126-0539

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/saifulsidik801-ship-it/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/saifulsidik801-ship-it/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Nippon in Numbers** — Japan's national statistics, presented as a fast, working website: population, GDP, prices, jobs, society and all 47 prefectures, every figure carrying its source and year.

Six sections, each reached by a link: **Overview** (the story — the world's oldest country is shrinking — headline indicators, GDP, population and growth charts, biggest prefectures, latest releases), **Economy** (growth, sectors, prices & jobs, trade partners and top exports), **People** (population pyramid, age structure, dependency ratios, society in figures), **Regions** (a searchable, sortable table of all 47 prefectures plus region totals), **Compare** (pick any two prefectures — side-by-side bars for population, density and land area plus a one-line verdict), and **Sources** (the full series behind every chart, citation guide and method notes). Charts are drawn on canvas with no library; the prefecture table filters, sorts and counts live, and the Compare tool redraws on every pick. The site is plain static files under `app/` — no build step, no network request — and works on desktop and on a phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 (or `npx serve app` / any static server with `app/` at its root).

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=saifulsidik801-ship-it&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
