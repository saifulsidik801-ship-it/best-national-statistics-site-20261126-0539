// views.js — the five pages of the site, each a function of the data.
// The router in app.js calls one per hash route and then draws its charts.

import {
  META, HEADLINE, GDP_SERIES, POP_SERIES, AGE_STRUCTURE, PYRAMID,
  SECTORS, TRADE_2024, PRICES, ECONOMY_FACTS, SOCIETY, PREFECTURES,
  REGIONS, RELEASES, SOURCES
} from "./data.js";

function kpiCard(k) {
  const arrow = k.dir === "up" ? "▲" : k.dir === "down" ? "▼" : "—";
  return `<article class="kpi">
    <p class="kpi-label">${k.label}</p>
    <p class="kpi-value">${k.value}</p>
    <p class="kpi-sub">${k.sub}</p>
    <p class="kpi-change"><span class="arrow">${arrow}</span> ${k.change}</p>
    <p class="kpi-src">Source: ${k.source}</p>
  </article>`;
}

function srcLine(text) {
  return `<p class="src-line">Source: ${text}</p>`;
}

function sectionHead(kicker, title, blurb) {
  return `<header class="sec-head"><p class="kicker">${kicker}</p><h2>${title}</h2><p class="sec-blurb">${blurb}</p></header>`;
}

// ---------------- Overview ----------------
export function renderOverview() {
  const top10 = [...PREFECTURES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  return `
  <section class="hero">
    <div class="hero-text">
      <p class="kicker">National Statistics · 日本国 · Updated ${META.updated}</p>
      <h1>Japan in numbers.</h1>
      <p class="lede">One country, 123.97 million people, the world's fourth-largest economy —
      every figure below is a real published statistic, with its source and year attached.
      Explore the economy, the people and all 47 prefectures.</p>
      <div class="hero-cta">
        <a class="btn btn-primary" href="#/economy">Explore the economy →</a>
        <a class="btn" href="#/people">See the people →</a>
        <a class="btn" href="#/regions">All 47 prefectures →</a>
      </div>
    </div>
    <div class="hero-facts">
      <div class="fact"><span class="fact-num">47</span><span class="fact-lab">prefectures</span></div>
      <div class="fact"><span class="fact-num">377,975</span><span class="fact-lab">km² of land</span></div>
      <div class="fact"><span class="fact-num">37.4m</span><span class="fact-lab">in Greater Tokyo</span></div>
      <div class="fact"><span class="fact-num">29.3%</span><span class="fact-lab">aged 65 or older</span></div>
    </div>
  </section>

  <section class="kpi-grid">${HEADLINE.map(kpiCard).join("")}</section>

  <section class="grid-3">
    <article class="card chart-card">
      <h3>GDP — nominal, US$ trillion</h3>
      <p class="card-sub">Japan slipped from 3rd to 4th largest economy in 2023 as the yen weakened.</p>
      <canvas id="ch-gdp" data-chart="gdp"></canvas>
      ${srcLine("IMF World Economic Outlook, October 2025 · 2015–2024")}
    </article>
    <article class="card chart-card">
      <h3>Population — millions</h3>
      <p class="card-sub">Fourteen straight years of decline. 2024: down 550,000 in a single year.</p>
      <canvas id="ch-pop" data-chart="pop"></canvas>
      ${srcLine("World Bank WDI & Statistics Bureau of Japan · 2015–2024")}
    </article>
    <article class="card chart-card donut-nolegend">
      <h3>Who Japan is — age structure, 2024</h3>
      <p class="card-sub">Almost one person in three is over 65 — the oldest population on Earth.</p>
      <div class="donut-wrap"><canvas id="ch-age" data-chart="age"></canvas>
        <ul class="legend">${AGE_STRUCTURE.map((a) => `<li><span class="sw" style="background:${a.group.startsWith("0") ? "#2a7f6f" : a.group.startsWith("15") ? "#1f3a5f" : "#c73e2e"}"></span><b>${a.group}</b> — ${a.share}% · ${a.millions}m people<br><span class="legend-note">${a.note}</span></li>`).join("")}</ul>
      </div>
      ${srcLine("Statistics Bureau of Japan, population estimates 2024")}
    </article>
  </section>

  <section class="card">
    <h3>Biggest prefectures</h3>
    <p class="card-sub">Tokyo alone holds more people than 130 countries. 2020 Census.</p>
    <table class="tbl">
      <thead><tr><th>#</th><th>Prefecture</th><th>Region</th><th class="num">Population</th><th class="num">Density /km²</th></tr></thead>
      <tbody>${top10.map((p, i) => `<tr><td>${i + 1}</td><td><b>${p.name}</b></td><td>${p.region}</td><td class="num">${p.pop.toFixed(3)}m</td><td class="num">${p.density.toLocaleString("en-US")}</td></tr>`).join("")}</tbody>
    </table>
    <p class="card-link"><a href="#/regions">See all 47 prefectures →</a></p>
  </section>

  <section class="card releases">
    <h3>Latest releases</h3>
    <div class="release-grid">${RELEASES.map((r) => `<article class="release"><p class="release-date">${r.date} · ${r.source}</p><h4>${r.title}</h4><p>${r.body}</p></article>`).join("")}</div>
  </section>

  <section class="grid-3 facts-strip">
    ${ECONOMY_FACTS.slice(0, 3).map((f) => `<div class="fact-card"><p class="fact-lab2">${f.label}</p><p class="fact-val">${f.value}</p><p class="fact-meta">${f.year} · ${f.source}</p></div>`).join("")}
  </section>`;
}

// ---------------- Economy ----------------
export function renderEconomy() {
  return `
  ${sectionHead("Economy", "The economy: big, rich, and shrinking in dollars",
    "Nominal GDP fell in dollar terms as the yen slid — but in yen, Japan's economy kept growing. Unemployment stayed at 2.5%, and prices rose 2.7% in 2024.")}
  <section class="kpi-grid">
    ${kpiCard(HEADLINE[1])}${kpiCard(HEADLINE[2])}${kpiCard(HEADLINE[3])}${kpiCard(HEADLINE[4])}
    <article class="kpi"><p class="kpi-label">GDP per capita</p><p class="kpi-value">$32,481</p><p class="kpi-sub">2024 · IMF</p><p class="kpi-change"><span class="arrow">—</span> Behind Korea ($33,121) for the first time</p><p class="kpi-src">Source: IMF WEO Oct 2025</p></article>
    <article class="kpi"><p class="kpi-label">Trade balance</p><p class="kpi-value">−¥5.5tr</p><p class="kpi-sub">2024 deficit</p><p class="kpi-change"><span class="arrow">▼</span> Exports ¥107.1tr · Imports ¥112.6tr</p><p class="kpi-src">Source: Ministry of Finance</p></article>
  </section>

  <section class="grid-2">
    <article class="card chart-card">
      <h3>Real GDP growth — % per year</h3>
      <p class="card-sub">The pandemic crash (−4.2% in 2020), the rebound, then a flat 2024.</p>
      <canvas id="ch-growth" data-chart="growth"></canvas>
      ${srcLine("IMF World Economic Outlook, October 2025 · 2015–2024")}
    </article>
    <article class="card chart-card">
      <h3>What Japan makes — share of GDP, 2023</h3>
      <p class="card-sub">Services dominate; industry is still nearly a third — unusually high for a rich country.</p>
      <div class="donut-wrap"><canvas id="ch-sectors" data-chart="sectors"></canvas>
        <ul class="legend">${SECTORS.map((s) => `<li><span class="sw" style="background:${s.color}"></span><b>${s.name} — ${s.share}%</b><br><span class="legend-note">${s.detail}</span></li>`).join("")}</ul>
      </div>
      ${srcLine("World Bank WDI, 2023")}
    </article>
  </section>

  <section class="grid-2">
    <article class="card chart-card">
      <h3>Prices &amp; jobs — CPI inflation vs unemployment, %</h3>
      <p class="card-sub">Two decades of deflation ended: prices rose 3.3% in 2023 while jobs stayed full.</p>
      <canvas id="ch-prices" data-chart="prices"></canvas>
      ${srcLine("Statistics Bureau of Japan · 2020–2024")}
    </article>
    <article class="card">
      <h3>What Japan sells to the world</h3>
      <p class="card-sub">Top exports, 2024 (Ministry of Finance).</p>
      <table class="tbl">
        <thead><tr><th>Export</th><th class="num">Value</th></tr></thead>
        <tbody>${TRADE_2024.topExports.map((t) => `<tr><td><b>${t.name}</b></td><td class="num">¥${t.value} ${t.unit}</td></tr>`).join("")}</tbody>
      </table>
      <h3 class="mt">Top buyers of Japanese goods</h3>
      <table class="tbl">
        <thead><tr><th>Partner</th><th class="num">Share</th><th>Flow</th></tr></thead>
        <tbody>${TRADE_2024.partners.map((p) => `<tr><td><b>${p.name}</b></td><td class="num">${p.share.toFixed(1)}%</td><td>${p.flow}</td></tr>`).join("")}</tbody>
      </table>
      ${srcLine("Ministry of Finance, Trade Statistics of Japan 2024")}
    </article>
  </section>

  <section class="grid-3 facts-strip">
    ${ECONOMY_FACTS.map((f) => `<div class="fact-card"><p class="fact-lab2">${f.label}</p><p class="fact-val">${f.value}</p><p class="fact-meta">${f.year} · ${f.source}</p></div>`).join("")}
  </section>`;
}

// ---------------- People ----------------
export function renderPeople() {
  // Dependency ratios, derived from the age-structure shares above.
  const ageShare = {};
  AGE_STRUCTURE.forEach((a) => { ageShare[a.group.startsWith("0") ? "kids" : a.group.startsWith("15") ? "work" : "old"] = a.share; });
  const depKids = (ageShare.kids / ageShare.work * 100).toFixed(1);
  const depOld = (ageShare.old / ageShare.work * 100).toFixed(1);
  const depAll = ((ageShare.kids + ageShare.old) / ageShare.work * 100).toFixed(1);
  return `
  ${sectionHead("People & Society", "An old country getting older",
    "Japan's median age is 49.1 — the oldest on Earth. Births hit a record low of 721,000 in 2024 while deaths passed 1.6 million, and life expectancy still leads the world at 84.0 years.")}
  <section class="kpi-grid">
    ${kpiCard(HEADLINE[0])}${kpiCard(HEADLINE[5])}
    <article class="kpi"><p class="kpi-label">Median age</p><p class="kpi-value">49.1 yrs</p><p class="kpi-sub">2024 · UN</p><p class="kpi-change"><span class="arrow">▲</span> World's oldest population</p><p class="kpi-src">Source: UN World Population Prospects</p></article>
    <article class="kpi"><p class="kpi-label">Fertility rate</p><p class="kpi-value">1.20</p><p class="kpi-sub">2023 · children per woman</p><p class="kpi-change"><span class="arrow">▼</span> Lowest on record; replacement is 2.1</p><p class="kpi-src">Source: MHLW</p></article>
    <article class="kpi"><p class="kpi-label">Births vs deaths</p><p class="kpi-value">721k / 1.62m</p><p class="kpi-sub">2024 preliminary</p><p class="kpi-change"><span class="arrow">▼</span> Natural decrease ≈ 900,000 people</p><p class="kpi-src">Source: MHLW</p></article>
    <article class="kpi"><p class="kpi-label">Urban population</p><p class="kpi-value">91.9%</p><p class="kpi-sub">2024</p><p class="kpi-change"><span class="arrow">▲</span> Greater Tokyo alone: 37.4 million</p><p class="kpi-src">Source: World Bank / UN</p></article>
  </section>

  <section class="grid-2">
    <article class="card chart-card">
      <h3>Population pyramid — 2024, thousands</h3>
      <p class="card-sub">The bulge is at 70–74: the post-war baby boomers. The base keeps narrowing.</p>
      <canvas id="ch-pyramid" data-chart="pyramid"></canvas>
      ${srcLine("Statistics Bureau of Japan, population estimates 2024")}
    </article>
    <article class="card chart-card">
      <h3>Age structure — share of population, 2024</h3>
      <p class="card-sub">For every 100 working-age Japanese there are 49 people aged 65+ to support.</p>
      <div class="donut-wrap"><canvas id="ch-age2" data-chart="age"></canvas>
        <ul class="legend">${AGE_STRUCTURE.map((a) => `<li><span class="sw" style="background:${a.group.startsWith("0") ? "#2a7f6f" : a.group.startsWith("15") ? "#1f3a5f" : "#c73e2e"}"></span><b>${a.group}</b> — ${a.share}% · ${a.millions}m<br><span class="legend-note">${a.note}</span></li>`).join("")}</ul>
      </div>
      <table class="tbl">
        <thead><tr><th>Dependants per 100 working-age people</th><th class="num">Ratio</th></tr></thead>
        <tbody>
          <tr><td><b>Children (0–14)</b></td><td class="num">${depKids}</td></tr>
          <tr><td><b>Seniors (65+)</b></td><td class="num">${depOld}</td></tr>
          <tr><td><b>All dependants</b></td><td class="num">${depAll}</td></tr>
        </tbody>
      </table>
      ${srcLine("Statistics Bureau of Japan, 2024 · ratios derived from the shares above")}
    </article>
  </section>

  <section class="card">
    <h3>Society in figures</h3>
    <p class="card-sub">Every figure with its source and year — the same discipline as the rest of the site.</p>
    <table class="tbl">
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${SOCIETY.map((s) => `<tr><td><b>${s.label}</b></td><td>${s.value}</td><td>${s.year}</td><td>${s.source}</td></tr>`).join("")}</tbody>
    </table>
  </section>`;
}

// ---------------- Regions ----------------
export function renderRegions() {
  const top = [...PREFECTURES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  return `
  ${sectionHead("Regions", "47 prefectures, 8 regions, one crowded coast",
    "A third of Japan lives in Kanto, around Tokyo. Hokkaido is one-fifth of the land with 4% of the people. Search the table, sort it, or filter by region — every control below works.")}
  <section class="grid-2">
    <article class="card chart-card">
      <h3>Regions by population — millions, 2020 Census</h3>
      <p class="card-sub">Kanto alone outweighs the next two regions combined.</p>
      <canvas id="ch-regions" data-chart="regions"></canvas>
      ${srcLine("Statistics Bureau of Japan, 2020 Census (region totals summed from prefectures)")}
    </article>
    <article class="card">
      <h3>Regions at a glance</h3>
      <table class="tbl">
        <thead><tr><th>Region</th><th class="num">Population</th><th class="num">Pref.</th><th>Hub</th></tr></thead>
        <tbody>${REGIONS.map((r) => `<tr><td><b>${r.name}</b></td><td class="num">${r.pop.toFixed(2)}m</td><td class="num">${r.prefectures}</td><td>${r.hub} — ${r.note}</td></tr>`).join("")}</tbody>
      </table>
    </article>
  </section>

  <section class="card">
    <h3>Largest prefectures</h3>
    <p class="card-sub">Top 10 of 47 by population, 2020 Census.</p>
    <canvas id="ch-top10" data-chart="top10"></canvas>
    ${srcLine("Statistics Bureau of Japan, 2020 Census")}
  </section>

  <section class="card" id="pref-explorer">
    <h3>All 47 prefectures — explore the table</h3>
    <p class="card-sub">Type to filter, click a column header to sort. Populations are the 2020 Census; density is people per km².</p>
    <div class="table-tools">
      <input id="pref-search" type="search" placeholder="Search a prefecture, region or capital…" aria-label="Search prefectures">
      <select id="pref-region" aria-label="Filter by region">
        <option value="">All regions</option>
        ${[...new Set(PREFECTURES.map((p) => p.region))].map((r) => `<option>${r}</option>`).join("")}
      </select>
      <span id="pref-count" class="count-pill">47 prefectures</span>
    </div>
    <div class="table-scroll">
    <table class="tbl sortable" id="pref-table">
      <thead><tr>
        <th data-sort="rank">#</th><th data-sort="name">Prefecture ↕</th><th data-sort="region">Region ↕</th>
        <th data-sort="capital">Capital ↕</th><th data-sort="pop" class="num">Population (m) ↕</th><th data-sort="density" class="num">Density /km² ↕</th>
      </tr></thead>
      <tbody id="pref-body"></tbody>
    </table>
    </div>
    ${srcLine("Statistics Bureau of Japan, 2020 Census")}
  </section>`;
}

// ---------------- Data & sources ----------------
export function renderData() {
  return `
  ${sectionHead("Data & Sources", "Every figure, its source, its year",
    "A statistics site is only as good as its citations. Below: the full series behind the charts, and the official sources they came from. Nothing here is estimated by us — except where labelled.")}
  <section class="grid-2">
    <article class="card">
      <h3>GDP &amp; growth — the full series</h3>
      <table class="tbl">
        <thead><tr><th>Year</th><th class="num">GDP (US$ tr)</th><th class="num">Real growth %</th></tr></thead>
        <tbody>${GDP_SERIES.map((g) => `<tr><td><b>${g.year}</b></td><td class="num">$${g.gdp.toFixed(2)}tr</td><td class="num">${g.growth > 0 ? "+" : ""}${g.growth.toFixed(1)}%</td></tr>`).join("")}</tbody>
      </table>
      ${srcLine("IMF World Economic Outlook, October 2025")}
    </article>
    <article class="card">
      <h3>Population — the full series</h3>
      <table class="tbl">
        <thead><tr><th>Year</th><th class="num">Population (m)</th><th class="num">Change</th></tr></thead>
        <tbody>${POP_SERIES.map((p, i) => {
          const prev = i ? POP_SERIES[i - 1].pop : null;
          const ch = prev ? (((p.pop - prev) / prev) * 100).toFixed(2) + "%" : "—";
          return `<tr><td><b>${p.year}</b></td><td class="num">${p.pop.toFixed(2)}m</td><td class="num">${ch}</td></tr>`;
        }).join("")}</tbody>
      </table>
      ${srcLine("World Bank WDI & Statistics Bureau of Japan")}
    </article>
  </section>

  <section class="grid-2">
    <article class="card">
      <h3>Prices &amp; jobs — the full series</h3>
      <table class="tbl">
        <thead><tr><th>Year</th><th class="num">CPI inflation %</th><th class="num">Unemployment %</th></tr></thead>
        <tbody>${PRICES.map((p) => `<tr><td><b>${p.year}</b></td><td class="num">${p.cpi > 0 ? "+" : ""}${p.cpi.toFixed(1)}%</td><td class="num">${p.unemp.toFixed(1)}%</td></tr>`).join("")}</tbody>
      </table>
      ${srcLine("Statistics Bureau of Japan")}
    </article>
    <article class="card">
      <h3>How to cite this site</h3>
      <p class="cite">“Nippon in Numbers — Japan in Numbers (2026). Figures as published by the IMF, World Bank, Statistics Bureau of Japan, Ministry of Finance, MHLW and JNTO; accessed 26 November 2026.”</p>
      <h3 class="mt">Method notes</h3>
      <ul class="notes">
        <li>GDP in US dollars uses the IMF's market exchange rates; the yen figures behind them are in the MOF trade data.</li>
        <li>Prefecture populations are the 2020 Census; national totals are the 2024 estimates, so the two do not sum exactly.</li>
        <li>The pyramid's male/female split applies the national 48.7 / 51.3 ratio to each age band.</li>
        <li>“Latest releases” summarise the cited release; dates are the month the source published.</li>
      </ul>
    </article>
  </section>

  <section class="card">
    <h3>Sources</h3>
    <table class="tbl">
      <thead><tr><th>Source</th><th>What it covers</th><th>Site</th></tr></thead>
      <tbody>${SOURCES.map((s) => `<tr><td><b>${s.name}</b></td><td>${s.covers}</td><td>${s.url}</td></tr>`).join("")}</tbody>
    </table>
    <p class="card-sub">This site is an independent presentation of public statistics. It is not affiliated with the Statistics Bureau of Japan or any government body.</p>
  </section>`;
}
