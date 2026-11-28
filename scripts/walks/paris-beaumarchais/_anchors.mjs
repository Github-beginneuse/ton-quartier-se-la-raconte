// Calcule les repères de mise en espace de la balade « Beaumarchais » à partir du tracé contrôlé
// (route-aller.json, route-retour.json) et des distances relevées sur ce tracé (adresses de la Base Adresse Nationale
// projetées sur le tracé, le 24/11/2026).
//   node scripts/walks/paris-beaumarchais/_anchors.mjs   (réécrit `anchors` et `places` dans walk.mjs)
import { readFileSync, writeFileSync } from "node:fs";
import along from "@turf/along";
import { lineString } from "@turf/helpers";

const D = new URL("./", import.meta.url);
const A = lineString(JSON.parse(readFileSync(new URL("route-aller.json", D))));
const R = lineString(JSON.parse(readFileSync(new URL("route-retour.json", D))));
const CUT = 830; // m : début du retour, à l’entrée de la place des Vosges
const at = (m) => {
  const c = m < CUT ? along(A, m / 1000).geometry.coordinates : along(R, (m - CUT) / 1000).geometry.coordinates;
  return { lat: +c[1].toFixed(6), lng: +c[0].toFixed(6) };
};
const P = [
  ["depart", 0, "Devant le 52 boulevard Beaumarchais"],
  ["clotilde", 0, "Rue Clotilde-de-Vaux, à côté du n° 52"],
  ["chemin-vert", 5, "Boulevard Beaumarchais, vers la rue du Chemin-Vert"],
  ["rempart", 45, "Boulevard Beaumarchais, après la rue du Chemin-Vert"],
  ["boulangerie", 150, "28 boulevard Beaumarchais, boulangerie"],
  ["wagner", 185, "Rue du Pasteur-Wagner, temple du Foyer de l’Âme"],
  ["propriete", 238, "20 boulevard Beaumarchais, ancienne propriété de Beaumarchais"],
  ["fete", 280, "10 boulevard Beaumarchais"],
  ["traversee", 345, "Bout du boulevard, traversée vers la rue de la Bastille"],
  ["canal", 375, "Traversée du boulevard Beaumarchais"],
  ["bastille", 430, "Place de la Bastille"],
  ["rue-bastille", 450, "Rue de la Bastille"],
  ["statue", 520, "Coin de la rue des Tournelles, statue de Beaumarchais"],
  ["tournelles", 530, "Rue des Tournelles"],
  ["synagogue", 683, "21 bis rue des Tournelles, synagogue"],
  ["mansart", 706, "28 rue des Tournelles, hôtel Mansart"],
  ["ninon", 720, "Rue des Tournelles, vers la rue du Pas-de-la-Mule"],
  ["pas-de-la-mule", 760, "Rue du Pas-de-la-Mule"],
  ["place", 829, "Place des Vosges, coin du n° 22"],
  ["place-retour", 830, "Place des Vosges, coin du n° 22, début du retour"],
  ["ribault", 885, "14 place des Vosges, ancien hôtel de Ribault"],
  ["hugo", 959, "6 place des Vosges, Maison de Victor Hugo"],
  ["roi", 1017, "1 place des Vosges, pavillon du Roi"],
  ["carrousel", 1060, "Place des Vosges, côté sud"],
  ["chaulnes", 1097, "9 place des Vosges, hôtel de Chaulnes"],
  ["francs-bourgeois", 1206, "Place des Vosges, rue des Francs-Bourgeois"],
  ["richelieu", 1250, "21 place des Vosges, ancien hôtel du cardinal de Richelieu"],
  ["reine", 1290, "28 place des Vosges, pavillon de la Reine"],
  ["bearn", 1310, "Rue de Béarn"],
  ["caserne", 1360, "Rue de Béarn, ancienne caserne des Minimes"],
  ["minimes", 1405, "Rue des Minimes"],
  ["minimes-12", 1423, "12 rue des Minimes"],
  ["turenne", 1515, "Rue de Turenne, fontaine de Joyeuse"],
  ["turenne-nom", 1540, "Rue de Turenne"],
  ["saint-gilles", 1600, "Rue Saint-Gilles"],
  ["saint-gilles-17", 1632, "17 rue Saint-Gilles"],
  ["villehardouin", 1693, "Rue Saint-Gilles, rue Villehardouin"],
  ["danse", 1715, "22 rue Saint-Gilles"],
  ["tournelles-2", 1770, "Rue Saint-Gilles, rue des Tournelles"],
  ["retour", 1851, "Bout de la rue Saint-Gilles, traversée du boulevard"],
  ["fin", 1930, "Devant le 52 boulevard Beaumarchais"],
];
const anchors = {};
for (const [id, m, label] of P) anchors[id] = { label, ...at(m) };
const places = [
  ["Départ et arrivée : devant le 52 boulevard Beaumarchais", "depart"],
  ["Boulangerie du 28 boulevard Beaumarchais", "boulangerie"],
  ["Temple du Foyer de l’Âme", "wagner"],
  ["Place de la Bastille", "bastille"],
  ["Statue de Beaumarchais", "statue"],
  ["Synagogue de la rue des Tournelles", "synagogue"],
  ["Maison de Victor Hugo", "hugo"],
  ["Pavillon du Roi", "roi"],
  ["Pavillon de la Reine", "reine"],
  ["Ancienne caserne des Minimes", "caserne"],
  ["Fontaine de Joyeuse", "turenne"],
  ["Rue Saint-Gilles, sur l’emplacement du palais des Tournelles", "saint-gilles"],
].map(([name, id], i) => ({ name, lat: anchors[id].lat, lng: anchors[id].lng, position: i + 1 }));
const W = new URL("walk.mjs", D);
let t = readFileSync(W, "utf8");
const fmt = (o) =>
  "{\n" + Object.entries(o).map(([k, v]) => `  ${JSON.stringify(k)}: { label: ${JSON.stringify(v.label)}, lat: ${v.lat}, lng: ${v.lng} },`).join("\n") + "\n}";
t = t.replace(/export const anchors = \{[^]*?\};\n/, "export const anchors = " + fmt(anchors) + ";\n");
t = t.replace(/export const places = \[[\s\S]*?\];/, "export const places = [\n" + places.map((p) => "  " + JSON.stringify(p).replace(/"(\w+)":/g, "$1: ") + ",").join("\n") + "\n];");
writeFileSync(W, t);
console.log("ok", Object.keys(anchors).length);
