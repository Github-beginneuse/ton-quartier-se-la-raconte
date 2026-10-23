// Donne l'ordre des rues parcourues le long d'un tracé, avec la distance et le
// temps de marche cumulés à l'entrée de chaque rue : c'est la trame qui permet
// de caler le texte sur ce que l'on a sous les yeux.
//
//   node scripts/walks/streets-along-route.mjs <route.json> [vitesse_kmh=4.5] [mots_par_min=130]
//
// route.json : liste de positions [lng, lat] dans l'ordre de marche.

import { readFileSync } from "node:fs";

const [routeFile, speedArg, wpmArg] = process.argv.slice(2);
if (!routeFile) {
  console.error("Usage: node scripts/walks/streets-along-route.mjs <route.json> [vitesse_kmh] [mots_par_min]");
  process.exit(1);
}
const speedKmh = Number(speedArg ?? 4.5);
const wpm = Number(wpmArg ?? 130);
const route = JSON.parse(readFileSync(routeFile, "utf8"));
const UA = { "User-Agent": "ton-quartier-se-la-raconte (repérage de balade)" };

const R = 6371000;
const rad = (d) => (d * Math.PI) / 180;
function dist([lng1, lat1], [lng2, lat2]) {
  const dl = rad(lat2 - lat1);
  const dn = rad(lng2 - lng1);
  const h = Math.sin(dl / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dn / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
// Distance d'un point à un segment, en mètres (projection plane locale, suffisante à cette échelle).
function distToSegment(p, a, b) {
  const kx = Math.cos(rad(p[1])) * 111320;
  const ky = 110540;
  const [px, py] = [p[0] * kx, p[1] * ky];
  const [ax, ay] = [a[0] * kx, a[1] * ky];
  const [bx, by] = [b[0] * kx, b[1] * ky];
  const dx = bx - ax;
  const dy = by - ay;
  const t = dx || dy ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy))) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

// Densifie le tracé (un point tous les ~10 m) pour ne rater aucune rue courte.
const dense = [route[0]];
for (let i = 1; i < route.length; i++) {
  const d = dist(route[i - 1], route[i]);
  const n = Math.max(1, Math.round(d / 10));
  for (let k = 1; k <= n; k++) {
    dense.push([
      route[i - 1][0] + ((route[i][0] - route[i - 1][0]) * k) / n,
      route[i - 1][1] + ((route[i][1] - route[i - 1][1]) * k) / n,
    ]);
  }
}

const step = Math.max(1, Math.floor(route.length / 60));
const line = route
  .filter((_, i) => i % step === 0 || i === route.length - 1)
  .map(([lng, lat]) => `${lat},${lng}`)
  .join(",");
const query = `[out:json][timeout:60];way(around:40,${line})[highway][name];out tags geom;`;

const ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
];
let data;
for (const url of ENDPOINTS) {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { ...UA, "Content-Type": "application/x-www-form-urlencoded" },
      body: "data=" + encodeURIComponent(query),
      signal: AbortSignal.timeout(70000),
    });
    if (res.ok) {
      data = await res.json();
      break;
    }
  } catch {
    /* serveur suivant */
  }
}
if (!data) {
  console.error("Aucun serveur Overpass n'a répondu. Réessayer dans une minute.");
  process.exit(2);
}
const ways = data.elements
  .filter((w) => w.geometry?.length > 1)
  .map((w) => ({ name: w.tags.name, pts: w.geometry.map((g) => [g.lon, g.lat]) }));

// Pour chaque point du tracé, la rue nommée la plus proche (à moins de 20 m).
let walked = 0;
const seq = [];
for (let i = 0; i < dense.length; i++) {
  if (i > 0) walked += dist(dense[i - 1], dense[i]);
  let best = null;
  let bestD = 20;
  for (const w of ways) {
    for (let k = 1; k < w.pts.length; k++) {
      const d = distToSegment(dense[i], w.pts[k - 1], w.pts[k]);
      if (d < bestD) {
        bestD = d;
        best = w.name;
      }
    }
  }
  const name = best ?? "(passage sans nom)";
  const last = seq[seq.length - 1];
  if (!last || last.name !== name) seq.push({ name, fromM: walked, toM: walked });
  else last.toM = walked;
}
// Fusionne les passages très courts (< 15 m) dans le tronçon précédent : bruit de croisement.
const clean = [];
for (const s of seq) {
  const prev = clean[clean.length - 1];
  if (prev && (s.toM - s.fromM < 15 || prev.name === s.name)) prev.toM = s.toM;
  else clean.push({ ...s });
}

const mPerMin = (speedKmh * 1000) / 60;
const total = walked;
console.log(`Longueur du tracé : ${Math.round(total)} m, soit ${Math.round(total / mPerMin)} min à ${speedKmh} km/h.`);
console.log(`Texte à prévoir pour ce tracé : ~${Math.round((total / mPerMin) * wpm)} mots à ${wpm} mots/min.\n`);
console.log("Rue | entrée à (m) | longueur (m) | minute de marche | mots pour ce tronçon");
for (const s of clean) {
  const len = s.toM - s.fromM;
  console.log(
    `${s.name} | ${Math.round(s.fromM)} | ${Math.round(len)} | ${(s.fromM / mPerMin).toFixed(1)} | ~${Math.round((len / mPerMin) * wpm)}`,
  );
}
