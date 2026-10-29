// Propose les repères de mise en espace d'une balade : pour l'aller et pour le retour, chaque rue
// rencontrée (là où le tracé la touche pour la première fois) et chaque lieu nommé proche du
// tracé (école, lieu de culte, plaque, monument...), avec sa position sur le tracé et ses
// coordonnées, et le virage à prendre pour y entrer (gauche, droite, tout droit). On copie
// ensuite dans `anchors` (walk.mjs) ceux dont le texte parle.
//
//   node scripts/walks/anchors-along-route.mjs <slug>
//
// Données OpenStreetMap via Overpass (lecture seule). Écrit scripts/walks/<slug>/reperes.txt.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import along from "@turf/along";
import { lineString, point } from "@turf/helpers";
import length from "@turf/length";
import nearestPointOnLine from "@turf/nearest-point-on-line";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: node scripts/walks/anchors-along-route.mjs <slug>");
  process.exit(1);
}
const dir = new URL(`./${slug}/`, import.meta.url);
const readRoute = (name) => {
  const p = new URL(name, dir);
  return existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : null;
};
const full = readRoute("route.json");
const legs = [
  ["Aller", readRoute("route-aller.json") ?? full],
  ["Retour", readRoute("route-retour.json") ?? (full ? [...full].reverse() : null)],
].filter(([, r]) => r);

const UA = { "User-Agent": "ton-quartier-se-la-raconte (repérage de balade)" };
const ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
];
// Les serveurs Overpass sont souvent saturés : deux tours, avec une pause entre les deux.
async function overpass(query) {
  for (let tour = 0; tour < 2; tour++) {
    if (tour) await new Promise((r) => setTimeout(r, 15000));
    for (const url of ENDPOINTS) {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { ...UA, "Content-Type": "application/x-www-form-urlencoded" },
          body: "data=" + encodeURIComponent(query),
          signal: AbortSignal.timeout(70000),
        });
        if (!res.ok) continue;
        // Un serveur saturé peut répondre « OK » avec un résultat vide et une remarque d'erreur.
        const json = await res.json();
        if (json.elements?.length && !/error/i.test(json.remark ?? "")) return json;
      } catch {
        /* serveur suivant */
      }
    }
  }
  return null;
}

// Cap en degrés (0 = nord, 90 = est) d'un point à un autre.
const rad = (d) => (d * Math.PI) / 180;
function bearing([lng1, lat1], [lng2, lat2]) {
  const y = Math.sin(rad(lng2 - lng1)) * Math.cos(rad(lat2));
  const x = Math.cos(rad(lat1)) * Math.sin(rad(lat2)) - Math.sin(rad(lat1)) * Math.cos(rad(lat2)) * Math.cos(rad(lng2 - lng1));
  return (Math.atan2(y, x) * 180) / Math.PI;
}
// Écart de cap positif = on tourne dans le sens des aiguilles d'une montre = à droite.
const turnText = (d) => {
  const a = Math.abs(d);
  if (a < 35) return "tout droit";
  const side = d > 0 ? "à droite" : "à gauche";
  return a < 60 ? `légèrement ${side}` : a > 150 ? "demi-tour" : side;
};

const slugify = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const lignes = [];
const bloc = new Map();
for (const [nom, route] of legs) {
  const ligne = lineString(route);
  const longueur = length(ligne, { units: "meters" });
  const step = Math.max(1, Math.floor(route.length / 60));
  const poly = route
    .filter((_, i) => i % step === 0 || i === route.length - 1)
    .map(([lng, lat]) => `${lat},${lng}`)
    .join(",");
  const data = await overpass(`[out:json][timeout:60];
(
  way(around:30,${poly})[highway][name];
  nwr(around:60,${poly})[name][~"^(amenity|historic|memorial|tourism|building)$"~"school|place_of_worship|college|kindergarten|memorial|plaque|monument|castle|fort|artwork|museum|church|yes"];
);
out tags geom;`);
  if (!data) {
    console.error("Aucun serveur Overpass n'a répondu. Réessayer dans quelques minutes.");
    process.exitCode = 2;
    break;
  }

  // Rues : premier point du tracé (tous les 5 m) à moins de 15 m de la rue. Les grandes avenues
  // sont larges et, à Paris, on marche sur un trottoir dessiné à part : 25 m pour elles.
  const dense = [];
  for (let d = 0; d <= longueur; d += 5) dense.push(along(ligne, d, { units: "meters" }));
  const rues = new Map();
  for (const el of data.elements.filter((e) => e.type === "way" && e.tags.highway && e.geometry?.length > 1)) {
    const rue = lineString(el.geometry.map((g) => [g.lon, g.lat]));
    const tolerance = ["trunk", "primary", "secondary", "tertiary"].includes(el.tags.highway) ? 25 : 15;
    for (let k = 0; k < dense.length; k++) {
      if (nearestPointOnLine(rue, dense[k], { units: "meters" }).properties.dist < tolerance) {
        const known = rues.get(el.tags.name);
        if (!known || k * 5 < known.m) rues.set(el.tags.name, { m: k * 5, coord: dense[k].geometry.coordinates });
        break;
      }
    }
  }
  // Lieux nommés : position du point le plus proche sur le tracé.
  const lieux = new Map();
  for (const el of data.elements.filter((e) => !e.tags.highway)) {
    const b = el.bounds;
    const c = el.lat ? { lat: el.lat, lon: el.lon } : b ? { lat: (b.minlat + b.maxlat) / 2, lon: (b.minlon + b.maxlon) / 2 } : null;
    if (!c || lieux.has(el.tags.name)) continue;
    const proche = nearestPointOnLine(ligne, point([c.lon, c.lat]), { units: "meters" }).properties;
    lieux.set(el.tags.name, { m: proche.location, dist: proche.dist, coord: [c.lon, c.lat] });
  }

  // Virage à une position : écart entre la direction des 20 m avant et celle des 20 m après.
  const turnAt = (m) => {
    const k = Math.round(m / 5);
    if (k < 4 || k + 4 >= dense.length) return null;
    const c = (i) => dense[i].geometry.coordinates;
    const d = (((bearing(c(k), c(k + 4)) - bearing(c(k - 4), c(k))) % 360) + 540) % 360 - 180;
    return { d, txt: turnText(d) };
  };
  // Virages marqués (plus de 35°), y compris là où l'on ne change pas de rue.
  const virages = [];
  for (let k = 4; k + 4 < dense.length; k++) {
    const t = turnAt(k * 5);
    if (Math.abs(t.d) < 35) continue;
    const last = virages[virages.length - 1];
    if (last && k * 5 - last.m <= 25) {
      if (Math.abs(t.d) > Math.abs(last.d)) Object.assign(last, { m: k * 5, ...t });
    } else virages.push({ m: k * 5, ...t });
  }

  const tout = [
    ...[...rues].map(([n, v]) => ({ n, ...v, kind: "rue" })),
    ...[...lieux].map(([n, v]) => ({ n, ...v, kind: "lieu" })),
  ].sort((a, b) => a.m - b.m);
  lignes.push(`## ${nom} (${Math.round(longueur)} m)`, "", "position | type | nom | virage en y entrant | identifiant proposé");
  for (const t of tout) {
    // Une rue rencontrée à l'aller et au retour ne l'est pas au même endroit : deux repères.
    const id = slugify(t.n) + (t.kind === "rue" && bloc.has(slugify(t.n)) ? `-${slugify(nom)}` : "");
    // Le virage le plus proche de l'entrée dans la rue (à 25 m près), sinon on continue tout droit.
    const v = t.kind === "rue" ? (virages.find((x) => Math.abs(x.m - t.m) <= 25)?.txt ?? "tout droit (on la croise ou on y entre sans tourner)") : "";
    lignes.push(`${Math.round(t.m)} m | ${t.kind}${t.dist ? ` à ${Math.round(t.dist)} m` : ""} | ${t.n} | ${v} | ${id}`);
    if (!bloc.has(id)) bloc.set(id, `  "${id}": { label: "${t.n.replace(/"/g, "'")}", lat: ${t.coord[1].toFixed(6)}, lng: ${t.coord[0].toFixed(6)} },`);
  }
  lignes.push("", `### Virages (${nom})`, "", "position | virage | rue où l'on se trouve juste après");
  for (const v of virages) {
    const apres = [...rues].filter(([, r]) => r.m <= v.m + 25).sort((a, b) => b[1].m - a[1].m)[0]?.[0] ?? "?";
    lignes.push(`${v.m} m | ${v.txt} (${Math.round(Math.abs(v.d))}°) | ${apres}`);
  }
  lignes.push("");
}
if (process.exitCode) process.exit();
lignes.push("## À copier dans walk.mjs (ne garder que les lieux dont parle le texte)", "", "export const anchors = {", ...bloc.values(), "};");

const texte = lignes.join("\n");
console.log(texte);
writeFileSync(new URL("reperes.txt", dir), texte + "\n", "utf8");
console.log(`\nEnregistré : scripts/walks/${slug}/reperes.txt`);
