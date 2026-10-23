// Exporte le texte d'une balade en fichiers texte prêts à être lus par la synthèse vocale :
//   <dossier>/<slug>/1-aller.txt, 2-sur-place.txt, 3-retour.txt
// Un paragraphe par bloc (séparés par une ligne vide). Les intertitres "## Rue X"
// deviennent une phrase lue ("Rue X."). Les écritures qu'une voix de synthèse lit mal
// (siècles en chiffres romains, "7e", "1er", "n°", "m²"...) sont écrites en toutes lettres.
// Les sources ne sont jamais exportées : elles restent écrites (cahier des charges).
//
//   node scripts/walks/export-audio-text.mjs <slug> [dossier=C:/DEV/voix-locale/textes]

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [slug, outArg] = process.argv.slice(2);
if (!slug) {
  console.error("Usage: node scripts/walks/export-audio-text.mjs <slug> [dossier]");
  process.exit(1);
}
const outDir = join(outArg ?? "C:/DEV/voix-locale/textes", slug);
const walkFile = new URL(`./${slug}/walk.mjs`, import.meta.url);
const { walk } = await import(pathToFileURL(walkFile.pathname.replace(/^\/([A-Za-z]:)/, "$1")).href);

const ORDINALS = [
  "", "premier", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième",
  "huitième", "neuvième", "dixième", "onzième", "douzième", "treizième", "quatorzième",
  "quinzième", "seizième", "dix-septième", "dix-huitième", "dix-neuvième", "vingtième", "vingt et unième",
];
const ROMAN = { I: 1, V: 5, X: 10, L: 50 };
const romanToInt = (r) =>
  [...r].reduce((acc, c, i, a) => acc + (ROMAN[c] < (ROMAN[a[i + 1]] ?? 0) ? -ROMAN[c] : ROMAN[c]), 0);

function forSpeech(text) {
  return (
    text
      // Espaces insécables et fines (milliers, ponctuation) : espace simple.
      .replace(/[\u00a0\u202f]/g, " ")
      // Siècles en chiffres romains : "XIXe siècle" -> "dix-neuvième siècle".
      .replace(/\b([IVXL]+)e(?= siècle)/g, (_, r) => ORDINALS[romanToInt(r)] ?? _)
      // "1er", "1re" -> "premier", "première".
      .replace(/\b1er\b/g, "premier")
      .replace(/\b1re\b/g, "première")
      // Arrondissements et rangs : "7e" -> "septième".
      .replace(/\b(\d{1,2})e\b/g, (m, n) => ORDINALS[Number(n)] ?? m)
      .replace(/\bn° ?/g, "numéro ")
      .replace(/(\d) ?m²/g, "$1 mètres carrés")
      .replace(/(\d) km\b/g, "$1 kilomètres")
      // Nombres avec espace des milliers ("10 000") : on colle les chiffres.
      .replace(/(\d) (?=\d{3}\b)/g, "$1")
  );
}

function parts(text) {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => (p.startsWith("## ") ? `${p.slice(3).trim()}.` : p))
    .map(forSpeech)
    .join("\n\n");
}

mkdirSync(outDir, { recursive: true });
const files = [
  ["1-aller.txt", walk.intro],
  ["2-sur-place.txt", walk.tour],
  ["3-retour.txt", walk.anecdotes],
];
for (const [name, text] of files) {
  const out = parts(text);
  writeFileSync(join(outDir, name), out + "\n", "utf8");
  const words = out.split(/\s+/).filter(Boolean).length;
  console.log(`${join(outDir, name)} : ${out.split("\n\n").length} paragraphes, ${words} mots`);
}
