// app.js — router, chart wiring, the prefecture explorer and the Compare tool.
// Hash routes: #/ (overview), #/economy, #/people, #/regions, #/compare,
// #/data. Every nav link, sort header, search box, filter and compare
// selector on the site works.

import {
  GDP_SERIES, POP_SERIES, AGE_STRUCTURE, PYRAMID, SECTORS,
  PRICES, TRADE_2024, PREFECTURES, REGIONS, MAP_POS, PREF_TOTAL_POP, prefectureArea
} from "./data.js";
import { renderOverview, renderEconomy, renderPeople, renderRegions, renderCompare, renderData } from "./views.js";
import { barChart, lineChart, donutChart, pyramidChart, hbarChart, versusBars, japanMap, NAVY, RED, TEAL, GOLD } from "./charts.js";

const ROUTES = {
  "": { title: "Overview", render: renderOverview },
  economy: { title: "Economy", render: renderEconomy },
  people: { title: "People & Society", render: renderPeople },
  regions: { title: "Regions & Prefectures", render: renderRegions },
  compare: { title: "Compare Prefectures", render: renderCompare },
  data: { title: "Data & Sources", render: renderData }
};

// Capture mode (?shot=overview|economy|people|regions|compare): staging for
// the screenshots. Inert for normal browsing — without the query param
// nothing below runs. The header is sticky, so every shot is framed from
// scroll position 0 or from a scroll-margin-top target: the masthead stays
// in frame in all four shots.
const SHOT = new URLSearchParams(location.search).get("shot");

const main = document.getElementById("page");
const navLinks = [...document.querySelectorAll(".nav-link")];

function drawCharts(route) {
  const q = (sel) => document.querySelector(sel);
  if (route === "") {
    const ovH = SHOT === "overview" ? 180 : 250;
    barChart(q("#ch-gdp"), GDP_SERIES.map((g) => ({ label: String(g.year).slice(2), value: g.gdp, color: g.year === 2024 ? RED : NAVY })), { height: ovH, yfmt: (v) => "$" + (Number.isInteger(v) ? v : v.toFixed(1)) + "tr", vfmt: (v) => "$" + v.toFixed(2) });
    lineChart(q("#ch-pop"), POP_SERIES.map((p) => ({ label: String(p.year).slice(2), value: p.pop })), { height: ovH, yfmt: (v) => v.toFixed(0) + "m", vfmt: (v) => v.toFixed(2), color: TEAL });
    barChart(q("#ch-growth-ov"), GDP_SERIES.map((g) => ({ label: String(g.year).slice(2), value: g.growth, color: g.growth < 0 ? RED : TEAL })), { height: ovH, yfmt: (v) => v.toFixed(0) + "%", vfmt: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%" });
  }
  if (route === "economy") {
    const ecH = SHOT === "economy" ? 145 : 210;
    donutChart(q("#ch-sectors"), SECTORS, { height: ecH, center: "71.5%", centerSub: "services" });
    hbarChart(q("#ch-exports"), TRADE_2024.topExports.map((t) => ({ label: t.name.replace("Machinery & equipment", "Machinery & equip.").replace("Electrical machinery", "Electrical mach."), value: t.value, color: t.name === "Motor vehicles" ? RED : NAVY })), { height: ecH, padL: 118, vfmt: (v) => "¥" + v.toFixed(1) + "tr" });
    lineChart(q("#ch-prices"), PRICES.map((p) => ({ label: String(p.year), value: p.cpi })), { height: ecH, yfmt: (v) => v.toFixed(0) + "%", vfmt: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%", color: RED });
  }
  if (route === "people") {
    pyramidChart(q("#ch-pyramid"), PYRAMID, { height: SHOT === "people" ? 350 : 430 });
    donutChart(q("#ch-age2"), AGE_STRUCTURE.map((a) => ({ share: a.share, color: a.group.startsWith("0") ? TEAL : a.group.startsWith("15") ? NAVY : RED })), { height: 230, center: "29.3%", centerSub: "aged 65+" });
  }
  if (route === "regions") {
    hbarChart(q("#ch-regions"), REGIONS.map((r) => ({ label: r.name, value: r.pop, color: r.name === "Kanto" ? RED : NAVY })), { height: 300, vfmt: (v) => v.toFixed(2) + "m" });
    japanMap(q("#ch-japanmap"), PREFECTURES, MAP_POS, { height: SHOT === "regions" ? 440 : 440 });
    initPrefectureTable();
  }
  if (route === "compare") {
    initCompare();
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
  const summary = document.getElementById("pref-summary");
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
    // Region summary: when a region filter is on, say what the region is.
    if (reg) {
      const r = REGIONS.find((x) => x.name === reg);
      if (r) {
        summary.hidden = false;
        summary.textContent = `${r.name} — ${r.pop.toFixed(2)}m people · ${r.prefectures} prefectures · hub ${r.hub} · ${r.note} (2020 Census)`;
      }
    } else {
      summary.hidden = true;
    }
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

// ---- Compare tool: two prefecture selectors, side-by-side bars, verdict ----
function compareVerdict(a, b) {
  if (a.name === b.name) return "Same prefecture on both sides — pick two different ones to compare.";
  const areaA = prefectureArea(a), areaB = prefectureArea(b);
  const popBig = a.pop >= b.pop ? a : b;
  const popSmall = a.pop >= b.pop ? b : a;
  const popR = popBig.pop / popSmall.pop;
  const landR = prefectureArea(popBig) / prefectureArea(popSmall);
  const landPhrase = landR >= 1 ? `${landR.toFixed(1)}× the land` : `1/${Math.round(1 / landR)} of the land`;
  const denseBig = a.density >= b.density ? a : b;
  const denseSmall = a.density >= b.density ? b : a;
  const denR = denseBig.density / denseSmall.density;
  return `${popBig.name} holds ${popR.toFixed(1)}× ${popSmall.name}'s people on ${landPhrase} — ${denseBig.name} is ${denR >= 10 ? Math.round(denR) : denR.toFixed(1)}× as dense as ${denseSmall.name}.`;
}

function initCompare() {
  const selA = document.getElementById("cmp-a");
  const selB = document.getElementById("cmp-b");
  const swap = document.getElementById("cmp-swap");
  const verdict = document.getElementById("cmp-verdict");
  const legA = document.getElementById("cmp-leg-a");
  const legB = document.getElementById("cmp-leg-b");
  const headA = document.getElementById("cmp-head-a");
  const headB = document.getElementById("cmp-head-b");
  const body = document.getElementById("cmp-body");

  function render() {
    const a = PREFECTURES.find((p) => p.name === selA.value);
    const b = PREFECTURES.find((p) => p.name === selB.value);
    if (!a || !b) return;
    versusBars(document.getElementById("ch-compare"), a, b, {
      height: SHOT === "compare" ? 235 : 270,
      areaA: prefectureArea(a), areaB: prefectureArea(b),
      shareA: (a.pop / PREF_TOTAL_POP) * 100, shareB: (b.pop / PREF_TOTAL_POP) * 100
    });
    verdict.textContent = compareVerdict(a, b);
    legA.textContent = a.name;
    legB.textContent = b.name;
    headA.textContent = a.name;
    headB.textContent = b.name;
    const row = (label, va, vb) => `<tr><td><b>${label}</b></td><td>${va}</td><td>${vb}</td></tr>`;
    body.innerHTML =
      row("Region", a.region, b.region) +
      row("Capital", a.capital, b.capital) +
      row("Population (2020 Census)", a.pop.toFixed(3) + "m", b.pop.toFixed(3) + "m") +
      row("Density / km²", a.density.toLocaleString("en-US"), b.density.toLocaleString("en-US")) +
      row("Land area (km², derived)", Math.round(prefectureArea(a)).toLocaleString("en-US"), Math.round(prefectureArea(b)).toLocaleString("en-US")) +
      row("Share of Japan's people", ((a.pop / PREF_TOTAL_POP) * 100).toFixed(2) + "%", ((b.pop / PREF_TOTAL_POP) * 100).toFixed(2) + "%");
  }

  selA.addEventListener("change", render);
  selB.addEventListener("change", render);
  swap.addEventListener("click", () => {
    const v = selA.value;
    selA.value = selB.value;
    selB.value = v;
    render();
  });
  // Quick picks: one click sets both selectors and redraws everything.
  document.querySelectorAll(".quick-picks button").forEach((btn) => {
    btn.addEventListener("click", () => {
      selA.value = btn.dataset.a;
      selB.value = btn.dataset.b;
      render();
    });
  });
  render();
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

// ---- Capture staging: frame each shot with the sticky header in view,
// using the real controls so the shot proves they work. Runs after every
// render, so a resize re-render restores the same staged state.
function stageShot() {
  if (!SHOT) return;
  document.body.classList.add("shot", "shot-" + SHOT);
  if (SHOT === "regions") {
    // Strong filter demo: region "Kansai" → exactly 7 prefectures, with the
    // region summary line and the count pill both visible in the shot.
    const regionSel = document.getElementById("pref-region");
    if (regionSel) { regionSel.value = "Kansai"; regionSel.dispatchEvent(new Event("change", { bubbles: true })); }
    const card = document.getElementById("pref-explorer");
    if (card) card.scrollIntoView();
  } else {
    // Overview, Compare and People all frame from the top: the KPI row is
    // hidden in shot-people and the lede is compact in shot-overview, so
    // the section head + charts fit in one 720px frame under the header.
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
