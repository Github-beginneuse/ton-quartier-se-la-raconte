// Calcule les repères de mise en espace de la balade « Sèvres » à partir du tracé contrôlé
// (route-aller.json, route-retour.json) et des distances relevées sur ce tracé (adresses de la
// Base Adresse Nationale et voies OpenStreetMap projetées sur le tracé, le 21/11/2026).
//   node scripts/walks/sevres/_anchors.mjs   (réécrit `anchors` et `places` dans walk.mjs)
import { readFileSync, writeFileSync } from "node:fs";
import along from "@turf/along";
import { lineString } from "@turf/helpers";

const D = new URL("./", import.meta.url);
const A = lineString(JSON.parse(readFileSync(new URL("route-aller.json", D))));
const R = lineString(JSON.parse(readFileSync(new URL("route-retour.json", D))));
const at = (L, m) => {
  const c = along(L, m / 1000).geometry.coordinates;
  return { lat: +c[1].toFixed(6), lng: +c[0].toFixed(6) };
};
const P = [
  ["depart", "a", 0, "Grande Rue, devant le n° 110"],
  ["grande-rue", "a", 3, "Grande Rue, vers l’église"],
  ["odic", "a", 25, "Grande Rue, face au square du Docteur-Odic"],
  ["fontaine-amour", "a", 70, "89 Grande Rue, ancienne fontaine d’Amour"],
  ["onze-novembre", "a", 105, "Traversée de la Grande Rue, place du 11-Novembre"],
  ["passage", "a", 170, "Bas de la place du 11-Novembre, passage vers l’église"],
  ["chateau", "a", 185, "Passage vers l’église, au-dessus de l’avenue de l’Europe"],
  ["colombier", "a", 265, "Place du Colombier, devant la porte de l’église Saint-Romain"],
  ["eglise-rue", "a", 278, "Rue de l’Église, le long de l’église"],
  ["chevet", "a", 340, "Rue de l’Église, derrière l’église"],
  ["caves-entree", "a", 365, "Grande Rue, traversée vers la rue des Caves du Roi"],
  ["caves", "a", 395, "Rue des Caves du Roi"],
  ["brasserie", "a", 470, "Rue des Caves du Roi, vers le milieu"],
  ["pointe", "a", 552, "Angle de la rue des Caves du Roi et de la ruelle de la Pointe"],
  ["ville-davray", "a", 620, "Rue de Ville-d’Avray"],
  ["escalier-cb", "a", 640, "Traversée de la rue de Ville-d’Avray, escalier de la Croix-Bosset"],
  ["escalier", "a", 700, "Escalier de la Croix-Bosset"],
  ["croix-bosset", "a", 765, "Haut de l’escalier, rue de la Croix-Bosset"],
  ["plaque", "a", 878, "14 rue de la Croix-Bosset, plaque d’Yvonne et Roger Hagnauer"],
  ["depart-retour", "r", 0, "14 rue de la Croix-Bosset"],
  ["glatigny", "r", 147, "Haut de l’escalier Albert-Glatigny"],
  ["chatres", "r", 372, "Coin de la rue de la Croix-Bosset et de la rue des Châtres-Sacs"],
  ["coteau", "r", 440, "Rue des Châtres-Sacs, sur le coteau"],
  ["gigot", "r", 510, "Haut de l’escalier Raymond-Gigot"],
  ["grande-rue-bas", "r", 610, "Bas de l’escalier, Grande Rue"],
  ["montespan", "r", 672, "164 Grande Rue, hôtel Montespan"],
  ["lorin", "r", 840, "154-156 Grande Rue, ancienne blanchisserie Lorin"],
  ["gallardon", "r", 892, "Face au 123 Grande Rue et à la rue de la Garenne, ancien carrefour de Gallardon"],
  ["peri", "r", 955, "Place Gabriel-Péri"],
  ["pompe", "r", 1010, "118 Grande Rue"],
  ["vernant", "r", 1044, "112 Grande Rue, plaque de Jean-Pierre Vernant"],
  ["fin", "r", 1110, "Grande Rue, devant le n° 110"],
];
const anchors = {};
for (const [id, p, m, label] of P) anchors[id] = { label, ...at(p === "a" ? A : R, m) };
const places = [
  ["Départ et arrivée : Grande Rue, devant le n° 110", "depart"],
  ["Église Saint-Romain, place du Colombier", "colombier"],
  ["Rue des Caves du Roi", "caves"],
  ["Ancienne propriété Gravant", "pointe"],
  ["Plaque d’Yvonne et Roger Hagnauer", "plaque"],
  ["Hôtel Montespan", "montespan"],
  ["Plaque de Jean-Pierre Vernant", "vernant"],
].map(([name, id], i) => ({ name, lat: anchors[id].lat, lng: anchors[id].lng, position: i + 1 }));
const W = new URL("walk.mjs", D);
let t = readFileSync(W, "utf8");
const fmt = (o) =>
  "{\n" + Object.entries(o).map(([k, v]) => `  ${JSON.stringify(k)}: { label: ${JSON.stringify(v.label)}, lat: ${v.lat}, lng: ${v.lng} },`).join("\n") + "\n}";
t = t.replace(/export const anchors = \{[^]*?\n\};\n/, "export const anchors = " + fmt(anchors) + ";\n");
t = t.replace(/export const places = \[[\s\S]*?\];/, "export const places = [\n" + places.map((p) => "  " + JSON.stringify(p).replace(/"(\w+)":/g, "$1: ") + ",").join("\n") + "\n];");
writeFileSync(W, t);
console.log("ok", Object.keys(anchors).length);
