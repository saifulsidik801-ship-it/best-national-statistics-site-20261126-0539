// views.js — the six pages of the site, each a function of the data.
// The router in app.js calls one per hash route and then draws its charts.
// v4: numbered sections (01–06), an Overview story lede, and the new
// Compare page — a working tool, not another chart panel.

import {
  META, HEADLINE, GDP_SERIES, POP_SERIES, AGE_STRUCTURE, PYRAMID,
  SECTORS, TRADE_2024, PRICES, ECONOMY_FACTS, SOCIETY, PREFECTURES,
  REGIONS, RELEASES, SOURCES, prefectureArea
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

// Visible sources strip: every section that carries figures names its
// sources in one line at its foot, with a link to the full citations page.
function srcStrip(text) {
  return `<p class="src-strip">Sources on this page: ${text} · <a href="#/data">Full citations &amp; methods →</a></p>`;
}

function sectionHead(num, section, title, blurb) {
  return `<header class="sec-head"><p class="kicker"><span class="sec-num">${num}</span> — ${section}</p><h2>${title}</h2><p class="sec-blurb">${blurb}</p></header>`;
}

// ---------------- Overview ----------------
export function renderOverview() {
  const top10 = [...PREFECTURES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  return `
  <section class="lede-strip">
    <p class="kicker"><span class="sec-num">01</span> — Overview · National Statistics · Updated ${META.updated}</p>
    <h1>The world&rsquo;s oldest country is shrinking.</h1>
    <p class="lede-sub">Fourteen straight years of population decline — and yet a record crowd is arriving. The numbers behind the paradox, every one with its source and year.</p>
    <div class="story-nums">
      <div class="story-num"><b>14</b><span>straight years of population decline</span></div>
      <div class="story-num"><b>29.3%</b><span>aged 65+ — the oldest on Earth</span></div>
      <div class="story-num"><b>36.87m</b><span>visitors in 2024 — an all-time record</span></div>
    </div>
    <p class="lede-links"><a href="#/economy">The economy →</a><a href="#/people">The people →</a><a href="#/regions">All 47 prefectures →</a><a href="#/compare">Compare two prefectures →</a></p>
  </section>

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
    <article class="card chart-card">
      <h3>Real GDP growth — % per year</h3>
      <p class="card-sub">The pandemic crash (−4.2% in 2020), the rebound, then a flat 2024.</p>
      <canvas id="ch-growth-ov" data-chart="growth"></canvas>
      ${srcLine("IMF World Economic Outlook, October 2025 · 2015–2024")}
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
  </section>

  ${srcStrip("IMF WEO Oct 2025 · World Bank WDI · Statistics Bureau of Japan · JNTO · MHLW · UNDP HDR 2025")}`;
}

// ---------------- Economy ----------------
export function renderEconomy() {
  return `
  ${sectionHead("02", "Economy", "The economy: big, rich, and shrinking in dollars",
    "Nominal GDP fell in dollar terms as the yen slid — but in yen, Japan's economy kept growing. Unemployment stayed at 2.5%, prices rose 2.7% in 2024, exports hit $921 billion, and public debt stands at 236.7% of GDP — the highest among advanced economies.")}
  <section class="kpi-grid">
    ${kpiCard(HEADLINE[1])}${kpiCard(HEADLINE[2])}${kpiCard(HEADLINE[3])}${kpiCard(HEADLINE[4])}
    <article class="kpi"><p class="kpi-label">GDP per capita</p><p class="kpi-value">$32,481</p><p class="kpi-sub">2024 · IMF</p><p class="kpi-change"><span class="arrow">—</span> Behind Korea ($33,121) for the first time</p><p class="kpi-src">Source: IMF WEO Oct 2025</p></article>
    <article class="kpi"><p class="kpi-label">Trade balance</p><p class="kpi-value">−¥5.5tr</p><p class="kpi-sub">2024 deficit</p><p class="kpi-change"><span class="arrow">▼</span> Exports ¥107.1tr · Imports ¥112.6tr</p><p class="kpi-src">Source: Ministry of Finance</p></article>
  </section>

  <section class="grid-3" id="econ-charts">
    <article class="card chart-card">
      <h3>What Japan makes — share of GDP, 2023</h3>
      <p class="card-sub">Services dominate; industry is still nearly a third — unusually high for a rich country.</p>
      <div class="donut-wrap"><canvas id="ch-sectors" data-chart="sectors"></canvas>
        <ul class="legend">${SECTORS.map((s) => `<li><span class="sw" style="background:${s.color}"></span><b>${s.name} — ${s.share}%</b><br><span class="legend-note">${s.detail}</span></li>`).join("")}</ul>
      </div>
      ${srcLine("World Bank WDI, 2023")}
    </article>
    <article class="card chart-card">
      <h3>What Japan sells — top exports, ¥tr, 2024</h3>
      <p class="card-sub">Cars alone are worth more than chemicals and steel combined.</p>
      <canvas id="ch-exports" data-chart="exports"></canvas>
      ${srcLine("Ministry of Finance, Trade Statistics of Japan 2024")}
    </article>
    <article class="card chart-card">
      <h3>Prices &amp; jobs — CPI inflation, %</h3>
      <p class="card-sub">Two decades of deflation ended: prices rose 3.3% in 2023 while jobs stayed full.</p>
      <canvas id="ch-prices" data-chart="prices"></canvas>
      ${srcLine("Statistics Bureau of Japan · 2020–2024")}
    </article>
  </section>

  <section class="card" id="econ-trade">
    <h3>Trade &amp; debt — who buys, what Japan owes</h3>
    <p class="card-sub">Exports of goods and services reached $921 billion in 2024 (World Bank) — goods alone were $707 billion. The debt story sits beside the trade story: the world's largest debt pile, and the world's 8th largest exporter.</p>
    <div class="trade-grid">
      <div>
        <h4>Top buyers of Japanese goods</h4>
        <table class="tbl">
          <thead><tr><th>Partner</th><th class="num">Share</th><th>Flow</th></tr></thead>
          <tbody>${TRADE_2024.partners.map((p) => `<tr><td><b>${p.name}</b></td><td class="num">${p.share.toFixed(1)}%</td><td>${p.flow}</td></tr>`).join("")}</tbody>
        </table>
      </div>
      <div class="trade-facts">
        <div class="fact-chip"><b>236.7%</b><span>public debt / GDP, 2024 — IMF, highest among advanced economies</span></div>
        <div class="fact-chip"><b>$921bn</b><span>exports of goods &amp; services, 2024 — World Bank, 8th in the world</span></div>
        <div class="fact-chip"><b>0.925</b><span>Human Development Index, 2023 — UNDP, rank 23 of 193</span></div>
        <div class="fact-chip"><b>−¥5.5tr</b><span>trade balance, 2024 — imports ¥112.6tr beat exports ¥107.1tr</span></div>
      </div>
    </div>
    <p class="partners-line">Top buyers of Japanese goods, 2024: United States 20.0% · China 17.5% · South Korea 7.0% · Taiwan 6.0% · Hong Kong 4.3% · Thailand 4.0%.</p>
    ${srcLine("Ministry of Finance, Trade Statistics of Japan 2024 · IMF Global Debt Database · World Bank WDI · UNDP HDR 2025")}
  </section>

  <section class="grid-3 facts-strip">
    ${ECONOMY_FACTS.map((f) => `<div class="fact-card"><p class="fact-lab2">${f.label}</p><p class="fact-val">${f.value}</p><p class="fact-meta">${f.year} · ${f.source}</p></div>`).join("")}
  </section>

  ${srcStrip("IMF WEO Oct 2025 &amp; Global Debt Database · World Bank WDI · Statistics Bureau of Japan · Ministry of Finance · UNDP HDR 2025 · Bank of Japan · Tokyo Stock Exchange")}`;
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
  ${sectionHead("03", "People & Society", "An old country getting older",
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
      <div class="donut-wrap"><div class="donut-only"><canvas id="ch-age2" data-chart="age"></canvas></div>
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
      <p class="card-note">Barely two working-age people support each senior: 100 workers carry ${depAll} dependants, ${depOld} of them aged 65+. The burden grows as the 70–74 bulge ages past retirement.</p>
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
  return `
  ${sectionHead("04", "Regions", "47 prefectures, 8 regions, one crowded coast",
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

  <section class="card" id="map-card">
    <h3>Japan at a glance — every prefecture, sized by people, coloured by density</h3>
    <p class="card-sub">A schematic dot map: each dot sits at its prefecture's capital, in its true relative position. Big dot = many people; red dot = crowded. Okinawa is drawn closer than its true distance, about 1,500 km south-west of Kyushu.</p>
    <div class="map-wrap">
      <canvas id="ch-japanmap" data-chart="japanmap"></canvas>
      <div class="map-side">
        <h4>Density — people per km²</h4>
        <ul class="legend">
          <li><span class="sw" style="background:#c73e2e"></span><b>≥ 3,000</b> — Tokyo, Osaka, Kanagawa</li>
          <li><span class="sw" style="background:#1f3a5f"></span><b>1,000–3,000</b> — Aichi, Saitama, Chiba, Fukuoka</li>
          <li><span class="sw" style="background:#2a7f6f"></span><b>300–1,000</b> — most of the country</li>
          <li><span class="sw" style="background:#8fa3bd"></span><b>&lt; 300</b> — Hokkaido, Tohoku, Shikoku's hills</li>
        </ul>
        <p class="map-note"><b>Densest:</b> Tokyo 6,422/km². <b>Sparsest:</b> Hokkaido 63/km² — one prefecture, one-fifth of the land, 4% of the people.</p>
        <p class="map-note"><b>Most people:</b> Tokyo 14.05m. <b>Fewest:</b> Tottori 0.55m. The three big metros — Tokyo, Osaka, Nagoya — hold a third of Japan.</p>
        <p class="map-note"><b>How to read it:</b> dot size is population — Tokyo's dot holds 25× Tottori's people. Colour is density, not size: pale Hokkaido's dot is nearly as big as red Osaka's, but 74× less crowded.</p>
      </div>
    </div>
    ${srcLine("Statistics Bureau of Japan, 2020 Census · dot positions from prefectural capitals")}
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
    <p id="pref-summary" class="region-summary" hidden></p>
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

// ---------------- Compare ----------------
export function renderCompare() {
  const opts = (sel) => PREFECTURES.map((p) => `<option value="${p.name}"${p.name === sel ? " selected" : ""}>${p.name}</option>`).join("");
  return `
  ${sectionHead("05", "Compare", "Two prefectures, head to head",
    "Pick any two of the 47 prefectures. Population, density and land area, side by side — the bars and the verdict update the moment you change a pick.")}
  <section class="card" id="cmp-tool">
    <h3>Compare prefectures</h3>
    <p class="card-sub">Both selectors work — change either one and the whole comparison redraws. Populations are the 2020 Census.</p>
    <div class="cmp-controls">
      <label class="cmp-pick"><span class="cmp-tag cmp-a">A</span>
        <select id="cmp-a" aria-label="First prefecture">${opts("Tokyo")}</select>
      </label>
      <button id="cmp-swap" type="button" title="Swap the two prefectures">⇄ Swap</button>
      <label class="cmp-pick"><span class="cmp-tag cmp-b">B</span>
        <select id="cmp-b" aria-label="Second prefecture">${opts("Hokkaido")}</select>
      </label>
    </div>
    <p class="cmp-legend"><span class="sw" style="background:#c73e2e"></span><b id="cmp-leg-a">Tokyo</b><span class="cmp-vs">vs</span><span class="sw" style="background:#1f3a5f"></span><b id="cmp-leg-b">Hokkaido</b></p>
    <canvas id="ch-compare" data-chart="compare"></canvas>
    <p id="cmp-verdict" class="verdict"></p>
    <div class="quick-picks">
      <span>Try a pair:</span>
      <button type="button" data-a="Tokyo" data-b="Osaka">Tokyo vs Osaka</button>
      <button type="button" data-a="Kyoto" data-b="Nara">Kyoto vs Nara</button>
      <button type="button" data-a="Hokkaido" data-b="Okinawa">Hokkaido vs Okinawa</button>
    </div>
    ${srcLine("Statistics Bureau of Japan, 2020 Census · area derived from population ÷ density · share = prefecture ÷ all 47 prefectures' population")}
  </section>

  <section class="card" id="cmp-table-card">
    <h3>The two prefectures, figure by figure</h3>
    <table class="tbl" id="cmp-table">
      <thead><tr><th></th><th id="cmp-head-a">Tokyo</th><th id="cmp-head-b">Hokkaido</th></tr></thead>
      <tbody id="cmp-body"></tbody>
    </table>
    ${srcLine("Statistics Bureau of Japan, 2020 Census")}
  </section>`;
}

// ---------------- Data & sources ----------------
export function renderData() {
  return `
  ${sectionHead("06", "Sources", "Every figure, its source, its year",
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
        <li>The Regions map is a schematic dot map: each dot sits at its prefecture's capital (longitude/latitude, true relative position); dot size is population, colour is density. Okinawa is drawn closer than its true distance.</li>
        <li>Compare's “share of Japan's people” divides a prefecture's 2020 Census population by the 126.146 million summed across all 47 prefectures.</li>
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
