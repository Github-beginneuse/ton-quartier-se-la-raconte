// Affiche les demandes de balade reçues par le formulaire /recevoir-une-balade.
// LECTURE SEULE : ce script ne modifie ni ne supprime rien.
//
//   node scripts/demandes.mjs          toutes les demandes, les plus récentes d'abord
//   node scripts/demandes.mjs 7        seulement celles des 7 derniers jours
//
// Lit l'adresse de la base dans .env, sans jamais l'afficher.

import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const env = Object.fromEntries(
  readFileSync(new URL("../.env", import.meta.url), "utf8")
    .split(/\r?\n/)
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).replace(/^"|"$/g, "")]),
);
const sql = neon(env.DATABASE_URL);

const jours = Number(process.argv[2]);
const depuis = Number.isFinite(jours) && jours > 0 ? new Date(Date.now() - jours * 86_400_000) : new Date(0);

const lignes = await sql.query(
  `SELECT id, email, "startPlace", "placeToSee", "createdAt"
     FROM "ton-quartier-se-la-raconte_walk_request"
    WHERE "createdAt" >= $1
    ORDER BY "createdAt" DESC
    LIMIT 200`,
  [depuis],
);

if (lignes.length === 0) {
  console.log(jours > 0 ? `Aucune demande ces ${jours} derniers jours.` : "Aucune demande pour l'instant.");
  process.exit(0);
}

console.log(`${lignes.length} demande(s)${jours > 0 ? ` ces ${jours} derniers jours` : ""} :\n`);
for (const d of lignes) {
  const date = new Date(d.createdAt).toLocaleString("fr-FR", { timeZone: "Europe/Paris" });
  const finConservation = new Date(new Date(d.createdAt).getTime() + 365 * 86_400_000).toLocaleDateString("fr-FR");
  console.log(`Demande n° ${d.id}, reçue le ${date}`);
  console.log(`  E-mail           : ${d.email}`);
  console.log(`  Point de départ  : ${d.startPlace}`);
  console.log(`  Lieu à aller voir: ${d.placeToSee ?? "non précisé"}`);
  console.log(`  À supprimer au plus tard le ${finConservation}\n`);
}
