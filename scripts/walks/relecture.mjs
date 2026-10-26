// Écrit le document de relecture d'une balade : scripts/walks/<slug>/relecture.md, le texte tel
// qu'il sera affiché et lu (repères de mise en espace retirés), sans les sources.
// Un paragraphe marqué {vérifier} est précédé de « À vérifier sur place ».
//
//   node scripts/walks/relecture.mjs <slug>

import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { readTags } from "./anchors.mjs";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: node scripts/walks/relecture.mjs <slug>");
  process.exit(1);
}
const dir = new URL(`./${slug}/`, import.meta.url);
const toPath = (u) => decodeURIComponent(u.pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const { walk } = await import(pathToFileURL(toPath(new URL("walk.mjs", dir))).href);

// "## Rue X" devient un sous-titre de niveau 3, sous les titres des trois parties.
const part = (text) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => {
      const { text: corps, verify } = readTags(p);
      if (corps.startsWith("## ")) return `### ${corps.slice(3)}`;
      return verify ? `**À vérifier sur place.** ${corps}` : corps;
    })
    .join("\n\n");

const md = [
  `# ${walk.title}`,
  "*Brouillon à relire. Rien n’est encore en ligne.*",
  `**Consigne de sécurité.** ${walk.safetyNote}`,
  "## En chemin (aller)",
  part(walk.intro),
  "## Sur place",
  part(walk.tour),
  "## Au retour",
  part(walk.anecdotes),
].join("\n\n");

writeFileSync(toPath(new URL("relecture.md", dir)), md + "\n", "utf8");
console.log(`Écrit : scripts/walks/${slug}/relecture.md`);
