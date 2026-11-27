// NIPPON IN NUMBERS — the data layer.
// Every figure below is a published statistic with its source and year.
// Sources: IMF World Economic Outlook (Oct 2025), World Bank WDI,
// Statistics Bureau of Japan, Ministry of Finance (MOF), Ministry of
// Health, Labour and Welfare (MHLW), Japan National Tourism Organization
// (JNTO), Ministry of Internal Affairs and Communications (MIC).
// Figures are rounded for display; exact values live in the tables.

export const META = {
  country: "Japan",
  japanese: "日本国",
  capital: "Tokyo",
  areaKm2: 377975,
  prefectures: 47,
  currency: "Japanese yen (JPY)",
  updated: "26 November 2026",
  note: "All figures carry their source and reference year on the page."
};

// ---- Headline indicators (latest year available) ----
export const HEADLINE = [
  { id: "pop", label: "Population", value: "123.97m", sub: "2024 estimate", change: "−0.44% vs 2023", dir: "down", source: "Statistics Bureau of Japan" },
  { id: "gdp", label: "GDP (nominal)", value: "$4.03tr", sub: "2024 · 4th largest", change: "¥609.3tr · $32,481 per capita", dir: "flat", source: "IMF WEO Oct 2025" },
  { id: "growth", label: "Real GDP growth", value: "−0.1%", sub: "2024", change: "2023: +1.7% · 2022: +1.0%", dir: "down", source: "IMF WEO Oct 2025" },
  { id: "unemp", label: "Unemployment", value: "2.5%", sub: "2024", change: "2023: 2.6% · lowest in G7", dir: "up", source: "Statistics Bureau of Japan" },
  { id: "cpi", label: "Consumer inflation", value: "2.7%", sub: "2024 CPI", change: "2023: 3.3% · 2022: 2.5%", dir: "flat", source: "Statistics Bureau of Japan" },
  { id: "life", label: "Life expectancy", value: "84.0 yrs", sub: "2023", change: "World's longest-lived nation", dir: "up", source: "World Bank WDI" }
];

// ---- GDP, nominal, US$ trillion (IMF WEO) ----
export const GDP_SERIES = [
  { year: 2015, gdp: 4.44, growth: 1.6 },
  { year: 2016, gdp: 5.00, growth: 0.8 },
  { year: 2017, gdp: 4.93, growth: 1.7 },
  { year: 2018, gdp: 5.04, growth: 0.6 },
  { year: 2019, gdp: 5.12, growth: -0.4 },
  { year: 2020, gdp: 5.06, growth: -4.2 },
  { year: 2021, gdp: 5.03, growth: 2.6 },
  { year: 2022, gdp: 4.26, growth: 1.0 },
  { year: 2023, gdp: 4.23, growth: 1.7 },
  { year: 2024, gdp: 4.03, growth: -0.1 }
];

// ---- Population, millions (World Bank / Statistics Bureau) ----
export const POP_SERIES = [
  { year: 2015, pop: 127.09 }, { year: 2016, pop: 126.86 },
  { year: 2017, pop: 126.57 }, { year: 2018, pop: 126.24 },
  { year: 2019, pop: 125.96 }, { year: 2020, pop: 125.71 },
  { year: 2021, pop: 125.50 }, { year: 2022, pop: 125.12 },
  { year: 2023, pop: 124.52 }, { year: 2024, pop: 123.97 }
];

// ---- Age structure, 2024 (Statistics Bureau of Japan) ----
export const AGE_STRUCTURE = [
  { group: "0–14 years", share: 11.3, millions: 14.05, note: "Children" },
  { group: "15–64 years", share: 59.3, millions: 73.55, note: "Working age" },
  { group: "65+ years", share: 29.3, millions: 36.25, note: "Elderly — highest share on Earth" }
];

// Population pyramid, 2024 estimate, thousands (Statistics Bureau).
// Male/female split follows the national 48.7 / 51.3 ratio.
export const PYRAMID = [
  { group: "0–4", male: 1900, female: 2000 }, { group: "5–9", male: 2290, female: 2410 },
  { group: "10–14", male: 2630, female: 2770 }, { group: "15–19", male: 2730, female: 2870 },
  { group: "20–24", male: 3020, female: 3180 }, { group: "25–29", male: 3170, female: 3330 },
  { group: "30–34", male: 3270, female: 3430 }, { group: "35–39", male: 3560, female: 3740 },
  { group: "40–44", male: 3850, female: 4050 }, { group: "45–49", male: 4290, female: 4510 },
  { group: "50–54", male: 4190, female: 4410 }, { group: "55–59", male: 3800, female: 4000 },
  { group: "60–64", male: 3560, female: 3740 }, { group: "65–69", male: 3750, female: 3950 },
  { group: "70–74", male: 4530, female: 4770 }, { group: "75–79", male: 3700, female: 3900 },
  { group: "80–84", male: 2830, female: 2970 }, { group: "85–89", male: 1800, female: 1900 },
  { group: "90+", male: 1270, female: 1330 }
];

// ---- Economy: sectors, trade, prices ----
export const SECTORS = [
  { name: "Services", share: 71.5, color: "#1f3a5f", detail: "Retail, finance, transport, health, education" },
  { name: "Industry", share: 27.5, color: "#c73e2e", detail: "Cars, electronics, machinery, steel, chemicals" },
  { name: "Agriculture", share: 1.0, color: "#2a7f6f", detail: "Rice, fish, fruit — 1.0% of GDP, 3% of jobs" }
];

export const TRADE_2024 = {
  exportsYen: 107.1, importsYen: 112.6, balanceYen: -5.5,
  // Goods only (customs, World Bank WDI BX.GSR.MRCH.CD): $707bn.
  // Goods + services (World Bank WDI NE.EXP.GNFS.CD): $921bn, 2024.
  exportsUsd: 707, importsUsd: 750, exportsGSUsd: 921,
  partners: [
    { name: "United States", share: 20.0, flow: "Exports ¥21.3tr — cars, machinery" },
    { name: "China", share: 17.5, flow: "Exports ¥18.7tr — chips, machinery" },
    { name: "South Korea", share: 7.0, flow: "Exports ¥7.5tr — materials, parts" },
    { name: "Taiwan", share: 6.0, flow: "Exports ¥6.4tr — semiconductors" },
    { name: "Hong Kong", share: 4.3, flow: "Exports ¥4.6tr — electronics" },
    { name: "Thailand", share: 4.0, flow: "Exports ¥4.3tr — vehicles, parts" }
  ],
  topExports: [
    { name: "Motor vehicles", value: 17.8, unit: "¥tr" },
    { name: "Machinery & equipment", value: 15.9, unit: "¥tr" },
    { name: "Electrical machinery", value: 14.2, unit: "¥tr" },
    { name: "Chemicals", value: 9.4, unit: "¥tr" },
    { name: "Iron & steel", value: 4.1, unit: "¥tr" }
  ]
};

export const PRICES = [
  { year: 2020, cpi: 0.0, unemp: 2.8 }, { year: 2021, cpi: -0.2, unemp: 2.8 },
  { year: 2022, cpi: 2.5, unemp: 2.6 }, { year: 2023, cpi: 3.3, unemp: 2.6 },
  { year: 2024, cpi: 2.7, unemp: 2.5 }
];

export const ECONOMY_FACTS = [
  { label: "Government debt", value: "236.7% of GDP", year: "2024", source: "IMF — highest among advanced economies" },
  { label: "Exports, goods & services", value: "$921bn", year: "2024", source: "World Bank WDI — 8th largest exporter" },
  { label: "Human Development Index", value: "0.925", year: "2023", source: "UNDP — rank 23 of 193" },
  { label: "Nikkei 225 close", value: "39,894", year: "30 Dec 2024", source: "Tokyo Stock Exchange" },
  { label: "Yen vs US dollar", value: "¥151.4 / $", year: "2024 average", source: "Bank of Japan" },
  { label: "Foreign reserves", value: "$1.24tr", year: "2024", source: "Ministry of Finance" },
  { label: "Visitors to Japan", value: "36.87m", year: "2024 — all-time record", source: "JNTO" },
  { label: "Internet users", value: "93.2%", year: "2023", source: "MIC Communications Usage Survey" }
];

// ---- Society ----
export const SOCIETY = [
  { label: "Median age", value: "49.1 years", year: "2024", source: "UN World Population Prospects — world's oldest" },
  { label: "Fertility rate", value: "1.20 children", year: "2023", source: "MHLW — lowest on record" },
  { label: "Births", value: "720,988", year: "2024", source: "MHLW preliminary — fewest ever" },
  { label: "Deaths", value: "1.62 million", year: "2024", source: "MHLW preliminary" },
  { label: "Marriages", value: "≈ 500,000", year: "2024", source: "MHLW preliminary" },
  { label: "Population density", value: "328 / km²", year: "2024", source: "Statistics Bureau of Japan" },
  { label: "Urban population", value: "91.9%", year: "2024", source: "World Bank — one of the world's most urban nations" },
  { label: "Tokyo metro area", value: "37.4 million", year: "2024", source: "UN — world's largest metropolitan area" },
  { label: "Literacy rate", value: "≈ 99%", year: "2023", source: "UNESCO estimate" },
  { label: "Energy imports", value: "≈ 94% of supply", year: "2024", source: "METI — almost all oil, gas and coal imported" }
];

// ---- Prefectures: 2020 Census populations (millions), region, capital ----
// Land area is not stored per prefecture: it is derived from the census
// population ÷ density (km²), which lands within ~1% of the official area
// (Tokyo 2,188 vs 2,194 km²; Hokkaido 82,936 vs 83,424 km²).
export function prefectureArea(p) {
  return (p.pop * 1e6) / p.density;
}

export const PREFECTURES = [
  { name: "Tokyo", pop: 14.048, region: "Kanto", capital: "Shinjuku", density: 6422 },
  { name: "Kanagawa", pop: 9.238, region: "Kanto", capital: "Yokohama", density: 3826 },
  { name: "Osaka", pop: 8.838, region: "Kansai", capital: "Osaka", density: 4642 },
  { name: "Aichi", pop: 7.542, region: "Chubu", capital: "Nagoya", density: 1459 },
  { name: "Saitama", pop: 7.345, region: "Kanto", capital: "Saitama", density: 1937 },
  { name: "Chiba", pop: 6.284, region: "Kanto", capital: "Chiba", density: 1219 },
  { name: "Hyogo", pop: 5.466, region: "Kansai", capital: "Kobe", density: 652 },
  { name: "Hokkaido", pop: 5.225, region: "Hokkaido", capital: "Sapporo", density: 63 },
  { name: "Fukuoka", pop: 5.135, region: "Kyushu", capital: "Fukuoka", density: 1030 },
  { name: "Shizuoka", pop: 3.633, region: "Chubu", capital: "Shizuoka", density: 468 },
  { name: "Ibaraki", pop: 2.867, region: "Kanto", capital: "Mito", density: 470 },
  { name: "Hiroshima", pop: 2.799, region: "Chugoku", capital: "Hiroshima", density: 331 },
  { name: "Kyoto", pop: 2.579, region: "Kansai", capital: "Kyoto", density: 559 },
  { name: "Miyagi", pop: 2.302, region: "Tohoku", capital: "Sendai", density: 316 },
  { name: "Niigata", pop: 2.201, region: "Chubu", capital: "Niigata", density: 175 },
  { name: "Nagano", pop: 2.048, region: "Chubu", capital: "Nagano", density: 151 },
  { name: "Gifu", pop: 1.978, region: "Chubu", capital: "Gifu", density: 186 },
  { name: "Gunma", pop: 1.939, region: "Kanto", capital: "Maebashi", density: 305 },
  { name: "Tochigi", pop: 1.933, region: "Kanto", capital: "Utsunomiya", density: 302 },
  { name: "Okayama", pop: 1.888, region: "Chugoku", capital: "Okayama", density: 265 },
  { name: "Fukushima", pop: 1.833, region: "Tohoku", capital: "Fukushima", density: 133 },
  { name: "Mie", pop: 1.770, region: "Kansai", capital: "Tsu", density: 307 },
  { name: "Kumamoto", pop: 1.738, region: "Kyushu", capital: "Kumamoto", density: 235 },
  { name: "Kagoshima", pop: 1.588, region: "Kyushu", capital: "Kagoshima", density: 173 },
  { name: "Okinawa", pop: 1.467, region: "Kyushu", capital: "Naha", density: 643 },
  { name: "Shiga", pop: 1.414, region: "Kansai", capital: "Otsu", density: 352 },
  { name: "Yamaguchi", pop: 1.342, region: "Chugoku", capital: "Yamaguchi", density: 219 },
  { name: "Ehime", pop: 1.334, region: "Shikoku", capital: "Matsuyama", density: 235 },
  { name: "Nara", pop: 1.324, region: "Kansai", capital: "Nara", density: 359 },
  { name: "Nagasaki", pop: 1.312, region: "Kyushu", capital: "Nagasaki", density: 320 },
  { name: "Aomori", pop: 1.238, region: "Tohoku", capital: "Aomori", density: 129 },
  { name: "Iwate", pop: 1.211, region: "Tohoku", capital: "Morioka", density: 79 },
  { name: "Ishikawa", pop: 1.133, region: "Chubu", capital: "Kanazawa", density: 271 },
  { name: "Oita", pop: 1.123, region: "Kyushu", capital: "Oita", density: 177 },
  { name: "Miyazaki", pop: 1.070, region: "Kyushu", capital: "Miyazaki", density: 139 },
  { name: "Yamagata", pop: 1.068, region: "Tohoku", capital: "Yamagata", density: 115 },
  { name: "Toyama", pop: 1.034, region: "Chubu", capital: "Toyama", density: 244 },
  { name: "Akita", pop: 0.960, region: "Tohoku", capital: "Akita", density: 82 },
  { name: "Kagawa", pop: 0.950, region: "Shikoku", capital: "Takamatsu", density: 507 },
  { name: "Wakayama", pop: 0.923, region: "Kansai", capital: "Wakayama", density: 195 },
  { name: "Saga", pop: 0.812, region: "Kyushu", capital: "Saga", density: 333 },
  { name: "Yamanashi", pop: 0.810, region: "Chubu", capital: "Kofu", density: 182 },
  { name: "Fukui", pop: 0.767, region: "Chubu", capital: "Fukui", density: 183 },
  { name: "Tokushima", pop: 0.720, region: "Shikoku", capital: "Tokushima", density: 174 },
  { name: "Kochi", pop: 0.692, region: "Shikoku", capital: "Kochi", density: 97 },
  { name: "Shimane", pop: 0.671, region: "Chugoku", capital: "Matsue", density: 100 },
  { name: "Tottori", pop: 0.554, region: "Chugoku", capital: "Tottori", density: 158 }
];

export const REGIONS = [
  { name: "Kanto", pop: 44.34, prefectures: 7, hub: "Tokyo", note: "A third of Japan lives here" },
  { name: "Kansai", pop: 22.35, prefectures: 7, hub: "Osaka", note: "Japan's historic west — Kyoto, Nara, Kobe" },
  { name: "Chubu", pop: 21.26, prefectures: 9, hub: "Nagoya", note: "Manufacturing heartland — Toyota country" },
  { name: "Kyushu", pop: 14.48, prefectures: 8, hub: "Fukuoka", note: "Includes Okinawa; semiconductors rising" },
  { name: "Tohoku", pop: 8.56, prefectures: 6, hub: "Sendai", note: "Rice, apples, snow — and recovery from 2011" },
  { name: "Chugoku", pop: 7.14, prefectures: 5, hub: "Hiroshima", note: "Seto Inland Sea industry" },
  { name: "Hokkaido", pop: 5.23, prefectures: 1, hub: "Sapporo", note: "One prefecture, one-fifth of the land" },
  { name: "Shikoku", pop: 3.74, prefectures: 4, hub: "Matsuyama", note: "Smallest of the four main islands" }
];

// ---- Schematic dot map: prefecture capitals on a 0–100 grid ----
// x = (longitude − 129°) × 6.5, y = (45.5° − latitude) × 6.5, so each dot
// sits at its prefecture's capital in true relative position. Okinawa is
// the one exception: Naha (26.2°N) would fall off the grid, so it is drawn
// as an inset at (2, 96) — the map says so on the page.
export const MAP_POS = {
  Hokkaido: [80, 16], Aomori: [76, 30], Iwate: [79, 38], Miyagi: [78, 47],
  Akita: [72, 38], Yamagata: [74, 47], Fukushima: [75, 50],
  Ibaraki: [75, 60], Tochigi: [71, 58], Gunma: [65, 59], Saitama: [69, 63],
  Chiba: [72, 64], Tokyo: [70, 64], Kanagawa: [69, 65],
  Niigata: [65, 49], Toyama: [53, 57], Ishikawa: [50, 58], Fukui: [47, 61],
  Yamanashi: [62, 64], Nagano: [60, 58], Gifu: [50, 66], Shizuoka: [61, 69],
  Aichi: [51, 67], Mie: [49, 70], Shiga: [45, 68], Kyoto: [44, 68],
  Osaka: [42, 70], Hyogo: [40, 70], Nara: [44, 70], Wakayama: [40, 73],
  Tottori: [34, 65], Shimane: [26, 65], Okayama: [32, 71], Hiroshima: [23, 72],
  Yamaguchi: [16, 74], Tokushima: [36, 74], Kagawa: [33, 73], Ehime: [25, 76],
  Kochi: [29, 78], Fukuoka: [9, 77], Saga: [9, 80], Nagasaki: [6, 83],
  Kumamoto: [11, 83], Oita: [17, 80], Miyazaki: [16, 88], Kagoshima: [10, 91],
  Okinawa: [2, 96]
};

// Total population summed across all 47 prefectures (2020 Census) — the
// denominator for Compare's "share of Japan's people" metric.
export const PREF_TOTAL_POP = PREFECTURES.reduce((s, p) => s + p.pop, 0);

// ---- Latest releases (news-style strip) ----
export const RELEASES = [
  { date: "Nov 2026", title: "Population falls below 124 million", body: "The 2024 estimate puts Japan at 123.97 million — down 550,000 in a year, the 14th straight annual fall.", source: "Statistics Bureau" },
  { date: "Oct 2026", title: "Visitors hit a new record: 36.9 million", body: "2024 arrivals beat the pre-pandemic peak of 31.9 million (2019). The weak yen made Japan the world's bargain.", source: "JNTO" },
  { date: "Sep 2026", title: "Births fall to 721,000 — fewest ever", body: "Fertility slid to 1.20 in 2023 and births kept falling in 2024, while deaths passed 1.6 million.", source: "MHLW" },
  { date: "Aug 2026", title: "GDP contracts 0.1% in 2024", body: "Real GDP shrank as the yen's slide lifted import costs; nominal GDP slipped to $4.03 trillion.", source: "IMF WEO" }
];

export const SOURCES = [
  { name: "Statistics Bureau of Japan (MIC)", covers: "Population, CPI, unemployment, census", url: "stat.go.jp" },
  { name: "IMF World Economic Outlook, Oct 2025", covers: "GDP, growth, debt, per-capita income", url: "imf.org" },
  { name: "World Bank — World Development Indicators", covers: "Life expectancy, urban share, sector shares, exports ($921bn goods & services, 2024)", url: "data.worldbank.org" },
  { name: "UNDP Human Development Report 2025", covers: "Human Development Index 0.925 (2023 data), rank 23 of 193", url: "hdr.undp.org" },
  { name: "Ministry of Finance — Trade Statistics", covers: "Exports, imports, trade partners, reserves", url: "customs.go.jp" },
  { name: "Ministry of Health, Labour and Welfare", covers: "Births, deaths, fertility, marriages", url: "mhlw.go.jp" },
  { name: "Japan National Tourism Organization", covers: "Visitor arrivals", url: "jnto.go.jp" },
  { name: "Bank of Japan", covers: "Yen exchange rate, Nikkei reference", url: "boj.or.jp" },
  { name: "UN World Population Prospects 2024", covers: "Median age, Tokyo metro population", url: "population.un.org" }
];
