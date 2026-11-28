// Nusa Stats — hash router and working controls.
// Routes: #/ overview, #/population, #/economy, #/health, #/education,
// #/regions (with a sortable, searchable table and a province comparer).
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import { AGE_STRUCTURE, GDP_SERIES, POP_BY_YEAR, PROVINCES } from './data.js';
import { barChart, hbarChart, lineChart } from './charts.js';
import { compareBlock, economy, education, health, missing, overview, population, regions } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-route]')];
const fmt1 = (v) => (Math.round(v * 10) / 10).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const ROUTES = {
  '/': { title: 'Indonesia in Numbers | Nusa Stats', view: overview },
  '/population': { title: 'Population | Nusa Stats', view: population },
  '/economy': { title: 'Economy | Nusa Stats', view: economy },
  '/health': { title: 'Health | Nusa Stats', view: health },
  '/education': { title: 'Education | Nusa Stats', view: education },
  '/regions': { title: 'Regions | Nusa Stats', view: regions },
};

function setNav(route) {
  navLinks.forEach((a) => {
    const on = a.dataset.route === route;
    a.classList.toggle('is-on', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

function wireOverview() {
  const q = document.getElementById('finder-q');
  if (!q) return;
  const items = [...document.querySelectorAll('.finder-item')];
  const empty = document.getElementById('finder-empty');
  q.addEventListener('input', () => {
    const needle = q.value.trim().toLowerCase();
    let shown = 0;
    items.forEach((li) => {
      const on = !needle || li.dataset.text.includes(needle);
      li.hidden = !on;
      if (on) shown += 1;
    });
    empty.hidden = shown > 0;
  });
}

function wirePopulation() {
  const box = document.getElementById('pop-chart');
  const cap = document.getElementById('pop-cap');
  if (!box) return;
  const charts = {
    years: {
      html: lineChart({ labels: POP_BY_YEAR.map((d) => String(d.year)), values: POP_BY_YEAR.map((d) => d.pop), format: (v) => fmt1(v) + 'm', unit: 'millions' }),
      cap: 'Population in millions, 2010–2024. Source: BPS.',
    },
    age: {
      html: hbarChart({ labels: AGE_STRUCTURE.map((d) => d.group), values: AGE_STRUCTURE.map((d) => d.share), format: (v) => fmt1(v) + '%' }),
      cap: 'Share of population by age group, %, 2024. Source: BPS. The 15–64 group is the working-age population.',
    },
  };
  document.querySelectorAll('[data-pop-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-pop-chart]').forEach((b) => b.classList.toggle('is-on', b === btn));
      const c = charts[btn.dataset.popChart];
      box.innerHTML = c.html;
      cap.textContent = c.cap;
    });
  });
}

function wireEconomy() {
  const box = document.getElementById('eco-chart');
  const cap = document.getElementById('eco-cap');
  if (!box) return;
  const charts = {
    gdp: {
      html: barChart({ labels: GDP_SERIES.map((d) => String(d.year)), values: GDP_SERIES.map((d) => d.gdp), format: (v) => '$' + Math.round(v).toLocaleString('en-US') + 'bn', unit: 'US$ billion, nominal' }),
      cap: 'Nominal GDP in US$ billion, 2019–2024. Source: World Bank. The 2020 dip is the pandemic contraction; output has grown every year since.',
    },
    growth: {
      html: barChart({ labels: GDP_SERIES.map((d) => String(d.year)), values: GDP_SERIES.map((d) => d.growth), format: (v) => fmt1(v) + '%', unit: '% real growth, year on year' }),
      cap: 'Real GDP growth, % year on year, 2019–2024. Source: BPS. The only contraction in the series is 2020 (−2.07%).',
    },
  };
  document.querySelectorAll('[data-eco-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-eco-chart]').forEach((b) => b.classList.toggle('is-on', b === btn));
      const c = charts[btn.dataset.ecoChart];
      box.innerHTML = c.html;
      cap.textContent = c.cap;
    });
  });
}

function wireRegions() {
  const q = document.getElementById('region-q');
  const sort = document.getElementById('region-sort');
  const tbody = document.getElementById('region-rows');
  const empty = document.getElementById('region-empty');
  const rows = [...tbody.querySelectorAll('tr')];
  const byName = Object.fromEntries(PROVINCES.map((p) => [p.name, p]));

  function apply() {
    const needle = (q.value || '').trim().toLowerCase();
    const mode = sort.value;
    const key = {
      'pop-desc': (r) => -Number(r.querySelector('[data-pop]').dataset.pop),
      'pop-asc': (r) => Number(r.querySelector('[data-pop]').dataset.pop),
      'density-desc': (r) => -Number(r.querySelector('[data-density]').dataset.density),
      'density-asc': (r) => Number(r.querySelector('[data-density]').dataset.density),
      'name-asc': (r) => r.dataset.name,
      'area-desc': (r) => -byName[r.querySelector('strong').textContent].area,
    }[mode];
    const ordered = [...rows].sort((a, b) => {
      const ka = key(a), kb = key(b);
      return ka < kb ? -1 : ka > kb ? 1 : 0;
    });
    let shown = 0;
    ordered.forEach((r) => {
      const on = !needle || r.dataset.name.includes(needle) || r.cells[1].textContent.toLowerCase().includes(needle);
      r.hidden = !on;
      if (on) shown += 1;
      tbody.appendChild(r);
    });
    empty.hidden = shown > 0;
  }
  q.addEventListener('input', apply);
  sort.addEventListener('change', apply);

  const aSel = document.getElementById('cmp-a');
  const bSel = document.getElementById('cmp-b');
  const out = document.getElementById('cmp-out');
  aSel.value = 'West Java';
  bSel.value = 'Jakarta';
  const renderCmp = () => { out.innerHTML = compareBlock(byName[aSel.value], byName[bSel.value]); };
  aSel.addEventListener('change', renderCmp);
  bSel.addEventListener('change', renderCmp);
  renderCmp();
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const path = hash.replace(/^#/, '') || '/';
  const route = ROUTES[path] || null;
  document.title = route ? route.title : 'Page not found | Nusa Stats';
  app.innerHTML = route ? route.view() : missing();
  setNav(route ? path : '');
  if (path === '/') wireOverview();
  if (path === '/population') wirePopulation();
  if (path === '/economy') wireEconomy();
  if (path === '/regions') wireRegions();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
