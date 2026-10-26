// Enregistre (ou met à jour) une balade dans la base à partir de son dossier :
//   scripts/walks/<slug>/walk.mjs   texte, lieux, sources (export walk, places, sources, accessedOn)
//   scripts/walks/<slug>/route.json tracé [lng, lat] dans l'ordre de marche
//                                   (aller puis retour mis bout à bout si le retour est différent)
//
//   node scripts/walks/seed-walk.mjs <slug>
//
// Une nouvelle balade est créée en brouillon. Une balade existante garde son statut
// (brouillon ou publiée) : seul son contenu est remplacé, lieux et sources compris.
// Les repères de mise en espace ({@lieu}, {arrêt}...) sont retirés du texte enregistré.
// Lit DATABASE_URL dans .env, sans jamais l'afficher.

import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { neon } from "@neondatabase/serverless";
import { stripAnchors } from "./anchors.mjs";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: node scripts/walks/seed-walk.mjs <slug>");
  process.exit(1);
}

const root = new URL("../../", import.meta.url);
const dir = new URL(`./scripts/walks/${slug}/`, root);
const { walk: source, places, sources, accessedOn } = await import(pathToFileURL(new URL("walk.mjs", dir).pathname.replace(/^\/([A-Za-z]:)/, "$1")).href);
const walk = { ...source, intro: stripAnchors(source.intro), tour: stripAnchors(source.tour), anecdotes: stripAnchors(source.anecdotes) };
const route = JSON.parse(readFileSync(new URL("route.json", dir), "utf8"));
if (walk.slug !== slug) throw new Error(`walk.mjs déclare le slug "${walk.slug}", attendu "${slug}"`);

const env = Object.fromEntries(
  readFileSync(new URL(".env", root), "utf8")
    .split(/\r?\n/)
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).replace(/^"|"$/g, "")]),
);
const sql = neon(env.DATABASE_URL);
const T = (name) => `"ton-quartier-se-la-raconte_${name}"`;

const fields = [
  walk.title,
  walk.neighborhood,
  walk.durationMinutes,
  walk.distanceMeters,
  walk.safetyNote,
  walk.intro,
  walk.tour,
  walk.anecdotes,
  walk.thingsToSpot ? JSON.stringify(walk.thingsToSpot) : null,
  JSON.stringify(route),
];

const existing = await sql.query(`SELECT id, status FROM ${T("walk")} WHERE slug = $1`, [slug]);
let id;
let status;
if (existing.length) {
  ({ id, status } = existing[0]);
  await sql.query(
    `UPDATE ${T("walk")} SET title=$1, neighborhood=$2, "durationMinutes"=$3, "distanceMeters"=$4, "safetyNote"=$5,
       intro=$6, tour=$7, anecdotes=$8, "thingsToSpot"=$9, route=$10, "updatedAt"=now() WHERE id=$11`,
    [...fields, id],
  );
  await sql.query(`DELETE FROM ${T("place")} WHERE "walkId" = $1`, [id]);
  await sql.query(`DELETE FROM ${T("source")} WHERE "walkId" = $1`, [id]);
} else {
  status = "draft";
  [{ id }] = await sql.query(
    `INSERT INTO ${T("walk")} (title, neighborhood, "durationMinutes", "distanceMeters", "safetyNote", intro, tour, anecdotes, "thingsToSpot", route, slug, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,'draft') RETURNING id`,
    [...fields, slug],
  );
}
for (const p of places) {
  await sql.query(`INSERT INTO ${T("place")} ("walkId", name, lat, lng, position) VALUES ($1,$2,$3,$4,$5)`, [id, p.name, p.lat, p.lng, p.position]);
}
for (const s of sources) {
  await sql.query(
    `INSERT INTO ${T("source")} ("walkId", claim, reference, url, license, "accessedOn") VALUES ($1,$2,$3,$4,$5,$6)`,
    [id, s.claim, s.reference, s.url ?? null, s.license ?? null, accessedOn],
  );
}
const words = (t) => t.replace(/^## .*$/gm, "").split(/\s+/).filter(Boolean).length;
console.log(
  `Balade "${slug}" ${existing.length ? "mise à jour" : "créée"} (statut : ${status === "published" ? "publiée" : "brouillon"}) : ` +
    `${places.length} lieux, ${sources.length} sources, tracé de ${route.length} points, ` +
    `${words(walk.intro)} + ${words(walk.tour)} + ${words(walk.anecdotes)} mots.`,
);
