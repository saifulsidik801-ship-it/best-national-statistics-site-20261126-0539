// charts.js — small canvas chart primitives, written for this site.
// No library: every chart below is drawn with the 2D canvas API so the
// first load stays tiny and every pixel is ours.

const INK = "#1a2332";
const MUTED = "#5c6675";
const GRID = "#e3ddd2";
const RED = "#c73e2e";
const NAVY = "#1f3a5f";
const TEAL = "#2a7f6f";
const GOLD = "#b98a2f";
const LIGHT_RED = "#e8a49b";
const LIGHT_NAVY = "#7d94b5";

function setup(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = heightCss;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.round(h * dpr);
  canvas.style.height = h + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.font = "12px system-ui, -apple-system, 'Segoe UI', sans-serif";
  return { ctx, w, h };
}

function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const m = n <= 1 ? 1 : n <= 1.5 ? 1.5 : n <= 2 ? 2 : n <= 3 ? 3 : n <= 4 ? 4 : n <= 5 ? 5 : n <= 6 ? 6 : n <= 8 ? 8 : 10;
  return m * p;
}

function drawAxes(ctx, box, yMin, yMax, yLabel) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = yMin + ((yMax - yMin) * i) / steps;
    const y = box.y + box.h - (box.h * i) / steps;
    ctx.beginPath();
    ctx.moveTo(box.x, y);
    ctx.lineTo(box.x + box.w, y);
    ctx.stroke();
    ctx.fillText(yLabel(v), box.x - 8, y);
  }
}

// Vertical bars with value labels on top. Handles negative values with a
// zero baseline drawn through the chart.
export function barChart(canvas, rows, opts) {
  const { ctx, w, h } = setup(canvas, opts.height || 260);
  const padL = 46, padR = 10, padT = 22, padB = 26;
  const box = { x: padL, y: padT, w: w - padL - padR, h: h - padT - padB };
  const vals = rows.map((r) => r.value);
  const hi = Math.max(...vals);
  const lo = Math.min(0, ...vals);
  const yMax = niceMax(hi * 1.05);
  const yMin = lo < 0 ? -niceMax(Math.abs(lo) * 1.05) : 0;
  drawAxes(ctx, box, yMin, yMax, (v) => opts.yfmt(v));
  const yOf = (v) => box.y + box.h - ((v - yMin) / (yMax - yMin)) * box.h;
  // zero baseline, slightly stronger than the gridlines
  ctx.strokeStyle = "#c9c2b4";
  ctx.beginPath();
  ctx.moveTo(box.x, yOf(0));
  ctx.lineTo(box.x + box.w, yOf(0));
  ctx.stroke();
  const slot = box.w / rows.length;
  const bw = Math.min(34, slot * 0.62);
  // In a narrow card the value labels of neighbouring bars collide (all
  // bars nearly the same height, so the labels sit on one line). When the
  // slots are crowded, label only the first, last, highest and lowest bars
  // — the year labels below still show every bar.
  const maxV = Math.max(...vals), minV = Math.min(...vals);
  const crowded = slot < 36;
  const showVal = (r, i) => !crowded || i === 0 || i === rows.length - 1 || r.value === maxV || r.value === minV;
  rows.forEach((r, i) => {
    const x = box.x + slot * i + (slot - bw) / 2;
    const top = yOf(Math.max(0, r.value));
    const bottom = yOf(Math.min(0, r.value));
    ctx.fillStyle = r.color || (r.value < 0 ? RED : NAVY);
    ctx.beginPath();
    ctx.roundRect(x, top, bw, Math.max(1, bottom - top), [3, 3, 3, 3]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.font = "600 11px system-ui, sans-serif";
    if (showVal(r, i)) {
      if (r.value >= 0) {
        ctx.textBaseline = "bottom";
        ctx.fillText(opts.vfmt(r.value), x + bw / 2, top - 4);
      } else {
        ctx.textBaseline = "top";
        ctx.fillText(opts.vfmt(r.value), x + bw / 2, bottom + 4);
      }
    }
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillStyle = MUTED;
    ctx.textBaseline = "top";
    ctx.fillText(r.label, x + bw / 2, box.y + box.h + 6);
  });
}

// Line chart with dots and an area fill.
export function lineChart(canvas, rows, opts) {
  const { ctx, w, h } = setup(canvas, opts.height || 260);
  const padL = 46, padR = 14, padT = 22, padB = 26;
  const box = { x: padL, y: padT, w: w - padL - padR, h: h - padT - padB };
  const vals = rows.map((r) => r.value);
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const span = hi - lo || 1;
  // Tight, all-positive series (e.g. population 124–127m) get a zoomed axis
  // so the trend is visible; anything touching zero starts at zero.
  let max, min;
  if (lo >= 0 && span / hi < 0.2) {
    max = hi + span * 0.25;
    min = lo - span * 0.25;
  } else {
    max = hi + span * 0.12;
    min = Math.min(0, lo - span * 0.12);
  }
  const yOf = (v) => box.y + box.h - ((v - min) / (max - min)) * box.h;
  const xOf = (i) => box.x + (box.w * i) / (rows.length - 1);
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let i = 0; i <= 4; i++) {
    const v = min + ((max - min) * i) / 4;
    const y = yOf(v);
    ctx.beginPath();
    ctx.moveTo(box.x, y);
    ctx.lineTo(box.x + box.w, y);
    ctx.stroke();
    ctx.fillText(opts.yfmt(v), box.x - 8, y);
  }
  // area
  ctx.beginPath();
  ctx.moveTo(xOf(0), yOf(rows[0].value));
  rows.forEach((r, i) => ctx.lineTo(xOf(i), yOf(r.value)));
  ctx.lineTo(xOf(rows.length - 1), box.y + box.h);
  ctx.lineTo(xOf(0), box.y + box.h);
  ctx.closePath();
  ctx.fillStyle = "rgba(31,58,95,0.08)";
  ctx.fill();
  // line
  ctx.beginPath();
  rows.forEach((r, i) => (i === 0 ? ctx.moveTo(xOf(i), yOf(r.value)) : ctx.lineTo(xOf(i), yOf(r.value))));
  ctx.strokeStyle = opts.color || NAVY;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.stroke();
  // dots + labels (edge labels align inward so none clips off-canvas)
  // In a narrow card the value labels of neighbouring points collide (a
  // tight series like population 124–127m puts them all on one line).
  // When the slots are crowded, label only the first, last, highest and
  // lowest points — the axis labels below still show every year.
  const slotW = rows.length > 1 ? box.w / (rows.length - 1) : box.w;
  const crowdedLine = slotW < 48;
  const maxV = Math.max(...vals), minV = Math.min(...vals);
  const showLineVal = (r, i) => !crowdedLine || i === 0 || i === rows.length - 1 || r.value === maxV || r.value === minV;
  rows.forEach((r, i) => {
    ctx.beginPath();
    ctx.arc(xOf(i), yOf(r.value), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.strokeStyle = opts.color || NAVY;
    ctx.lineWidth = 2;
    ctx.stroke();
    if (showLineVal(r, i)) {
      ctx.fillStyle = INK;
      ctx.textAlign = i === 0 ? "left" : i === rows.length - 1 ? "right" : "center";
      ctx.textBaseline = "bottom";
      ctx.font = "600 11px system-ui, sans-serif";
      ctx.fillText(opts.vfmt(r.value), xOf(i), yOf(r.value) - 8);
    }
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillStyle = MUTED;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(r.label, xOf(i), box.y + box.h + 6);
  });
}

// Donut with centre total and a legend drawn beside it in HTML.
export function donutChart(canvas, slices, opts) {
  const { ctx, w, h } = setup(canvas, opts.height || 240);
  const cx = w / 2, cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const inner = r * 0.62;
  let a = -Math.PI / 2;
  slices.forEach((s) => {
    const sweep = (s.share / 100) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    a += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = "#fffdf8";
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "700 22px Georgia, serif";
  ctx.fillText(opts.center, cx, cy - 8);
  ctx.font = "12px system-ui, sans-serif";
  ctx.fillStyle = MUTED;
  ctx.fillText(opts.centerSub, cx, cy + 14);
}

// Population pyramid: male bars left, female right, centre labels.
export function pyramidChart(canvas, groups, opts) {
  const { ctx, w, h } = setup(canvas, opts.height || 420);
  const padT = 8, padB = 22, mid = w / 2;
  const rowH = (h - padT - padB) / groups.length;
  const max = Math.max(...groups.map((g) => Math.max(g.male, g.female)));
  ctx.font = "600 11px system-ui, sans-serif";
  groups.forEach((g, i) => {
    const y = padT + i * rowH + 2;
    const bh = rowH - 4;
    const mw = ((mid - 34) * g.male) / max;
    const fw = ((mid - 34) * g.female) / max;
    ctx.fillStyle = NAVY;
    ctx.fillRect(mid - 30 - mw, y, mw, bh);
    ctx.fillStyle = RED;
    ctx.fillRect(mid + 30, y, fw, bh);
    ctx.fillStyle = MUTED;
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(g.group, mid, y + bh / 2);
    // Value labels sit INSIDE the bars (white) so the widest bars never
    // push them off the canvas edge.
    ctx.fillStyle = "#fff";
    ctx.font = "600 10.5px system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText((g.male / 1000).toFixed(1) + "m", mid - 34, y + bh / 2);
    ctx.textAlign = "left";
    ctx.fillText((g.female / 1000).toFixed(1) + "m", mid + 34, y + bh / 2);
  });
  ctx.fillStyle = MUTED;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("Male", mid - (mid - 34) / 2, h - 16);
  ctx.fillText("Female", mid + (mid - 34) / 2, h - 16);
}

// Horizontal bars for rankings.
export function hbarChart(canvas, rows, opts) {
  const { ctx, w, h } = setup(canvas, opts.height || 300);
  const padL = opts.padL || 92, padR = 56, padT = 6, padB = 6;
  const box = { x: padL, y: padT, w: w - padL - padR, h: h - padT - padB };
  const max = Math.max(...rows.map((r) => r.value));
  const rowH = box.h / rows.length;
  rows.forEach((r, i) => {
    const y = box.y + i * rowH + 4;
    const bh = rowH - 8;
    const bw = (box.w * r.value) / max;
    ctx.fillStyle = MUTED;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillText(r.label, box.x - 8, y + bh / 2);
    ctx.fillStyle = r.color || NAVY;
    ctx.beginPath();
    ctx.roundRect(box.x, y, Math.max(2, bw), bh, [0, 3, 3, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.font = "600 12px system-ui, sans-serif";
    ctx.fillText(opts.vfmt(r.value), box.x + bw + 6, y + bh / 2);
  });
}

// Compare tool: two prefectures, four metrics, two bars per metric.
// Linear scale, honest and dramatic — when one side is 100x the other its
// bar is a sliver, and the value label next to it carries the truth.
// The fourth metric, share of Japan's people, comes in as opts.shareA /
// opts.shareB (percent of all 47 prefectures' 2020 Census population).
export function versusBars(canvas, a, b, opts) {
  const { ctx, w, h } = setup(canvas, opts.height || 228);
  const groups = [
    { label: "Population", av: a.pop, bv: b.pop, fmt: (v) => v.toFixed(3) + "m" },
    { label: "Density — people / km²", av: a.density, bv: b.density, fmt: (v) => v.toLocaleString("en-US") },
    { label: "Land area — km² (derived)", av: opts.areaA, bv: opts.areaB, fmt: (v) => Math.round(v).toLocaleString("en-US") },
    { label: "Share of Japan's people", av: opts.shareA, bv: opts.shareB, fmt: (v) => v.toFixed(2) + "%" }
  ];
  const padL = 14, padR = 14, padT = 6;
  const boxW = w - padL - padR;
  const groupH = (h - padT - 6) / groups.length;
  const barH = 17, gap = 5;
  ctx.font = "600 12px system-ui, sans-serif";
  groups.forEach((g, i) => {
    const y0 = padT + i * groupH;
    const max = Math.max(g.av, g.bv);
    // metric label with both values
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(g.label, padL, y0 + 13);
    ctx.fillStyle = MUTED;
    ctx.font = "12px system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(g.fmt(g.av) + "  vs  " + g.fmt(g.bv), padL + boxW, y0 + 13);
    ctx.font = "600 12px system-ui, sans-serif";
    // A bar (vermilion) then B bar (navy)
    const yA = y0 + 20, yB = yA + barH + gap;
    const wA = Math.max(4, (boxW * g.av) / max);
    const wB = Math.max(4, (boxW * g.bv) / max);
    ctx.fillStyle = RED;
    ctx.beginPath();
    ctx.roundRect(padL, yA, wA, barH, [0, 3, 3, 0]);
    ctx.fill();
    ctx.fillStyle = NAVY;
    ctx.beginPath();
    ctx.roundRect(padL, yB, wB, barH, [0, 3, 3, 0]);
    ctx.fill();
    // value labels just past each bar (inside if the bar is long enough)
    ctx.font = "600 11.5px system-ui, sans-serif";
    ctx.textBaseline = "middle";
    const lab = (val, bw, y) => {
      const txt = g.fmt(val);
      const tw = ctx.measureText(txt).width;
      if (bw > tw + 16) {
        ctx.fillStyle = "#fff";
        ctx.textAlign = "right";
        ctx.fillText(txt, padL + bw - 8, y + barH / 2);
      } else {
        ctx.fillStyle = INK;
        ctx.textAlign = "left";
        ctx.fillText(txt, padL + bw + 6, y + barH / 2);
      }
    };
    lab(g.av, wA, yA);
    lab(g.bv, wB, yB);
    ctx.font = "600 12px system-ui, sans-serif";
  });
}

// Japan at a glance — a schematic dot map of all 47 prefectures.
// Each dot sits at its prefecture's capital (positions from data.js,
// derived from real latitude/longitude, so relative placement is true);
// dot size is population, colour is density. No coastlines are drawn:
// a schematic dot map cannot look "wrong" the way a hand-drawn coastline
// can, and the page says plainly that it is schematic. The legend and the
// densest/sparsest notes live in HTML beside the canvas.
export function japanMap(canvas, prefectures, positions, opts) {
  const { ctx, w, h } = setup(canvas, opts.height || 440);
  // View window in map units: x -4..86, y 6..98 — uniform scale, centred.
  const s = Math.min(w / 90, h / 92);
  const ox = (w - 90 * s) / 2, oy = (h - 92 * s) / 2;
  const X = (u) => ox + (u + 4) * s;
  const Y = (v) => oy + (v - 6) * s;
  // Faint lat/long grid, every 10 units.
  ctx.strokeStyle = "#ece6da";
  ctx.lineWidth = 1;
  for (let u = 0; u <= 90; u += 10) {
    ctx.beginPath(); ctx.moveTo(X(u - 4), Y(6)); ctx.lineTo(X(u - 4), Y(98)); ctx.stroke();
  }
  for (let v = 10; v <= 90; v += 10) {
    ctx.beginPath(); ctx.moveTo(X(-4), Y(v)); ctx.lineTo(X(86), Y(v)); ctx.stroke();
  }
  const tierColor = (d) => d >= 3000 ? RED : d >= 1000 ? NAVY : d >= 300 ? TEAL : "#8fa3bd";
  // Only five labels: the Kanto cluster (Tokyo, Kanagawa, Chiba, Saitama)
  // and Kansai (Osaka, Hyogo, Nara, Kyoto) pack dots ~1 unit apart, so
  // labelling every big city would stack text on text.
  const labelled = new Set(["Tokyo", "Hokkaido", "Okinawa", "Aichi", "Fukuoka"]);
  prefectures.forEach((p) => {
    const pos = positions[p.name];
    if (!pos) return;
    const r = 2.5 + Math.sqrt(p.pop) * 1.6;
    ctx.beginPath();
    ctx.arc(X(pos[0]), Y(pos[1]), r, 0, Math.PI * 2);
    ctx.fillStyle = tierColor(p.density);
    ctx.fill();
    ctx.strokeStyle = "#fffdf8";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    if (labelled.has(p.name)) {
      ctx.fillStyle = INK;
      ctx.font = "600 12px system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      const lx = X(pos[0]) + r + 5;
      const ly = Y(pos[1]);
      // Hokkaido's label goes left (it sits at the map's right edge).
      if (p.name === "Hokkaido") {
        ctx.textAlign = "right";
        ctx.fillText(p.name, X(pos[0]) - r - 5, ly);
      } else {
        ctx.fillText(p.name, lx, ly);
      }
    }
  });
  // Island names, light caps, placed clear of the dots.
  ctx.fillStyle = MUTED;
  ctx.font = "700 11px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("H O K K A I D O", X(62), Y(7));
  ctx.fillText("H O N S H U", X(46), Y(52));
  ctx.fillText("S H I K O K U", X(36), Y(82));
  ctx.fillText("K Y U S H U", X(30), Y(88));
}

export { INK, MUTED, RED, NAVY, TEAL, GOLD, LIGHT_RED, LIGHT_NAVY };
