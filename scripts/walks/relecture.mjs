// Écrit le document de relecture d'une balade : scripts/walks/<slug>/relecture.md, le texte tel
// qu'il sera affiché et lu (repères de mise en espace retirés), sans les sources.
// Un paragraphe marqué {vérifier} est précédé d’une note : vrai selon les sources, mais pas encore constaté sur place.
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
      return verify ? `**[À voir pendant la marche test : dit par les sources, pas encore constaté sur place.]** ${corps}` : corps;
    })
    .join("\n\n");

// Une partie vide (aller simple : pas de retour) n'apparaît pas, comme sur le site.
const sections = [
  ["## En chemin", walk.intro],
  ["## Sur place", walk.tour],
  ["## Au retour", walk.anecdotes],
].flatMap(([titre, texte]) => (part(texte) ? [titre, part(texte)] : []));

const md = [
  `# ${walk.title}`,
  "*Brouillon à relire. Rien n’est encore en ligne.*",
  `**Consigne de sécurité.** ${walk.safetyNote}`,
  ...sections,
].join("\n\n");

writeFileSync(toPath(new URL("relecture.md", dir)), md + "\n", "utf8");
console.log(`Écrit : scripts/walks/${slug}/relecture.md`);
