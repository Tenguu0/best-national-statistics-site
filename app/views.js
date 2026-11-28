// HTML for each page of Nusa Stats, built from data.js and charts.js.
// Every figure shown names its year and source. Views return strings;
// main.js wires the controls after each render.

import { AGE_STRUCTURE, EDUCATION, FINDINGS, GDP_SERIES, HEALTH, KEY, LIFE_EXPECTANCY, META, POP_BY_YEAR, PROVINCES, SCHOOLING, SECTORS, SOURCES, STUNTING, TRADE } from './data.js';
import { barChart, hbarChart, lineChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmtInt = (v) => Math.round(v).toLocaleString('en-US');
const fmt1 = (v) => (Math.round(v * 10) / 10).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function density(p) { return (p.pop * 1e6) / p.area; }
export function fmtDensity(p) { return fmtInt(density(p)); }

function kpiCards(items) {
  return `<div class="kpis">${items.map((k) => `<article class="kpi">
    <div class="kpi-label">${esc(k.label)}</div>
    <div class="kpi-value">${esc(k.value)}</div>
    <div class="kpi-sub">${esc(k.sub)}</div>
    ${k.detail ? `<div class="kpi-detail">${esc(k.detail)}</div>` : ''}
  </article>`).join('')}</div>`;
}

function pageHead(title, intro, sourceLine) {
  return `<p class="crumb">Indonesia · ${esc(META.updated)}</p>
<h1>${esc(title)}</h1>
<p class="lede">${intro}</p>
<p class="src">${sourceLine}</p>`;
}

function sourcesBlock() {
  return `<section class="sources"><h2>Sources &amp; notes</h2><ul>${SOURCES.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
<p>Figures are headline values as published; sector shares are labelled approx. where the source publishes rounded shares. No figure is estimated by this site.</p></section>`;
}

export function overview() {
  const finder = KEY.map((k) => `<li class="finder-item" data-text="${esc((k.label + ' ' + k.value + ' ' + k.sub + ' ' + (k.detail || '')).toLowerCase())}">
    <span class="finder-label">${esc(k.label)}</span><span class="finder-value">${esc(k.value)}</span>
    <span class="finder-sub">${esc(k.sub)}${k.detail ? ' — ' + esc(k.detail) : ''}</span></li>`).join('');
  return `${pageHead('Indonesia in Numbers',
    'The essential statistics of the world’s fourth most populous country — people, economy, health, education and regions — each figure with its year and source.',
    'Sources: BPS — Statistics Indonesia · World Bank · Bank Indonesia · Ministry of Health · BPJS Kesehatan · APJII')}
${kpiCards(KEY.slice(0, 8))}
<div class="duo">
  <section class="card"><h2>Population, 2010–2024</h2>
    ${lineChart({ labels: POP_BY_YEAR.map((d) => String(d.year)), values: POP_BY_YEAR.map((d) => d.pop), format: (v) => fmt1(v) + 'm', unit: 'millions' })}
    <p class="cap">Population in millions. Source: BPS. Growth has slowed to about 0.8% a year.</p>
    <p><a class="btn" href="#/population">Explore population →</a></p></section>
  <section class="card"><h2>GDP, 2019–2024</h2>
    ${barChart({ labels: GDP_SERIES.map((d) => String(d.year)), values: GDP_SERIES.map((d) => d.gdp), format: (v) => '$' + fmtInt(v) + 'bn', unit: 'US$ billion, nominal' })}
    <p class="cap">Nominal GDP in US$ billion. Source: World Bank. Real growth was 5.03% in 2024.</p>
    <p><a class="btn" href="#/economy">Explore the economy →</a></p></section>
</div>
<section class="card"><h2>Five things the numbers say</h2>
<ol class="findings">${FINDINGS.map((f) => `<li><strong>${esc(f.title)}.</strong> ${esc(f.text)}</li>`).join('')}</ol></section>
<section class="card"><h2>Find an indicator</h2>
<p class="cap">Type to filter the headline indicators below — every one links to the section that explains it.</p>
<label class="search"><span>Search indicators</span><input id="finder-q" type="search" placeholder="Try “poverty”, “GDP”, “life expectancy”…" autocomplete="off"></label>
<ul id="finder-list" class="finder">${finder}</ul>
<p id="finder-empty" class="empty" hidden>No indicator matches that search. Try a shorter word.</p></section>
${sourcesBlock()}`;
}

export function population() {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 6);
  return `${pageHead('Population',
    '281.6 million people in 2024 — growing slowly, young, and concentrated on Java. Two in three Indonesians are of working age.',
    'Source: BPS — Statistics Indonesia, 2024, unless stated.')}
${kpiCards([
  { label: 'Population', value: '281.6m', sub: '2024 · BPS' },
  { label: 'Annual growth', value: '0.8%', sub: '2023–2024 · BPS' },
  { label: 'Median age', value: '30.1 yrs', sub: '2024 · BPS' },
  { label: 'Working age (15–64)', value: '68.5%', sub: '2024 · BPS' },
  { label: 'Children (0–14)', value: '24.0%', sub: '2024 · BPS' },
  { label: 'Older people (65+)', value: '7.5%', sub: '2024 · BPS' },
])}
<section class="card"><h2>Population over time</h2>
<div class="toggle" role="group" aria-label="Choose chart">
  <button type="button" class="toggle-btn is-on" data-pop-chart="years">By year</button>
  <button type="button" class="toggle-btn" data-pop-chart="age">Age structure</button>
</div>
<div id="pop-chart">${lineChart({ labels: POP_BY_YEAR.map((d) => String(d.year)), values: POP_BY_YEAR.map((d) => d.pop), format: (v) => fmt1(v) + 'm', unit: 'millions' })}</div>
<p class="cap" id="pop-cap">Population in millions, 2010–2024. Source: BPS.</p></section>
<div class="duo">
  <section class="card"><h2>Largest provinces</h2>
    ${hbarChart({ labels: top.map((p) => p.name), values: top.map((p) => p.pop), format: (v) => fmt1(v) + 'm' })}
    <p class="cap">Population in millions, 2024. Source: BPS. West Java alone holds 49.9 million people — more than Spain.</p>
    <p><a class="btn" href="#/regions">All provinces &amp; compare →</a></p></section>
  <section class="card"><h2>Where people live</h2>
    <dl class="facts">
      <div><dt>Java</dt><dd><strong>~56%</strong> of the population on 7% of the land</dd></div>
      <div><dt>Sumatra</dt><dd><strong>~21%</strong> of the population</dd></div>
      <div><dt>Kalimantan, Sulawesi &amp; the east</dt><dd><strong>~23%</strong> of the population, on most of the land</dd></div>
      <div><dt>Jakarta density</dt><dd><strong>16,085</strong> people per km² — the densest province by far</dd></div>
      <div><dt>Urban share</dt><dd><strong>58%</strong> of people live in urban areas (2024, BPS, approx.)</dd></div>
    </dl>
    <p class="cap">Shares are BPS 2024 figures, rounded. Density is population ÷ land area from the regions table.</p></section>
</div>
${sourcesBlock()}`;
}

export function economy() {
  return `${pageHead('Economy',
    'A $1.40 trillion economy in 2024 — the largest in Southeast Asia — growing about 5% a year, driven by manufacturing, trade and agriculture.',
    'Sources: World Bank (nominal GDP) · BPS (growth, sectors, trade, prices).')}
${kpiCards([
  { label: 'GDP', value: '$1.40tr', sub: '2024 · World Bank' },
  { label: 'GDP per capita', value: '$4,925', sub: '2024 · World Bank' },
  { label: 'Real growth', value: '5.03%', sub: '2024 · BPS' },
  { label: 'Inflation', value: '1.57%', sub: '2024 · BPS' },
  { label: 'Unemployment', value: '4.91%', sub: 'Aug 2024 · BPS' },
  { label: 'Poverty rate', value: '8.57%', sub: 'Sep 2024 · BPS' },
])}
<section class="card"><h2>Growth &amp; output</h2>
<div class="toggle" role="group" aria-label="Choose series">
  <button type="button" class="toggle-btn is-on" data-eco-chart="gdp">GDP (US$ bn)</button>
  <button type="button" class="toggle-btn" data-eco-chart="growth">Growth (%)</button>
</div>
<div id="eco-chart">${barChart({ labels: GDP_SERIES.map((d) => String(d.year)), values: GDP_SERIES.map((d) => d.gdp), format: (v) => '$' + fmtInt(v) + 'bn', unit: 'US$ billion, nominal' })}</div>
<p class="cap" id="eco-cap">Nominal GDP in US$ billion, 2019–2024. Source: World Bank. The 2020 dip is the pandemic contraction; output has grown every year since.</p></section>
<div class="duo">
  <section class="card"><h2>What the economy makes</h2>
    ${hbarChart({ labels: SECTORS.map((s) => s.sector), values: SECTORS.map((s) => s.share), format: (v) => fmt1(v) + '%' })}
    <p class="cap">Share of GDP, %, 2024. Source: BPS, approx. Manufacturing is the single largest sector at 18.7%.</p></section>
  <section class="card"><h2>Trade &amp; prices</h2>
    ${kpiCards(TRADE.slice(0, 4))}
    <dl class="facts">
      <div><dt>Rupiah</dt><dd><strong>Rp 15,850</strong> per US$ on average in 2024 (Bank Indonesia, approx.)</dd></div>
      <div><dt>Main exports</dt><dd><strong>Coal, palm oil, nickel products</strong> — commodities dominate export earnings</dd></div>
      <div><dt>Main partners</dt><dd><strong>China, United States, Japan</strong> are the largest export destinations</dd></div>
    </dl></section>
</div>
<section class="card"><h2>GDP &amp; growth, 2019–2024</h2>
<table class="tbl"><thead><tr><th>Year</th><th>GDP (US$ bn)</th><th>Real growth</th><th>What happened</th></tr></thead>
<tbody>${GDP_SERIES.map((d) => `<tr><td>${d.year}</td><td>$${fmtInt(d.gdp)}bn</td><td>${d.growth > 0 ? '+' : ''}${fmt1(d.growth)}%</td><td>${d.year === 2020 ? 'Pandemic contraction' : d.year === 2019 ? 'Pre-pandemic baseline' : 'Recovery and steady growth'}</td></tr>`).join('')}</tbody></table>
<p class="cap">GDP: World Bank, nominal. Growth: BPS, constant prices.</p></section>
${sourcesBlock()}`;
}

export function health() {
  return `${pageHead('Health',
    'People live longer than a generation ago — 73.9 years in 2023 — and almost everyone is now covered by national health insurance. Stunting remains the biggest unfinished job.',
    'Sources: BPS · World Bank · Ministry of Health / SSGI · BPJS Kesehatan.')}
${kpiCards(HEALTH)}
<div class="duo">
  <section class="card"><h2>Stunting is falling — slowly</h2>
    ${barChart({ labels: STUNTING.map((d) => String(d.year)), values: STUNTING.map((d) => d.value), format: (v) => fmt1(v) + '%', color: '#b3402e', unit: '% of children under 5' })}
    <p class="cap">Stunting prevalence, children under five, %. Source: SSGI / Ministry of Health. The government target is 14% by 2024 — not met.</p></section>
  <section class="card"><h2>Living longer</h2>
    ${lineChart({ labels: LIFE_EXPECTANCY.map((d) => String(d.year)), values: LIFE_EXPECTANCY.map((d) => d.value), format: (v) => fmt1(v) + ' yrs', color: '#0e6b6b', unit: 'years' })}
    <p class="cap">Life expectancy at birth, years. Source: World Bank / BPS. Up 4.7 years since 2010.</p></section>
</div>
<section class="card"><h2>What the indicators mean</h2>
<dl class="facts">
  <div><dt>Infant mortality — 19 per 1,000</dt><dd>About 1 in 53 babies dies before age one (2023, World Bank). Down from 27 per 1,000 in 2010.</dd></div>
  <div><dt>JKN — 277 million members</dt><dd>National health insurance covers about 98% of the population (2024, BPJS Kesehatan) — one of the world’s largest single-payer schemes.</dd></div>
  <div><dt>Health spending — 3.7% of GDP</dt><dd>Public and private spending combined (2022, World Bank) — low by regional standards; Thailand spends about 4.4%.</dd></div>
  <div><dt>Hospitals — 3,120</dt><dd>Across 38 provinces (2023, Ministry of Health), but doctors and beds are concentrated on Java.</dd></div>
</dl></section>
${sourcesBlock()}`;
}

export function education() {
  return `${pageHead('Education',
    'Nearly every child starts school and nearly every adult can read — but the average Indonesian leaves school after about nine years.',
    'Sources: BPS · World Bank · Ministry of Education.')}
${kpiCards(EDUCATION)}
<div class="duo">
  <section class="card"><h2>Schooling is rising, slowly</h2>
    ${lineChart({ labels: SCHOOLING.map((d) => String(d.year)), values: SCHOOLING.map((d) => d.value), format: (v) => fmt1(v) + ' yrs', unit: 'mean years of schooling' })}
    <p class="cap">Mean years of schooling, population aged 25+. Source: BPS. Up from 8.2 years in 2015 to 9.1 in 2024.</p></section>
  <section class="card"><h2>The school ladder</h2>
    <dl class="facts">
      <div><dt>Primary</dt><dd><strong>97.9%</strong> net enrolment — essentially universal (2023, BPS)</dd></div>
      <div><dt>Junior secondary</dt><dd><strong>~95%</strong> net enrolment (2023, BPS, approx.)</dd></div>
      <div><dt>Senior secondary</dt><dd><strong>~82%</strong> net enrolment (2023, BPS, approx.)</dd></div>
      <div><dt>Tertiary</dt><dd><strong>36%</strong> gross enrolment — about one in three young people reaches university (2023, World Bank)</dd></div>
      <div><dt>Literacy</dt><dd><strong>96.0%</strong> of adults can read and write (2023, BPS)</dd></div>
      <div><dt>Universities</dt><dd><strong>4,000+</strong> higher-education institutions (2023, Ministry of Education)</dd></div>
    </dl></section>
</div>
<section class="card"><h2>Reading the numbers</h2>
<p>Indonesia’s challenge is no longer getting children into school — it is keeping them there and teaching them well. International assessments (PISA 2022) place Indonesian 15-year-olds below the OECD average in reading, maths and science, despite near-universal enrolment. The gap between enrolment and learning is the story of the next decade.</p>
<p class="cap">PISA 2022, OECD. Mean years of schooling: BPS.</p></section>
${sourcesBlock()}`;
}

export function regions() {
  const rows = PROVINCES.map((p) => `<tr data-name="${esc(p.name.toLowerCase())}">
    <td><strong>${esc(p.name)}</strong></td><td>${esc(p.capital)}</td>
    <td data-pop="${p.pop}">${fmt1(p.pop)}m</td><td>${fmtInt(p.area)} km²</td><td data-density="${density(p).toFixed(1)}">${fmtDensity(p)} / km²</td></tr>`).join('');
  const opts = PROVINCES.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
  return `${pageHead('Regions',
    'Twelve of the 38 provinces hold about 200 million people. Search the table, sort it, or compare any two provinces head to head.',
    'Source: BPS, 2024. Density = population ÷ land area.')}
${kpiCards([
  { label: 'Provinces', value: '38', sub: '2024 · BPS' },
  { label: 'Largest province', value: 'West Java', sub: '49.9m people · 2024' },
  { label: 'Densest province', value: 'Jakarta', sub: '16,085 / km² · 2024' },
  { label: 'Largest by area', value: 'East Kalimantan', sub: '127,347 km²' },
  { label: 'Java’s share of people', value: '~56%', sub: '2024 · BPS' },
  { label: 'Java’s share of GDP', value: '~57%', sub: '2024 · BPS' },
])}
<section class="card"><h2>Provinces at a glance</h2>
<div class="controls">
  <label class="search"><span>Search provinces</span><input id="region-q" type="search" placeholder="Type a province or capital…" autocomplete="off"></label>
  <label class="select"><span>Sort by</span><select id="region-sort">
    <option value="pop-desc">Population — largest first</option>
    <option value="pop-asc">Population — smallest first</option>
    <option value="density-desc">Density — highest first</option>
    <option value="density-asc">Density — lowest first</option>
    <option value="name-asc">Name — A to Z</option>
    <option value="area-desc">Area — largest first</option>
  </select></label>
</div>
<table class="tbl" id="region-table"><thead><tr><th>Province</th><th>Capital</th><th>Population</th><th>Area</th><th>Density</th></tr></thead>
<tbody id="region-rows">${rows}</tbody></table>
<p id="region-empty" class="empty" hidden>No province matches that search.</p>
<p class="cap">Population 2024, BPS. The 12 provinces shown are the most populous; the full 38 are listed in the BPS provincial tables linked in Sources.</p></section>
<section class="card"><h2>Compare two provinces</h2>
<div class="controls">
  <label class="select"><span>Province A</span><select id="cmp-a">${opts}</select></label>
  <label class="select"><span>Province B</span><select id="cmp-b">${opts}</select></label>
</div>
<div id="cmp-out"></div>
<p class="cap">Pick any two provinces — the bars update instantly. Population in millions, density in people per km², 2024, BPS.</p></section>
${sourcesBlock()}`;
}

export function compareBlock(a, b) {
  const da = density(a), db = density(b);
  const bar = (label, va, vb, fmt) => {
    const m = Math.max(va, vb) || 1;
    const row = (name, v, color) => `<div class="cmp-row"><span class="cmp-name">${esc(name)}</span>
      <span class="cmp-bar"><span style="width:${(v / m * 100).toFixed(1)}%;background:${color}"></span></span>
      <span class="cmp-val">${fmt(v)}</span></div>`;
    return `<h3>${esc(label)}</h3>${row(a.name, va, '#0e6b6b')}${row(b.name, vb, '#c98a1b')}`;
  };
  return `<div class="cmp">
    ${bar('Population (millions)', a.pop, b.pop, (v) => fmt1(v) + 'm')}
    ${bar('Density (people per km²)', da, db, (v) => fmtInt(v))}
    ${bar('Land area (km²)', a.area, b.area, (v) => fmtInt(v) + ' km²')}
    <p class="cmp-note"><strong>${esc(a.name)}</strong> (capital ${esc(a.capital)}) vs <strong>${esc(b.name)}</strong> (capital ${esc(b.capital)}).
    ${a.pop > b.pop ? esc(a.name) : esc(b.name)} has the larger population; ${da > db ? esc(a.name) : esc(b.name)} is the denser of the two.</p>
  </div>`;
}

export function missing() {
  return `<h1>Page not found</h1>
<p>There is no section at this address. Try one of the sections above — Overview, Population, Economy, Health, Education or Regions.</p>
<p><a class="btn" href="#/">Back to the overview →</a></p>`;
}
