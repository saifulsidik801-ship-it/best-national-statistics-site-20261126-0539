// app.js — router, chart wiring and the prefecture explorer.
// Hash routes: #/ (overview), #/economy, #/people, #/regions, #/data.
// Every nav link, sort header, search box and filter on the site works.

import {
  GDP_SERIES, POP_SERIES, AGE_STRUCTURE, PYRAMID, SECTORS,
  PRICES, PREFECTURES, REGIONS
} from "./data.js";
import { renderOverview, renderEconomy, renderPeople, renderRegions, renderData } from "./views.js";
import { barChart, lineChart, donutChart, pyramidChart, hbarChart, NAVY, RED, TEAL, GOLD } from "./charts.js";

const ROUTES = {
  "": { title: "Overview", render: renderOverview },
  economy: { title: "Economy", render: renderEconomy },
  people: { title: "People & Society", render: renderPeople },
  regions: { title: "Regions & Prefectures", render: renderRegions },
  data: { title: "Data & Sources", render: renderData }
};

// Capture mode (?shot=overview|economy|people|regions): staging for the
// screenshots. Inert for normal browsing — without the query param nothing
// below runs. The economy charts are drawn slightly shorter in capture mode
// so the growth bars, the sectors donut AND the prices line all fit in one
// 720px frame (measured: unscaled they span 797px).
const SHOT = new URLSearchParams(location.search).get("shot");
const sh = (h) => (SHOT === "economy" ? Math.round(h * 0.84) : h);

const main = document.getElementById("page");
const navLinks = [...document.querySelectorAll(".nav-link")];

function drawCharts(route) {
  const q = (sel) => document.querySelector(sel);
  if (route === "") {
    barChart(q("#ch-gdp"), GDP_SERIES.map((g) => ({ label: String(g.year).slice(2), value: g.gdp, color: g.year === 2024 ? RED : NAVY })), { height: 250, yfmt: (v) => "$" + (Number.isInteger(v) ? v : v.toFixed(1)) + "tr", vfmt: (v) => "$" + v.toFixed(2) });
    lineChart(q("#ch-pop"), POP_SERIES.map((p) => ({ label: String(p.year).slice(2), value: p.pop })), { height: 250, yfmt: (v) => v.toFixed(0) + "m", vfmt: (v) => v.toFixed(2), color: TEAL });
    donutChart(q("#ch-age"), AGE_STRUCTURE.map((a) => ({ share: a.share, color: a.group.startsWith("0") ? TEAL : a.group.startsWith("15") ? NAVY : RED })), { height: 230, center: "29.3%", centerSub: "aged 65+" });
  }
  if (route === "economy") {
    barChart(q("#ch-growth"), GDP_SERIES.map((g) => ({ label: String(g.year).slice(2), value: g.growth, color: g.growth < 0 ? RED : TEAL })), { height: sh(250), yfmt: (v) => v.toFixed(0) + "%", vfmt: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%" });
    donutChart(q("#ch-sectors"), SECTORS, { height: sh(230), center: "71.5%", centerSub: "services" });
    lineChart(q("#ch-prices"), PRICES.map((p) => ({ label: String(p.year), value: p.cpi })), { height: sh(250), yfmt: (v) => v.toFixed(0) + "%", vfmt: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%", color: RED });
  }
  if (route === "people") {
    pyramidChart(q("#ch-pyramid"), PYRAMID, { height: 430 });
    donutChart(q("#ch-age2"), AGE_STRUCTURE.map((a) => ({ share: a.share, color: a.group.startsWith("0") ? TEAL : a.group.startsWith("15") ? NAVY : RED })), { height: 230, center: "29.3%", centerSub: "aged 65+" });
  }
  if (route === "regions") {
    hbarChart(q("#ch-regions"), REGIONS.map((r) => ({ label: r.name, value: r.pop, color: r.name === "Kanto" ? RED : NAVY })), { height: 300, vfmt: (v) => v.toFixed(2) + "m" });
    hbarChart(q("#ch-top10"), [...PREFECTURES].sort((a, b) => b.pop - a.pop).slice(0, 10).map((p) => ({ label: p.name, value: p.pop, color: p.name === "Tokyo" ? RED : NAVY })), { height: 300, vfmt: (v) => v.toFixed(2) + "m" });
    initPrefectureTable();
  }
}

// ---- Prefecture explorer: search + region filter + sortable columns ----
let sortKey = "pop";
let sortDir = -1;

function initPrefectureTable() {
  const body = document.getElementById("pref-body");
  const search = document.getElementById("pref-search");
  const regionSel = document.getElementById("pref-region");
  const count = document.getElementById("pref-count");
  const table = document.getElementById("pref-table");

  function renderRows() {
    const q = (search.value || "").trim().toLowerCase();
    const reg = regionSel.value;
    let rows = PREFECTURES.map((p, i) => ({ ...p, rank: i + 1 }));
    if (reg) rows = rows.filter((p) => p.region === reg);
    if (q) rows = rows.filter((p) => (p.name + " " + p.region + " " + p.capital).toLowerCase().includes(q));
    const key = sortKey;
    rows.sort((a, b) => {
      const av = a[key], bv = b[key];
      return (typeof av === "string" ? av.localeCompare(bv) : av - bv) * sortDir;
    });
    body.innerHTML = rows.map((p, i) => `<tr>
      <td>${i + 1}</td><td><b>${p.name}</b></td><td>${p.region}</td><td>${p.capital}</td>
      <td class="num">${p.pop.toFixed(3)}m</td><td class="num">${p.density.toLocaleString("en-US")}</td>
    </tr>`).join("") || `<tr><td colspan="6">No prefecture matches — try another search.</td></tr>`;
    count.textContent = rows.length + (rows.length === 1 ? " prefecture" : " prefectures");
  }

  table.querySelectorAll("th[data-sort]").forEach((th) => {
    th.addEventListener("click", () => {
      const k = th.dataset.sort;
      if (sortKey === k) sortDir = -sortDir;
      else { sortKey = k; sortDir = k === "name" || k === "region" || k === "capital" ? 1 : -1; }
      table.querySelectorAll("th").forEach((t) => t.classList.remove("sorted"));
      th.classList.add("sorted");
      renderRows();
    });
  });
  search.addEventListener("input", renderRows);
  regionSel.addEventListener("change", renderRows);
  renderRows();
}

function render() {
  const hash = location.hash.replace(/^#\/?/, "");
  const route = ROUTES[hash] ? hash : "";
  const page = ROUTES[route];
  document.title = "Nippon in Numbers — " + page.title + " · Japan National Statistics";
  navLinks.forEach((a) => {
    const r = a.getAttribute("href").replace(/^#\/?/, "");
    a.classList.toggle("active", r === route);
    a.setAttribute("aria-current", r === route ? "page" : "false");
  });
  main.innerHTML = page.render();
  drawCharts(route);
  window.scrollTo(0, 0);
  stageShot();
}

// ---- Capture staging: frame the charts for the screenshot, using the real
// controls (search + sort) so the shot proves they work. Runs after every
// render, so a resize re-render restores the same staged state.
function stageShot() {
  if (!SHOT) return;
  document.body.classList.add("shot", "shot-" + SHOT);
  if (SHOT === "regions") {
    const search = document.getElementById("pref-search");
    if (search) { search.value = "a"; search.dispatchEvent(new Event("input", { bubbles: true })); }
    // Two clicks on Population: first flips to ascending, second back to
    // descending — leaving the red .sorted indicator on the column.
    const th = document.querySelector('th[data-sort="pop"]');
    if (th) { th.click(); th.click(); }
    const card = document.getElementById("pref-explorer");
    if (card) card.scrollIntoView();
  } else if (SHOT === "economy" || SHOT === "people") {
    const g = document.querySelector(".grid-2");
    if (g) g.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
window.addEventListener("resize", () => {
  clearTimeout(window.__nipponResize);
  window.__nipponResize = setTimeout(() => render(), 200);
});

render();
