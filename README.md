# Nusa Stats — Indonesia in Numbers

[![make.fun competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![make.fun rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Tenguu0/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![make.fun reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Tenguu0/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![license: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

Built for the [make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539) "Best National Statistics Site" bounty — see the [competition page](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) and the [leaderboard](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539).

An independent, original national statistics site for **Indonesia** — static files, no build step, no network requests, works fully offline on desktop and phone.

## What it shows

- **Overview** — 12 headline indicators (population 281.6m, GDP $1.40tr, GDP per capita $4,925, growth 5.03%, life expectancy 73.9 years, poverty 8.57%…), population and GDP charts, five findings, and a live **indicator finder** search.
- **Population** — population 2010–2024, age structure, largest provinces, where people live. Chart toggle switches between the yearly series and the age structure.
- **Economy** — GDP and real growth 2019–2024 (toggle between the two series), GDP by sector, trade, prices, and a full data table.
- **Health** — life expectancy, infant and maternal mortality, stunting 2018–2023, JKN coverage (277m members), hospitals.
- **Education** — literacy 96.0%, mean schooling 9.1 years, enrolment at each level, schooling trend 2015–2024.
- **Regions** — 12 provinces in a **searchable, sortable table** (population, area, density) plus a **compare tool**: pick any two provinces and see population, density and area head to head.

Every figure names its year and source on the page where it appears (BPS — Statistics Indonesia, World Bank, Bank Indonesia, Ministry of Health, BPJS Kesehatan, APJII). Nothing is fetched from the network; all data is bundled in `app/data.js`.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open `http://localhost:8080` and use the navigation — Overview, Population, Economy, Health, Education, Regions — each a hash route.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged).

## License

MIT — see [LICENSE](LICENSE).
