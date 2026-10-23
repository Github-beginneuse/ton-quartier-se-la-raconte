// Repère ce qu'il y a à voir le long d'un tracé de balade, depuis OpenStreetMap :
// monuments, plaques, mémoriaux, œuvres d'art, bâtiments protégés ou documentés,
// et les noms des rues traversées. Point de départ des recherches, pas une source
// à citer telle quelle (chaque élément retenu doit être sourcé ailleurs).
//
//   node scripts/walks/pois-along-route.mjs scripts/walks/<balade>/route.json [rayon_m=60]
//
// route.json : liste de positions [lng, lat] dans l'ordre de marche.

import { readFileSync } from "node:fs";

const [routeFile, radiusArg] = process.argv.slice(2);
if (!routeFile) {
  console.error("Usage: node scripts/walks/pois-along-route.mjs <route.json> [rayon_m]");
  process.exit(1);
}
const radius = Number(radiusArg ?? 60);
const route = JSON.parse(readFileSync(routeFile, "utf8"));
const UA = { "User-Agent": "ton-quartier-se-la-raconte (repérage de balade)" };

// Overpass accepte une polyligne pour "around" : lat1,lon1,lat2,lon2...
const step = Math.max(1, Math.floor(route.length / 60));
const pts = route.filter((_, i) => i % step === 0 || i === route.length - 1);
const line = pts.map(([lng, lat]) => `${lat},${lng}`).join(",");
const A = `(around:${radius},${line})`;

const query = `[out:json][timeout:60];
(
  nwr${A}[historic];
  nwr${A}[memorial];
  nwr${A}[tourism~"artwork|museum|attraction|viewpoint"];
  nwr${A}["heritage"];
  nwr${A}["ref:mhs"];
  nwr${A}[amenity~"place_of_worship|fountain|school|library|theatre|hospital"];
  nwr${A}[building][wikidata];
  nwr${A}[building][wikipedia];
  nwr${A}[leisure=park][name];
  way${A}[highway][name];
);
out tags center;`;

// Serveurs publics Overpass, essayés dans l'ordre (le principal sature souvent).
const ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
];
let res;
for (const url of ENDPOINTS) {
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { ...UA, "Content-Type": "application/x-www-form-urlencoded" },
      body: "data=" + encodeURIComponent(query),
      signal: AbortSignal.timeout(70000),
    });
    if (res.ok) break;
    console.error(`${url} a répondu ${res.status}, serveur suivant...`);
  } catch (e) {
    console.error(`${url} injoignable (${e.message}), serveur suivant...`);
  }
}
if (!res?.ok) {
  console.error("Aucun serveur Overpass n'a répondu. Réessayer dans une minute.");
  process.exit(2);
}
const { elements } = await res.json();

const streets = new Set();
const seen = new Set();
const items = [];
for (const e of elements) {
  const t = e.tags ?? {};
  if (t.highway && t.name && !t.historic && !t.memorial) {
    streets.add(t.name);
    continue;
  }
  const key = `${t.name ?? ""}|${t.historic ?? ""}|${t.memorial ?? ""}|${t.tourism ?? ""}|${t.amenity ?? ""}`;
  if (seen.has(key) && t.name) continue;
  seen.add(key);
  const pos = e.center ?? { lat: e.lat, lon: e.lon };
  items.push({
    name: t.name ?? t["memorial:text"] ?? t.inscription ?? "(sans nom)",
    kind: t.historic ?? t.memorial ?? t.tourism ?? t.amenity ?? t.leisure ?? (t.building ? "bâtiment" : "?"),
    inscription: t.inscription,
    heritage: t["ref:mhs"] ?? t.heritage,
    wikidata: t.wikidata,
    wikipedia: t.wikipedia,
    lat: pos?.lat,
    lng: pos?.lon,
    osm: `${e.type}/${e.id}`,
  });
}

// Position le long du tracé : distance depuis le départ du point du tracé le plus proche.
const rad = (d) => (d * Math.PI) / 180;
const dist = ([a, b], [c, d]) => {
  const h = Math.sin(rad(d - b) / 2) ** 2 + Math.cos(rad(b)) * Math.cos(rad(d)) * Math.sin(rad(c - a) / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
};
const cum = [0];
for (let i = 1; i < route.length; i++) cum.push(cum[i - 1] + dist(route[i - 1], route[i]));
for (const it of items) {
  if (it.lat == null) continue;
  let bi = 0;
  let bd = Infinity;
  route.forEach((p, i) => {
    const d = dist(p, [it.lng, it.lat]);
    if (d < bd) { bd = d; bi = i; }
  });
  it.alongM = Math.round(cum[bi]);
  it.offM = Math.round(bd);
}
items.sort((a, b) => (a.alongM ?? 1e9) - (b.alongM ?? 1e9));

console.log(`Rues traversées ou longées (${streets.size}) : ${[...streets].sort().join(" ; ")}\n`);
console.log(`Éléments repérés à moins de ${radius} m du tracé (${items.length}) :`);
for (const i of items) {
  console.log(
    `- à ${i.alongM ?? "?"} m du départ (${i.offM ?? "?"} m du tracé) : ${i.name} [${i.kind}]` +
      (i.heritage ? ` · patrimoine: ${i.heritage}` : "") +
      (i.wikipedia ? ` · ${i.wikipedia}` : "") +
      (i.wikidata ? ` · ${i.wikidata}` : "") +
      (i.inscription ? `\n    inscription: ${i.inscription}` : "") +
      ` · https://www.openstreetmap.org/${i.osm}`,
  );
}
