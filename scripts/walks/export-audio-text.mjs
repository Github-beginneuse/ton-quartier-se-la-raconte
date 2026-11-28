// Exporte le texte d'une balade en fichiers texte prêts à être lus par la synthèse vocale :
//   <dossier>/<slug>/1-aller.txt, 2-sur-place.txt, 3-retour.txt
// Un paragraphe par bloc (séparés par une ligne vide). Les intertitres "## Rue X"
// deviennent une phrase lue ("Rue X."). Les écritures qu'une voix de synthèse lit mal
// (siècles en chiffres romains, "7e", "1er", "n°", "m²"...) sont écrites en toutes lettres.
// Les sources ne sont jamais exportées : elles restent écrites (cahier des charges).
// Les repères de mise en espace ({@lieu}, {arrêt}...) ne sont pas lus.
//
//   node scripts/walks/export-audio-text.mjs <slug> [dossier=C:/DEV/voix-locale/textes]

import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { stripAnchors } from "./anchors.mjs";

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

// Nombres en toutes lettres (orthographe rectifiée de 1990 : traits d'union partout).
// Une voix de synthèse lit mal les chiffres ("140" lu "trente"), les lettres jamais.
const UNITS = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix",
  "onze", "douze", "treize", "quatorze", "quinze", "seize"];
const TENS = ["", "dix", "vingt", "trente", "quarante", "cinquante", "soixante"];
function under100(n) {
  if (n <= 16) return UNITS[n];
  if (n < 20) return `dix-${UNITS[n - 10]}`;
  if (n < 70) {
    const t = Math.floor(n / 10);
    const u = n % 10;
    return u === 0 ? TENS[t] : u === 1 ? `${TENS[t]}-et-un` : `${TENS[t]}-${UNITS[u]}`;
  }
  if (n < 80) return n === 71 ? "soixante-et-onze" : `soixante-${under100(n - 60)}`;
  return n === 80 ? "quatre-vingts" : `quatre-vingt-${under100(n - 80)}`;
}
function under1000(n) {
  const h = Math.floor(n / 100);
  const r = n % 100;
  const hundreds = h === 0 ? "" : h === 1 ? "cent" : `${UNITS[h]}-cent${r === 0 ? "s" : ""}`;
  if (!hundreds) return under100(r);
  return r === 0 ? hundreds : `${hundreds}-${under100(r)}`;
}
function numberToWords(n) {
  if (n < 1000) return under1000(n);
  if (n < 1_000_000) {
    const k = Math.floor(n / 1000);
    const r = n % 1000;
    const thousands = k === 1 ? "mille" : `${under1000(k).replace(/(cent|vingt)s$/, "$1")}-mille`;
    return r === 0 ? thousands : `${thousands}-${under1000(r)}`;
  }
  const m = Math.floor(n / 1_000_000);
  const r = n % 1_000_000;
  const millions = `${numberToWords(m)} million${m > 1 ? "s" : ""}`;
  return r === 0 ? millions : `${millions} ${numberToWords(r)}`;
}

// Rang en toutes lettres pour tout nombre : 99 -> "quatre-vingt-dix-neuvième".
function ordinalWords(n) {
  if (n === 1) return "premier";
  const w = numberToWords(n).replace(/(cent|vingt)s$/, "$1");
  if (w.endsWith("cinq")) return `${w}uième`;
  if (w.endsWith("neuf")) return `${w.slice(0, -1)}vième`;
  if (w.endsWith("e")) return `${w.slice(0, -1)}ième`;
  return `${w}ième`;
}

// Mots que la voix prononce mal, réécrits comme ils se disent (relevés à l'écoute).
// Les sigles sont épelés lettre par lettre : la voix les lit sinon comme des mots.
const PRONONCIATIONS = [
  [/\bGestapo\b/g, "Guestapo"],
  [/\bFLN\b/g, "effe, elle, enne"],
  [/\bFFI\b/g, "effe, effe, i"],
  [/\bCRS\b/g, "cé, erre, esse"],
  [/\bDRD\b/g, "dé, erre, dé"],
  [/\bSLSS\b/g, "esse, elle, esse, esse"],
  [/\bRER\b/g, "erre, eu, erre"],
  // Noms propres mal lus à l'écoute (Beaumarchais, 27/11/2026).
  [/\bMichel-Ange\b/g, "Mikel-Ange"],
  // Lettres isolées (blason de Rueil, initiales sur une façade) : écrites comme elles se disent.
  [/\b([Uu]n grand|[Uu]n|[Ll]e|du) N\b/g, "$1 enne"],
  [/\bun J et un H\b/g, "un ji et un ache"],
];

function forSpeech(text) {
  return (
    PRONONCIATIONS.reduce((t, [motif, dit]) => t.replace(motif, dit), text)
      // Espaces insécables et fines (milliers, ponctuation) : espace simple.
      .replace(/[\u00a0\u202f]/g, " ")
      // Siècles en chiffres romains : "XIXe siècle" -> "dix-neuvième siècle".
      .replace(/\b([IVXL]+)e(?= siècle)/g, (_, r) => ORDINALS[romanToInt(r)] ?? _)
      // Rois, papes, empereurs : "Louis XIV" -> "Louis quatorze", "François Ier" -> "François premier".
      .replace(/(\p{Lu}[\p{Ll}-]+) (Ier|[IVXL]+)\b/gu, (_, nom, r) =>
        `${nom} ${r === "Ier" || r === "I" ? "premier" : numberToWords(romanToInt(r))}`)
      // "1er", "1re" -> "premier", "première".
      .replace(/\b1er\b/g, "premier")
      .replace(/\b1re\b/g, "première")
      // Arrondissements et rangs : "7e" -> "septième".
      .replace(/\b(\d+)e\b/g, (_, n) => ordinalWords(Number(n)))
      .replace(/\bn° ?/g, "numéro ")
      .replace(/(\d) ?m²/g, "$1 mètres carrés")
      .replace(/(\d) km\b/g, "$1 kilomètres")
      // Nombres avec espace des milliers ("10 000") : on colle les chiffres.
      .replace(/(\d) (?=\d{3}\b)/g, "$1")
      // Décimaux ("1,2 km") puis entiers, en toutes lettres.
      .replace(/\b(\d+),(\d+)\b/g, (_, a, b) => `${numberToWords(Number(a))} virgule ${numberToWords(Number(b))}`)
      .replace(/\b\d+\b/g, (n) => numberToWords(Number(n)))
  );
}

function parts(text) {
  return stripAnchors(text)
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
  // Partie absente (aller simple : pas de retour) : pas de fichier, pour ne rien fabriquer.
  if (!out) {
    rmSync(join(outDir, name), { force: true });
    console.log(`${join(outDir, name)} : partie absente, pas de fichier`);
    continue;
  }
  writeFileSync(join(outDir, name), out + "\n", "utf8");
  const words = out.split(/\s+/).filter(Boolean).length;
  console.log(`${join(outDir, name)} : ${out.split("\n\n").length} paragraphes, ${words} mots`);
}
