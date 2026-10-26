// Repères de mise en espace, écrits en tête de paragraphe dans walk.mjs :
//   {@identifiant}   ce paragraphe parle d'un lieu déclaré dans `anchors` (export de walk.mjs)
//   {arrêt}          on demande de s'arrêter au lieu (ou ici) pour écouter : on ne marche plus
//   {reprise}        on demande de repartir
//   {attendre}       le paragraphe précédent demande de mettre l'audio sur pause en marchant
//                    jusqu'au lieu de celui-ci : il commence quand on y arrive
//   {vérifier}       détail visible pris dans OpenStreetMap ou Wikipédia, pas encore vu par
//                    l'autrice : signalé « À vérifier sur place » dans le document de relecture
// Plusieurs repères peuvent se suivre : "{@usine-drd}{arrêt} Arrêtez-vous devant…".
// Ils ne servent qu'à scripts/walks/mise-en-espace.mjs : on les retire partout ailleurs
// (base de données, fichiers pour la voix, page de relecture).

const TAGS = /^(?:\{[^}\n]*\}[ \t]*)+/;

/** Retire les repères en tête de chaque paragraphe (et de chaque ligne). */
export const stripAnchors = (text) => text.replace(new RegExp(TAGS.source, "gm"), "");

const KEYWORDS = ["arrêt", "reprise", "attendre", "vérifier"];

/** Lit les repères d'un paragraphe : { place, stop, resume, wait, verify, unknown, text }. */
export function readTags(paragraph) {
  const head = paragraph.match(TAGS)?.[0] ?? "";
  const tags = [...head.matchAll(/\{([^}\n]*)\}/g)].map((m) => m[1].trim());
  return {
    place: tags.find((t) => t.startsWith("@"))?.slice(1) ?? null,
    stop: tags.includes("arrêt"),
    resume: tags.includes("reprise"),
    wait: tags.includes("attendre"),
    verify: tags.includes("vérifier"),
    unknown: tags.filter((t) => !t.startsWith("@") && !KEYWORDS.includes(t)),
    text: paragraph.slice(head.length),
  };
}
