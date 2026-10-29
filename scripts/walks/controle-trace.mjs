// Contrôle automatique d'un tracé de balade, à faire avant d'écrire : ce qu'un œil attentif
// chercherait sur la carte. Pour chaque partie (aller, et retour s'il existe) :
// - demi-tours et allers-retours (le calcul d'itinéraire en fait quand un point de passage
//   tombe dans une impasse) ;
// - passages le long d'une voie ferrée ou de tramway, sur un quai, une voie privée ou interdite
//   aux piétons, un chantier ; escaliers (accessibilité) ;
// - rues suivies, dans l'ordre, avec leur longueur et le nombre de mots qu'il faut pour les
//   couvrir. À Paris, les trottoirs sont dessinés à part et n'ont pas de nom : on prend alors
//   la rue nommée la plus proche (à 25 m au plus) ;
// - traversées de grandes rues (catégories primaire, secondaire, tertiaire) : consignes de sécurité.
//
//   node scripts/walks/controle-trace.mjs <slug> [--mots-par-minute 145] [--vitesse 4.5]
//
// Données OpenStreetMap via Overpass (lecture seule). Écrit scripts/walks/<slug>/controle-trace.md.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import along from "@turf/along";
import { lineString, point } from "@turf/helpers";
import length from "@turf/length";
import nearestPointOnLine from "@turf/nearest-point-on-line";

const args = process.argv.slice(2);
const slug = args[0];
if (!slug || slug.startsWith("--")) {
  console.error("Usage: node scripts/walks/controle-trace.mjs <slug> [--mots-par-minute 145] [--vitesse 4.5]");
  process.exit(1);
}
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 ? Number(args[i + 1]) : def;
};
const motsParMinute = opt("--mots-par-minute", 145);
const metresParMinute = (opt("--vitesse", 4.5) * 1000) / 60;

const PAS_M = 5; // un point du tracé tous les 5 m
const SUR_LA_VOIE_M = 6; // la voie empruntée est celle qui passe à moins de 6 m
const RUE_PROCHE_M = 25; // trottoir sans nom : rue nommée à moins de 25 m
const LONGE_RAIL_M = 4; // voie ferrée ou de tramway à moins de 4 m...
const LONGE_RAIL_MIN_M = 15; // ...sur plus de 15 m : on marche le long des rails, ou dessus
const RETOUR_SUR_SES_PAS_M = 8;
const GRANDES_RUES = new Set(["trunk", "primary", "secondary", "tertiary"]);
const SANS_NOM = new Set(["footway", "path", "cycleway", "steps", "pedestrian", "service", "track", "corridor"]);

const dir = new URL(`./${slug}/`, import.meta.url);
const readRoute = (name) => {
  const p = new URL(name, dir);
  return existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : null;
};
const full = readRoute("route.json");
const aller = readRoute("route-aller.json") ?? full;
const retour = readRoute("route-retour.json");
const legs = [["Aller", aller], ["Retour", retour]].filter(([, r]) => r);

const UA = { "User-Agent": "ton-quartier-se-la-raconte (contrôle de tracé)" };
const ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];
// Les serveurs Overpass sont souvent saturés : trois tours, avec une pause entre deux.
async function overpass(query) {
  for (let tour = 0; tour < 3; tour++) {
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

const rad = (d) => (d * Math.PI) / 180;
const distM = ([lng1, lat1], [lng2, lat2]) =>
  Math.hypot(rad(lng2 - lng1) * Math.cos(rad((lat1 + lat2) / 2)), rad(lat2 - lat1)) * 6371000;
function bearing([lng1, lat1], [lng2, lat2]) {
  const y = Math.sin(rad(lng2 - lng1)) * Math.cos(rad(lat2));
  const x = Math.cos(rad(lat1)) * Math.sin(rad(lat2)) - Math.sin(rad(lat1)) * Math.cos(rad(lat2)) * Math.cos(rad(lng2 - lng1));
  return (Math.atan2(y, x) * 180) / Math.PI;
}
// Les segments [a, b] et [c, d] se coupent-ils ? (coordonnées planes, suffisant à cette échelle)
function croise(a, b, c, d) {
  const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
  return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b);
}
const fmtMin = (min) => {
  const s = Math.round(min * 60);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const lignes = [`# Contrôle du tracé : ${slug}`, ""];
let points = 0;
const signaler = (s) => {
  points++;
  lignes.push(`- ${s}`);
};

for (const [nom, route] of legs) {
  const ligne = lineString(route);
  const longueur = length(ligne, { units: "meters" });
  const dense = [];
  for (let d = 0; d <= longueur; d += PAS_M) dense.push(along(ligne, d, { units: "meters" }).geometry.coordinates);
  const step = Math.max(1, Math.floor(route.length / 80));
  const poly = route
    .filter((_, i) => i % step === 0 || i === route.length - 1)
    .map(([lng, lat]) => `${lat},${lng}`)
    .join(",");
  const data = await overpass(`[out:json][timeout:60];
(
  way(around:${RUE_PROCHE_M + 10},${poly})[highway];
  way(around:15,${poly})[railway];
);
out tags geom;`);
  if (!data) {
    console.error("Aucun serveur Overpass n'a répondu. Réessayer dans quelques minutes.");
    process.exitCode = 2;
    break;
  }
  const voies = data.elements
    .filter((e) => e.type === "way" && e.geometry?.length > 1)
    .map((e) => ({ tags: e.tags, coords: e.geometry.map((g) => [g.lon, g.lat]) }));
  voies.forEach((v) => (v.ligne = lineString(v.coords)));
  const routes = voies.filter((v) => v.tags.highway);
  // Rails à l'air libre seulement : un tunnel passe sous nos pieds sans nous concerner.
  const souterrain = (t) => (t.tunnel && t.tunnel !== "no") || Number(t.layer) < 0;
  const rails = voies.filter((v) => ["rail", "tram", "light_rail", "subway", "narrow_gauge"].includes(v.tags.railway) && !v.tags.highway && !souterrain(v.tags));
  const quais = voies.filter((v) => v.tags.railway === "platform" || v.tags.public_transport === "platform");
  const distA = (v, c) => nearestPointOnLine(v.ligne, point(c), { units: "meters" }).properties.dist;

  // Écart d'orientation entre deux directions, sans tenir compte du sens (0 à 90°).
  const ecartOrientation = (a, b) => {
    const d = Math.abs((((a - b) % 180) + 180) % 180);
    return Math.min(d, 180 - d);
  };

  // Pour chaque point : la voie empruntée, la rue (nommée), les rails tout proches.
  const infos = dense.map((c, k) => {
    const sens = bearing(dense[Math.max(0, k - 2)], dense[Math.min(dense.length - 1, k + 2)]);
    let surVoie = null;
    let dSur = Infinity;
    let rue = null;
    let score = Infinity;
    for (const v of routes) {
      const proche = nearestPointOnLine(v.ligne, point(c), { units: "meters" }).properties;
      if (proche.dist < dSur) [surVoie, dSur] = [v, proche.dist];
      if (!v.tags.name || SANS_NOM.has(v.tags.highway) || proche.dist > RUE_PROCHE_M) continue;
      // Près d'un carrefour, le trottoir est aussi proche de la rue transversale : on préfère
      // la rue orientée comme la marche.
      const i = Math.min(proche.index, v.coords.length - 2);
      const s = proche.dist + (ecartOrientation(sens, bearing(v.coords[i], v.coords[i + 1])) > 35 ? 15 : 0);
      if (s < score) [rue, score] = [v, s];
    }
    if (dSur > SUR_LA_VOIE_M) surVoie = null;
    // La rue où l'on marche : la voie empruntée si elle a un nom, sinon la rue nommée la plus proche.
    const nomRue = surVoie?.tags.name ?? rue?.tags.name ?? null;
    const rail = rails.find((v) => distA(v, c) <= LONGE_RAIL_M) ?? null;
    const quai = quais.find((v) => distA(v, c) <= 3) ?? null;
    return { surVoie, nomRue, rail, quai };
  });

  lignes.push(`## ${nom} (${Math.round(longueur)} m, ${fmtMin(longueur / metresParMinute)} de marche)`, "", "### Points à vérifier", "");
  const avant = points;

  // Demi-tours : la direction des 15 m suivants s'oppose à celle des 15 m précédents.
  for (let k = 3; k + 3 < dense.length; k++) {
    const d = Math.abs((((bearing(dense[k], dense[k + 3]) - bearing(dense[k - 3], dense[k])) % 360) + 540) % 360 - 180);
    if (d > 150) {
      signaler(`Demi-tour vers ${k * PAS_M} m (${Math.round(d)}°) : impasse ou point de passage mal placé ? Vérifier sur la carte.`);
      k += 6;
    }
  }
  // Retour sur ses pas : on repasse au même endroit plus de 40 m plus loin sur le tracé.
  for (let i = 0; i < dense.length; i++) {
    const j = dense.findIndex((c, jj) => jj > i + 8 && distM(dense[i], c) < RETOUR_SUR_SES_PAS_M);
    if (j > 0) {
      signaler(`Le tracé repasse au même endroit entre ${i * PAS_M} m et ${j * PAS_M} m : aller-retour inutile ?`);
      i = j;
    }
  }
  // Tronçons à problème : voie empruntée interdite, privée, en travaux, escaliers, le long des rails.
  const motif = (inf) => {
    const t = inf.surVoie?.tags ?? {};
    // Sur un pont, les rails passent dessous.
    if (inf.rail && t.bridge !== "yes") return `le long d'une voie ferrée ou de tramway (${inf.rail.tags.railway}${inf.rail.tags.name ? `, ${inf.rail.tags.name}` : ""})`;
    if (t.highway === "steps") return "escaliers (accessibilité : poussettes, fauteuils)";
    if (t.highway === "construction") return "voie en travaux";
    if (["private", "no"].includes(t.access) || ["private", "no"].includes(t.foot)) return `voie privée ou interdite aux piétons (${t.name ?? t.highway})`;
    if (inf.quai) return `sur un quai de station (${inf.quai.tags.name ?? "sans nom"})`;
    return null;
  };
  for (let k = 0; k < infos.length; ) {
    const m = motif(infos[k]);
    if (!m) {
      k++;
      continue;
    }
    let f = k;
    while (f + 1 < infos.length && motif(infos[f + 1]) === m) f++;
    const long = (f - k + 1) * PAS_M;
    if (!m.startsWith("le long") || long >= LONGE_RAIL_MIN_M) signaler(`De ${k * PAS_M} m à ${f * PAS_M} m : ${m}.`);
    k = f + 1;
  }
  // Traversées de grandes rues : le tracé coupe une rue de catégorie primaire à tertiaire.
  const traversees = [];
  for (let k = 0; k + 1 < dense.length; k++) {
    for (const v of routes.filter((r) => GRANDES_RUES.has(r.tags.highway))) {
      for (let s = 0; s + 1 < v.coords.length; s++) {
        if (!croise(dense[k], dense[k + 1], v.coords[s], v.coords[s + 1])) continue;
        const nomV = v.tags.name ?? v.tags.highway;
        if (!traversees.some((t) => t.nom === nomV && Math.abs(t.m - k * PAS_M) < 40)) traversees.push({ m: k * PAS_M, nom: nomV, cat: v.tags.highway });
      }
    }
  }
  if (points === avant) lignes.push("- Aucun.");

  lignes.push("", "### Grandes rues traversées (consigne de sécurité)", "");
  lignes.push(...(traversees.length ? traversees.sort((a, b) => a.m - b.m).map((t) => `- ${t.m} m : ${t.nom} (${t.cat})`) : ["- Aucune."]));

  // Rues suivies, dans l'ordre ; un passage de moins de 15 m (carrefour) est rattaché à la rue voisine.
  const segs = [];
  infos.forEach((inf, k) => {
    const n = inf.nomRue ?? "(sans nom)";
    const last = segs[segs.length - 1];
    if (last && last.n === n) last.f = k;
    else segs.push({ n, d: k, f: k });
  });
  const courts = (s) => (s.f - s.d + 1) * PAS_M < 15;
  for (let i = 1; i < segs.length - 1; i++) {
    if (courts(segs[i]) && segs[i - 1].n === segs[i + 1].n) {
      segs[i - 1].f = segs[i + 1].f;
      segs.splice(i, 2);
      i--;
    }
  }
  lignes.push("", "### Rues suivies", "", "de | à | rue | longueur | marche | mots pour la couvrir");
  lignes.push("---|---|---|---|---|---");
  for (const s of segs.filter((x) => !courts(x))) {
    const l = (s.f - s.d + 1) * PAS_M;
    lignes.push(`${s.d * PAS_M} m | ${(s.f + 1) * PAS_M} m | ${s.n} | ${l} m | ${fmtMin(l / metresParMinute)} | ${Math.round((l / metresParMinute) * motsParMinute)}`);
  }
  const sansNom = segs.filter((s) => s.n === "(sans nom)").reduce((n, s) => n + (s.f - s.d + 1) * PAS_M, 0);
  if (sansNom > 50) signaler(`${nom} : ${sansNom} m sans nom de rue retrouvé : vérifier ces tronçons sur la carte.`);
  lignes.push(
    "",
    `Pour couvrir tout ${nom === "Aller" ? "l’aller" : "le retour"} sans pause en marchant : environ ${Math.round((longueur / metresParMinute) * motsParMinute)} mots (${motsParMinute} mots par minute, ${(metresParMinute * 0.06).toFixed(1)} km/h).`,
    "",
  );
}

if (!process.exitCode) {
  lignes.push(points ? `**${points} point(s) à vérifier sur la carte avant d'écrire.**` : "**Aucun point à vérifier : le tracé peut être soumis à l'autrice.**");
  writeFileSync(new URL("controle-trace.md", dir), lignes.join("\n") + "\n", "utf8");
  console.log(lignes.join("\n"));
  console.log(`\nRapport enregistré : scripts/walks/${slug}/controle-trace.md`);
}
