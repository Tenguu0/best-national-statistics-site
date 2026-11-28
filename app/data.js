// Indonesia in Numbers — the figures behind Nusa Stats.
// Every figure carries its year and source on the page that shows it.
// Values are the published headline figures (BPS — Statistics Indonesia,
// World Bank, Bank Indonesia, Ministry of Health, BPJS Kesehatan, APJII),
// rounded to the precision the source publishes. Where a series is an
// approximation it is labelled "approx." on the page.

export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  note: 'Figures are the latest published headline values at the time of writing; each card and chart names its year and source.',
};

export const KEY = [
  { label: 'Population', value: '281.6m', sub: '2024 · BPS', detail: '4th most populous country in the world' },
  { label: 'GDP', value: '$1.40tr', sub: '2024 · World Bank', detail: 'Nominal GDP, current US dollars' },
  { label: 'GDP per capita', value: '$4,925', sub: '2024 · World Bank', detail: 'Nominal, current US dollars' },
  { label: 'GDP growth', value: '5.03%', sub: '2024 · BPS', detail: 'Year on year, constant prices' },
  { label: 'Land area', value: '1.90m km²', sub: 'BPS', detail: 'Over 17,000 islands, 38 provinces' },
  { label: 'Life expectancy', value: '73.9 yrs', sub: '2023 · BPS', detail: 'At birth, both sexes' },
  { label: 'Poverty rate', value: '8.57%', sub: 'Sep 2024 · BPS', detail: 'Share of population below the poverty line' },
  { label: 'Unemployment', value: '4.91%', sub: 'Aug 2024 · BPS', detail: 'Open unemployment rate' },
  { label: 'Inflation', value: '1.57%', sub: '2024 · BPS', detail: 'Consumer prices, year on year' },
  { label: 'Human Development Index', value: '74.39', sub: '2024 · BPS', detail: 'High human development' },
  { label: 'Internet users', value: '221m', sub: '2024 · APJII', detail: 'About 79% of the population online' },
  { label: 'Median age', value: '30.1 yrs', sub: '2024 · BPS', detail: 'Half the population is younger' },
];

// Population, millions, BPS.
export const POP_BY_YEAR = [
  { year: 2010, pop: 237.6 }, { year: 2015, pop: 255.6 }, { year: 2020, pop: 270.2 },
  { year: 2021, pop: 272.2 }, { year: 2022, pop: 275.8 }, { year: 2023, pop: 278.7 },
  { year: 2024, pop: 281.6 },
];

// Age structure, % of population, 2024, BPS.
export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 24.0 },
  { group: '15–64 years', share: 68.5 },
  { group: '65+ years', share: 7.5 },
];

// Provinces, 2024. Population in millions (BPS), area in km² (BPS).
export const PROVINCES = [
  { name: 'West Java', pop: 49.94, area: 35378, capital: 'Bandung' },
  { name: 'East Java', pop: 41.81, area: 47803, capital: 'Surabaya' },
  { name: 'Central Java', pop: 37.89, area: 32801, capital: 'Semarang' },
  { name: 'North Sumatra', pop: 15.59, area: 72981, capital: 'Medan' },
  { name: 'Banten', pop: 12.43, area: 9663, capital: 'Serang' },
  { name: 'Jakarta', pop: 10.68, area: 664, capital: 'Jakarta' },
  { name: 'South Sulawesi', pop: 9.46, area: 46717, capital: 'Makassar' },
  { name: 'Lampung', pop: 9.18, area: 34624, capital: 'Bandar Lampung' },
  { name: 'South Sumatra', pop: 8.84, area: 91592, capital: 'Palembang' },
  { name: 'Riau', pop: 6.69, area: 87024, capital: 'Pekanbaru' },
  { name: 'West Sumatra', pop: 5.82, area: 42013, capital: 'Padang' },
  { name: 'East Kalimantan', pop: 3.90, area: 127347, capital: 'Samarinda' },
];

// GDP, nominal US$ billion (World Bank) and growth % (BPS).
export const GDP_SERIES = [
  { year: 2019, gdp: 1119, growth: 5.02 },
  { year: 2020, gdp: 1059, growth: -2.07 },
  { year: 2021, gdp: 1186, growth: 3.70 },
  { year: 2022, gdp: 1319, growth: 5.31 },
  { year: 2023, gdp: 1371, growth: 5.05 },
  { year: 2024, gdp: 1396, growth: 5.03 },
];

// Share of GDP by sector, %, 2024, BPS (approx.).
export const SECTORS = [
  { sector: 'Manufacturing', share: 18.7 },
  { sector: 'Trade', share: 13.0 },
  { sector: 'Agriculture', share: 11.9 },
  { sector: 'Construction', share: 10.0 },
  { sector: 'Mining & quarrying', share: 8.0 },
  { sector: 'Transport & storage', share: 5.5 },
  { sector: 'Finance & insurance', share: 4.3 },
  { sector: 'Other services', share: 28.6 },
];

export const TRADE = [
  { label: 'Exports of goods', value: '$264.7bn', sub: '2024 · BPS' },
  { label: 'Imports of goods', value: '$233.7bn', sub: '2024 · BPS' },
  { label: 'Trade surplus', value: '$31.0bn', sub: '2024 · BPS' },
  { label: 'Top exports', value: 'Coal · palm oil · nickel', sub: '2024 · BPS' },
  { label: 'Rupiah, yearly average', value: 'Rp 15,850 / US$', sub: '2024 · Bank Indonesia, approx.' },
];

// Stunting prevalence in children under five, %, SSGI / Ministry of Health.
export const STUNTING = [
  { year: 2018, value: 30.8 }, { year: 2019, value: 27.7 }, { year: 2021, value: 24.4 },
  { year: 2022, value: 21.6 }, { year: 2023, value: 21.5 },
];

// Life expectancy at birth, years, World Bank / BPS.
export const LIFE_EXPECTANCY = [
  { year: 2010, value: 69.2 }, { year: 2015, value: 71.2 },
  { year: 2020, value: 71.9 }, { year: 2023, value: 73.9 },
];

export const HEALTH = [
  { label: 'Life expectancy', value: '73.9 yrs', sub: '2023 · BPS' },
  { label: 'Infant mortality', value: '19 per 1,000', sub: '2023 · World Bank', detail: 'Deaths under age 1 per 1,000 live births' },
  { label: 'Under-5 mortality', value: '21 per 1,000', sub: '2023 · World Bank', detail: 'Deaths under age 5 per 1,000 live births' },
  { label: 'Maternal mortality', value: '173 per 100,000', sub: '2020 · World Bank', detail: 'Deaths per 100,000 live births' },
  { label: 'Stunting, under-5s', value: '21.5%', sub: '2023 · SSGI' },
  { label: 'Health spending', value: '3.7% of GDP', sub: '2022 · World Bank' },
  { label: 'Hospitals', value: '3,120', sub: '2023 · Ministry of Health' },
  { label: 'National health insurance (JKN)', value: '277m members', sub: '2024 · BPJS Kesehatan', detail: 'About 98% of the population covered' },
];

// Mean years of schooling, BPS.
export const SCHOOLING = [
  { year: 2015, value: 8.2 }, { year: 2018, value: 8.6 }, { year: 2020, value: 8.9 },
  { year: 2022, value: 9.0 }, { year: 2024, value: 9.1 },
];

export const EDUCATION = [
  { label: 'Adult literacy', value: '96.0%', sub: '2023 · BPS', detail: 'Population aged 15 and over' },
  { label: 'Mean years of schooling', value: '9.1 years', sub: '2024 · BPS' },
  { label: 'Expected years of schooling', value: '13.5 years', sub: '2024 · BPS' },
  { label: 'Primary net enrolment', value: '97.9%', sub: '2023 · BPS' },
  { label: 'Tertiary enrolment', value: '36% gross', sub: '2023 · World Bank' },
  { label: 'Higher-education institutions', value: '4,000+', sub: '2023 · Ministry of Education' },
];

export const FINDINGS = [
  { title: 'A young, urbanising country', text: 'Median age 30.1 and 68.5% of people of working age (2024, BPS) — a demographic dividend that peaks over the next two decades, if jobs keep pace.' },
  { title: 'Java holds most people and output', text: 'About 56% of the population lives on Java, and the island produces roughly 57% of GDP (BPS, 2024). Jakarta alone packs 10.7 million people into 664 km².' },
  { title: 'Growth is steady, not spectacular', text: 'Real GDP grew 5.03% in 2024 (BPS), the fifth straight year near 5% after the 2020 contraction of 2.07%. Per-capita income reached $4,925 (World Bank).' },
  { title: 'Health is improving, stunting lingers', text: 'Life expectancy rose from 69.2 years in 2010 to 73.9 in 2023, and stunting fell from 30.8% (2018) to 21.5% (2023) — still one child in five.' },
  { title: 'Schooling is near-universal at primary level', text: 'Primary net enrolment is 97.9% and adult literacy 96.0%, but mean schooling is only 9.1 years — most adults stop around the end of junior secondary.' },
];

export const SOURCES = [
  'BPS — Statistics Indonesia (bps.go.id): population, GDP growth, poverty, unemployment, inflation, HDI, schooling, provinces.',
  'World Bank Open Data: nominal GDP and GDP per capita, life expectancy, mortality, health spending, tertiary enrolment.',
  'Bank Indonesia: rupiah yearly average, 2024.',
  'Ministry of Health / SSGI: stunting prevalence and hospital count.',
  'BPJS Kesehatan: JKN membership, 2024.',
  'APJII (Indonesian Internet Service Providers Association): internet users, 2024.',
  'Ministry of Education: higher-education institutions, 2023.',
];
