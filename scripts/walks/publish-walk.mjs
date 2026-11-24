// Publie (ou dépublie) une balade déjà enregistrée en base par seed-walk.mjs : change seulement son statut.
//
//   node scripts/walks/publish-walk.mjs <slug>            statut « published » : la page apparaît sur le site
//   node scripts/walks/publish-walk.mjs <slug> --brouillon statut « draft » : la page disparaît du site
//
// La page apparaît (ou disparaît) dans la liste du site en 10 minutes au plus.
// Lit DATABASE_URL dans .env, sans jamais l'afficher.
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const slug = process.argv[2];
if (!slug || slug.startsWith("--")) {
  console.error("Usage: node scripts/walks/publish-walk.mjs <slug> [--brouillon]");
  process.exit(1);
}
const status = process.argv.includes("--brouillon") ? "draft" : "published";

const root = new URL("../../", import.meta.url);
const env = Object.fromEntries(
  readFileSync(new URL(".env", root), "utf8")
    .split(/\r?\n/)
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).replace(/^"|"$/g, "")]),
);
const sql = neon(env.DATABASE_URL);

const rows = await sql.query(
  `UPDATE "ton-quartier-se-la-raconte_walk" SET status = $1, "updatedAt" = now() WHERE slug = $2 RETURNING slug, status`,
  [status, slug],
);
if (!rows.length) {
  console.error(`Aucune balade "${slug}" en base : lancer d'abord seed-walk.mjs ${slug}.`);
  process.exit(1);
}
console.log(`Balade "${slug}" : statut ${status === "published" ? "publiée" : "brouillon"}.`);
