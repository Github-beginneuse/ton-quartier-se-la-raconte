// Mise en espace d'une balade : vérifie que le texte suit l'ordre du trajet et que chaque
// paragraphe est entendu au bon endroit.
//
//   node scripts/walks/mise-en-espace.mjs <slug> [--mots-par-minute 145] [--vitesse 4.5] [--sans-audio] [--texte <fichier>]
//
// Principe :
// - Un paragraphe qui parle d'un lieu commence par un repère {@identifiant} (voir anchors.mjs).
//   L'identifiant renvoie à `anchors` (export de walk.mjs) : { identifiant: { label, lat, lng } }.
//   Pour trouver les coordonnées : node scripts/walks/anchors-along-route.mjs <slug>.
// - Tracé de chaque partie : intro -> route-aller.json (ou route.json),
//   anecdotes -> route-retour.json (ou route.json parcouru à l'envers). La partie « sur place »
//   (tour) se fait à l'arrêt : seul l'ordre de lecture y compte, rien n'est contrôlé.
// - Le moment où l'on entend un paragraphe vient du nombre de mots lus avant lui (intertitres
//   compris : ils sont lus). Si l'audio de la partie existe dans public/audio/<slug>/, le débit
//   réel en est déduit ; sinon on prend 145 mots par minute (débit mesuré de la voix : 133 à 156 selon les textes).
// - Distance parcourue = temps x vitesse de marche, sauf :
//   . pendant une pause d'observation : l'audio est arrêté, on ne marche pas, rien ne bouge ;
//   . après un repère {arrêt} : on marche jusqu'au lieu du paragraphe, puis on reste sur place
//     jusqu'au repère {reprise} ;
//   . un repère {attendre} : l'audio a été mis sur pause, on a marché jusqu'au lieu du paragraphe,
//     et l'on relance l'écoute en y arrivant.
//
// Verdicts : « trop tard » si le paragraphe commence plus de 30 m après le lieu, « trop tôt »
// s'il commence plus de 150 m avant, « ordre » si le lieu est avant celui du repère précédent.

import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { lineString, point } from "@turf/helpers";
import length from "@turf/length";
import nearestPointOnLine from "@turf/nearest-point-on-line";
import { readTags } from "./anchors.mjs";

const TROP_TARD_M = 30;
const TROP_TOT_M = 150;
const LOIN_DU_TRACE_M = 80;
// Deux lieux à moins de 30 m l’un de l’autre se voient ensemble : leur ordre importe peu.
const ORDRE_TOLERANCE_M = 30;
const DEBIT_MP3_KBPS = 64;

const args = process.argv.slice(2);
const slug = args[0];
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 ? Number(args[i + 1]) : def;
};
if (!slug || slug.startsWith("--")) {
  console.error("Usage: node scripts/walks/mise-en-espace.mjs <slug> [--mots-par-minute 145] [--vitesse 4.5] [--texte <fichier>]");
  process.exit(1);
}
const motsParMinuteDefaut = opt("--mots-par-minute", 145);
const metresParMinute = (opt("--vitesse", 4.5) * 1000) / 60;

const root = new URL("../../", import.meta.url);
const dir = new URL(`./scripts/walks/${slug}/`, root);
const toPath = (u) => decodeURIComponent(u.pathname.replace(/^\/([A-Za-z]:)/, "$1"));
// --texte <fichier> : analyse une version proposée (même forme que walk.mjs) sans toucher à
// walk.mjs. L'audio existant correspond à l'ancien texte : il n'est pas utilisé pour le débit.
const iTexte = args.indexOf("--texte");
const fichierTexte = iTexte >= 0 ? new URL(args[iTexte + 1], pathToFileURL(`${process.cwd()}/`)) : new URL("walk.mjs", dir);
const { walk, anchors = {} } = await import(fichierTexte.href);
const fichierRapport = iTexte >= 0 ? toPath(fichierTexte).replace(/\.mjs$/, ".mise-en-espace.md") : toPath(new URL("mise-en-espace.md", dir));

const readRoute = (name) => {
  const p = new URL(name, dir);
  return existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : null;
};
const full = readRoute("route.json");
const routes = {
  intro: readRoute("route-aller.json") ?? full,
  tour: null,
  anecdotes: readRoute("route-retour.json") ?? (full ? [...full].reverse() : null),
};
const PARTS = [
  ["intro", "Aller", `${slug}-1-aller.mp3`],
  ["tour", "Sur place", `${slug}-2-sur-place.mp3`],
  ["anecdotes", "Retour", `${slug}-3-retour.mp3`],
];

const words = (t) => t.split(/\s+/).filter(Boolean).length;
const fmtMin = (min) => {
  const s = Math.round(min * 60);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
const signed = (n) => `${n > 0 ? "+" : ""}${Math.round(n)} m`;

const lignes = [];
const out = (s = "") => {
  console.log(s);
  lignes.push(s);
};
let problemes = 0;
const inconnus = new Set();

out(`# Mise en espace : ${walk.title}`);
out("");
out(
  `Marche à ${(metresParMinute * 0.06).toFixed(1)} km/h. Trop tard : plus de ${TROP_TARD_M} m après le lieu. ` +
    `Trop tôt : plus de ${TROP_TOT_M} m avant. Écart : position où l’on est quand le paragraphe commence, ` +
    `moins position du lieu (négatif = on n’y est pas encore).`,
);

// Un repère au milieu d'un paragraphe n'est ni compris ni retiré : il serait affiché et lu.
for (const [part, nom] of PARTS) {
  for (const p of walk[part].split(/\n\s*\n/).map((x) => readTags(x.trim()))) {
    if (/\{[^}\n]*\}/.test(p.text)) {
      problemes++;
      out(`Repère au milieu d’un paragraphe (${nom}) : « ${p.text.slice(0, 50)}… ». Le mettre en tête d’un paragraphe.`);
    }
  }
}

for (const [part, nom, mp3Name] of PARTS) {
  const paragraphes = walk[part]
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map(readTags);
  const totalMots = paragraphes.reduce((n, p) => n + words(p.text.replace(/^## /, "")), 0);
  // Partie absente (aller simple : pas de retour) : rien à contrôler.
  if (totalMots === 0) continue;

  const mp3 = new URL(`./public/audio/${slug}/${mp3Name}`, root);
  let motsParMinute = motsParMinuteDefaut;
  let origineDebit = `${motsParMinuteDefaut} mots/min, estimé`;
  // --sans-audio : l'audio existant ne correspond plus au texte (texte modifié, audio à refaire).
  if (iTexte < 0 && !args.includes("--sans-audio") && existsSync(mp3)) {
    const minutesAudio = (statSync(mp3).size * 8) / (DEBIT_MP3_KBPS * 1000) / 60;
    motsParMinute = totalMots / minutesAudio;
    origineDebit = `${Math.round(motsParMinute)} mots/min, mesuré sur l’audio`;
  }

  const route = routes[part];
  const ligne = route ? lineString(route) : null;
  const longueur = ligne ? length(ligne, { units: "meters" }) : 0;
  const positionDe = (a) => {
    const proche = nearestPointOnLine(ligne, point([a.lng, a.lat]), { units: "meters" });
    return { lieuM: proche.properties.location, distanceAuTrace: proche.properties.dist };
  };

  out("");
  out(`## ${nom}`);
  out("");
  out(
    `Texte : ${totalMots} mots, ${fmtMin(totalMots / motsParMinute)} d’écoute (${origineDebit}).` +
      (ligne ? ` Tracé : ${Math.round(longueur)} m, ${fmtMin(longueur / metresParMinute)} de marche.` : " À l’arrêt."),
  );
  if (!ligne) {
    paragraphes.forEach((p) => p.place && !anchors[p.place] && inconnus.add(p.place));
    continue;
  }
  out("");
  out("| # | Audio | Début du paragraphe | On est à | Lieu | Lieu à | Écart | Verdict |");
  out("|---|---|---|---|---|---|---|---|");

  let minute = 0;
  let pos = 0;
  let arret = null; // position du lieu où l'on s'arrête, ou null si l'on marche
  let dernier = null;
  let pauses = 0;
  let sansAudioM = 0; // marche faite audio en pause, jusqu'aux repères {attendre}
  paragraphes.forEach((p, i) => {
    if (p.resume) arret = null;
    const a = p.place ? anchors[p.place] : null;
    const lieu = a ? positionDe(a) : null;
    if (p.wait && lieu) {
      pauses++;
      sansAudioM += Math.max(0, lieu.lieuM - pos);
      pos = Math.max(pos, lieu.lieuM);
    }
    if (p.stop) arret = lieu ? lieu.lieuM : pos;
    if (p.unknown.length) {
      problemes++;
      out(`Repère non reconnu au paragraphe ${nom} ${p.text.slice(0, 30)}… : {${p.unknown.join("}, {")}}`);
    }
    const debut = p.text.replace(/^## /, "→ ").slice(0, 50).replace(/\|/g, "/") + "…";
    const ici = `${Math.round(pos)} m${arret !== null && pos >= arret ? " (arrêt)" : ""}`;
    const colonnes = `| ${i + 1} | ${fmtMin(minute)} | ${debut} | ${ici} |`;

    if (p.place && !a) {
      inconnus.add(p.place);
      problemes++;
      out(`${colonnes} ${p.place} | ? | | repère inconnu |`);
    } else if (lieu) {
      const verdicts = [];
      if (dernier && lieu.lieuM < dernier.lieuM - ORDRE_TOLERANCE_M) verdicts.push(`ORDRE : avant « ${dernier.label} »`);
      const ecart = pos - lieu.lieuM;
      if (ecart > TROP_TARD_M) verdicts.push(`TROP TARD`);
      if (-ecart > TROP_TOT_M) verdicts.push(`TROP TÔT`);
      if (lieu.distanceAuTrace > LOIN_DU_TRACE_M) verdicts.push(`lieu à ${Math.round(lieu.distanceAuTrace)} m du tracé`);
      problemes += verdicts.length;
      out(`${colonnes} ${a.label} | ${Math.round(lieu.lieuM)} m | ${signed(ecart)} | ${verdicts.join(" ; ") || "ok"} |`);
      if (!dernier || lieu.lieuM >= dernier.lieuM) dernier = { lieuM: lieu.lieuM, label: a.label };
    } else {
      out(`${colonnes} | | | |`);
    }

    // Avance dans le temps et sur le tracé. Les pauses d'observation ne comptent pas : l'audio
    // est arrêté, la personne aussi.
    const duree = words(p.text.replace(/^## /, "")) / motsParMinute;
    minute += duree;
    const cible = arret === null ? longueur : Math.max(pos, arret);
    pos = Math.min(pos + duree * metresParMinute, cible, longueur);
  });

  const resteM = longueur - pos;
  out("");
  out(
    resteM > 20
      ? `Fin du texte à ${Math.round(pos)} m : il reste ${Math.round(resteM)} m, soit ${fmtMin(resteM / metresParMinute)} de marche sans audio.`
      : `Le texte couvre tout le tracé${pos >= longueur ? " (il peut même déborder à l’arrivée)" : ""}.`,
  );
  if (pauses) out(`Pauses en marchant (${nom}) : ${pauses}, soit ${Math.round(sansAudioM)} m et ${fmtMin(sansAudioM / metresParMinute)} de marche sans audio.`);
}

out("");
out(
  problemes === 0
    ? "Aucun problème : le texte suit l’ordre du trajet, et chaque paragraphe est entendu au bon endroit."
    : `${problemes} point(s) à corriger. Pistes : déplacer le paragraphe, raccourcir ou allonger ce qui précède, demander de s’arrêter, ou ajouter une pause d’observation.`,
);
if (inconnus.size) out(`Repères à déclarer dans \`anchors\` : ${[...inconnus].join(", ")}.`);

writeFileSync(fichierRapport, lignes.join("\n") + "\n", "utf8");
console.log(`\nRapport enregistré : ${fichierRapport}`);
