// Rapport « prêt pour l'audio » : remplit la liste de contrôle de la charte (section 7) avant la
// fabrication. Ce qu'un outil peut vérifier est coché ou signalé ; le reste est laissé à l'autrice.
//
//   node scripts/walks/pret-pour-audio.mjs <slug>
//
// Vérifie : mise en espace (relancée), contrôle du tracé (controle-trace.md), répétitions d'un même
// nom propre, nombre de dates par paragraphe, sigles, parenthèses et tirets, paragraphes trop longs,
// durée annoncée, paragraphes à vérifier sur place, sources présentes.
// Écrit scripts/walks/<slug>/pret-pour-audio.md.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { lineString } from "@turf/helpers";
import length from "@turf/length";
import { readTags, stripAnchors } from "./anchors.mjs";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: node scripts/walks/pret-pour-audio.mjs <slug>");
  process.exit(1);
}
const MOTS_PAR_MINUTE = 145;
const METRES_PAR_MINUTE = 75; // 4,5 km/h
const FENETRE_REPETITION = 60; // mots
const REPETITIONS_MAX = 2; // un même nom propre plus de 2 fois dans 60 mots
const DATES_MAX = 2; // charte : une ou deux dates par histoire
const PARAGRAPHE_MAX = 120; // mots
const ECART_DUREE_MAX = 5; // minutes

const dir = new URL(`./${slug}/`, import.meta.url);
const { walk, sources = [] } = await import(pathToFileURL(fileURLToPath(new URL("walk.mjs", dir))).href);
const PARTS = [
  ["intro", "En chemin"],
  ["tour", "Sur place"],
  ["anecdotes", "Au retour"],
].filter(([k]) => stripAnchors(walk[k]).trim());

const words = (t) => t.split(/\s+/).filter(Boolean);
const paragraphs = (k) =>
  walk[k]
    .split(/\n\s*\n/)
    .map((p) => readTags(p.trim()))
    .filter((p) => p.text.trim() && !p.text.startsWith("## "));
const extrait = (t) => `« ${t.slice(0, 60)}… »`;

const sections = [];
const section = (titre, ok, details = []) => sections.push({ titre, ok, details });

// 1. Mise en espace.
const me = execFileSync(process.execPath, [fileURLToPath(new URL("mise-en-espace.mjs", import.meta.url)), slug], { encoding: "utf8" });
const meOk = me.includes("Aucun problème");
section(
  "Le rapport de mise en espace ne signale plus de problème",
  meOk,
  me.split("\n").filter((l) => /TROP|ORDRE|repère inconnu|Repère au milieu|Pauses en marchant|il reste/.test(l)),
);

// 2. Contrôle du tracé.
const ct = new URL("controle-trace.md", dir);
if (!existsSync(ct)) section("Le tracé a été contrôlé (controle-trace.mjs)", false, ["Lancer : node scripts/walks/controle-trace.mjs " + slug]);
else {
  const t = readFileSync(ct, "utf8");
  section("Le tracé a été contrôlé (controle-trace.mjs)", t.includes("Aucun point à vérifier"), t.split("\n").filter((l) => l.startsWith("- ") && !l.includes("Aucun")).slice(0, 20));
}

// 3. Répétitions d'un même nom propre (hors début de phrase).
const repetitions = [];
for (const [k, nom] of PARTS) {
  const tokens = words(stripAnchors(walk[k]).replace(/^## .*$/gm, ""));
  const propres = tokens.map((w, i) => {
    const debut = i === 0 || /[.!?:«»]$/.test(tokens[i - 1]);
    // Nom propre, composé compris (« Henri-Barbusse »), sans l'élision qui suit (« Gargan’s » n'existe pas, mais « L’Erstein » si).
    const m = w.match(/^[«(]?(\p{Lu}\p{Ll}+(?:-\p{Lu}?\p{Ll}+)*)/u);
    return m && m[1].length >= 4 && !debut ? m[1] : null;
  });
  const vus = new Set();
  propres.forEach((n, i) => {
    if (!n || vus.has(`${n}@${Math.floor(i / FENETRE_REPETITION)}`)) return;
    const fois = propres.slice(i, i + FENETRE_REPETITION).filter((x) => x === n).length;
    if (fois > REPETITIONS_MAX) {
      repetitions.push(`${nom} : « ${n} » ${fois} fois en ${FENETRE_REPETITION} mots, vers « ${tokens.slice(i, i + 8).join(" ")}… »`);
      vus.add(`${n}@${Math.floor(i / FENETRE_REPETITION)}`);
    }
  });
}
section(`Pas de nom propre répété plus de ${REPETITIONS_MAX} fois en ${FENETRE_REPETITION} mots`, repetitions.length === 0, repetitions);

// 4. Dates : pas plus de deux par paragraphe.
const dates = [];
for (const [k, nom] of PARTS) {
  for (const p of paragraphs(k)) {
    const annees = new Set(p.text.match(/\b(1[0-9]{3}|20[0-9]{2})\b/g) ?? []);
    if (annees.size > DATES_MAX) dates.push(`${nom} : ${[...annees].join(", ")} dans ${extrait(p.text)}`);
  }
}
section(`Pas plus de ${DATES_MAX} dates par paragraphe`, dates.length === 0, dates);

// 5. Sigles (à expliquer à l'oral, et à épeler dans la liste des prononciations si besoin).
const sigles = new Set();
for (const [k] of PARTS) {
  for (const m of stripAnchors(walk[k]).matchAll(/\b[A-Z]{2,}[0-9]*\b/g)) if (!/^[IVXLC]+$/.test(m[0])) sigles.add(m[0]);
}
// Un sigle présent dans la liste PRONONCIATIONS de l'export est épelé à l'oral ; reste à vérifier qu'il est expliqué.
const prononciations = readFileSync(fileURLToPath(new URL("export-audio-text.mjs", import.meta.url)), "utf8");
const nonEpeles = [...sigles].filter((s) => !prononciations.includes(`\\b${s}\\b`));
section(
  "Sigles épelés à l'oral (liste PRONONCIATIONS) ; leur explication reste à vérifier",
  nonEpeles.length === 0,
  sigles.size ? [`Sigles trouvés : ${[...sigles].join(", ")}.${nonEpeles.length ? ` À ajouter à PRONONCIATIONS : ${nonEpeles.join(", ")}.` : ""}`] : [],
);

// 6. Écriture pour l'oreille : parenthèses, tirets cadratins, apostrophes droites, paragraphes trop longs.
const ecriture = [];
for (const [k, nom] of PARTS) {
  for (const p of paragraphs(k)) {
    if (/[()]/.test(p.text)) ecriture.push(`${nom} : parenthèse dans ${extrait(p.text)}`);
    if (/—/.test(p.text)) ecriture.push(`${nom} : tiret cadratin dans ${extrait(p.text)}`);
    if (/'/.test(p.text)) ecriture.push(`${nom} : apostrophe droite dans ${extrait(p.text)}`);
    if (words(p.text).length > PARAGRAPHE_MAX) ecriture.push(`${nom} : paragraphe de ${words(p.text).length} mots, ${extrait(p.text)}`);
  }
}
section("Écrit pour l'oreille : ni parenthèse, ni tiret cadratin, ni apostrophe droite, paragraphes courts", ecriture.length === 0, ecriture);

// 7. Durée annoncée : marche + lecture sur place + pauses d'observation (une minute chacune).
const readRoute = (n) => (existsSync(new URL(n, dir)) ? JSON.parse(readFileSync(new URL(n, dir), "utf8")) : null);
const marcheM = ["route-aller.json", "route-retour.json"].map(readRoute).filter(Boolean).reduce((n, r) => n + length(lineString(r), { units: "meters" }), 0)
  || length(lineString(readRoute("route.json")), { units: "meters" });
const observation = PARTS.reduce((n, [k]) => n + (walk[k].match(/prenez le temps de regarder/g) ?? []).length, 0);
const surPlace = words(stripAnchors(walk.tour)).length / MOTS_PAR_MINUTE;
const estimee = marcheM / METRES_PAR_MINUTE + surPlace + observation;
section(
  `La durée annoncée (${walk.durationMinutes} min) correspond à l'estimation (écart de ${ECART_DUREE_MAX} min au plus)`,
  Math.abs(estimee - walk.durationMinutes) <= ECART_DUREE_MAX,
  [`Estimation : ${Math.round(estimee)} min (${Math.round(marcheM)} m de marche, ${Math.round(surPlace)} min d'écoute sur place, ${observation} pause(s) d'observation).`],
);

// 8. Sources.
section("Chaque fait a sa source (présence vérifiée ; leur exactitude reste à relire)", sources.length > 0, [`${sources.length} source(s) déclarée(s).`]);

// 9. À vérifier sur place.
const aVerifier = PARTS.flatMap(([k, nom]) => paragraphs(k).filter((p) => p.verify).map((p) => `${nom} : ${extrait(p.text)}`));

const lignes = [`# Prêt pour l'audio ? ${walk.title}`, ""];
for (const s of sections) {
  lignes.push(`- [${s.ok ? "x" : " "}] ${s.titre}${s.ok ? "" : " : **à corriger**"}`);
  for (const d of s.details) lignes.push(`  - ${d}`);
}
lignes.push(
  "",
  "## À faire par l'autrice",
  "",
  "- [ ] Relire le texte (relecture.md) et le valider.",
  "- [ ] Vérifier l'exactitude des sources des faits importants.",
  "- [ ] Lire le texte à voix haute.",
  ...(aVerifier.length ? ["", "## À vérifier pendant la marche test", "", ...aVerifier.map((v) => `- ${v}`)] : []),
);
const aCorriger = sections.filter((s) => !s.ok).length;
lignes.push("", aCorriger ? `**${aCorriger} point(s) à corriger avant de fabriquer l'audio.**` : "**Tous les contrôles automatiques sont passés.**");

writeFileSync(new URL("pret-pour-audio.md", dir), lignes.join("\n") + "\n", "utf8");
console.log(lignes.join("\n"));
console.log(`\nRapport enregistré : scripts/walks/${slug}/pret-pour-audio.md`);
