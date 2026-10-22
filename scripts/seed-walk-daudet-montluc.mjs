// Ajoute (ou remplace) la balade test "daudet-montluc" dans la base, en BROUILLON.
// Le texte ne contient que des faits rattachés à une source ci-dessous.
//
//   node scripts/seed-walk-daudet-montluc.mjs
//
// Lit DATABASE_URL dans .env (jamais affichée). Ré-exécutable : la balade est
// supprimée puis recréée (ses lieux et sources partent avec, par cascade).

import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const env = Object.fromEntries(
  readFileSync(new URL("../.env", import.meta.url), "utf8")
    .split(/\r?\n/)
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).replace(/^"|"$/g, "")]),
);
const sql = neon(env.DATABASE_URL);

const T = (name) => `"ton-quartier-se-la-raconte_${name}"`;

// Tracé de l'aller, calculé une fois (itinéraire piéton OpenStreetMap), [lng, lat].
const route = JSON.parse(readFileSync(new URL("./route-daudet-montluc.json", import.meta.url), "utf8"));

const walk = {
  slug: "daudet-montluc",
  title: "De la rue Alphonse-Daudet à la prison de Montluc",
  neighborhood: "Lyon 7e et 3e",
  // Aller ~1,1 km (14 min) + tour sur place + retour par le même chemin : estimation à confirmer.
  durationMinutes: 45,
  distanceMeters: 2150,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons. Le trajet longe des rues où circulent des voitures : regardez la route plutôt que votre écran.",
  intro: `Départ rue Alphonse-Daudet, dans le 7e arrondissement. La rue est courte : environ 140 mètres. Vous allez marcher un peu plus d’un kilomètre vers l’est, jusqu’au 3e arrondissement, vers un lieu que beaucoup longent sans y entrer : la prison de Montluc.

Le nom vient d’abord d’un fort. Entre 1831 et 1835, l’armée construit le fort Montluc, l’un des ouvrages de la première ceinture de fortifications de Lyon. Il porte le nom de Blaise de Montluc, maréchal de France.

La prison arrive bien plus tard. Elle est construite en 1921, à côté du fort, pour l’armée : une petite prison militaire de 122 cellules individuelles.`,
  tour: `Devant vous, le fort. Il accueille depuis 2007 un hôtel de police. Juste à côté, au 4 rue Jeanne-Hachette, la prison.

Construite en 1921, elle sert peu jusqu’à la Seconde Guerre mondiale. À partir de 1940, le régime de Vichy en fait une prison militaire. En janvier 1943, l’occupant allemand la réquisitionne. Elle passe vite sous l’autorité de la Gestapo de Lyon et de son chef, Klaus Barbie.

Jusqu’en août 1944, près de 10 000 hommes, femmes et enfants y sont enfermés : des résistants, des Juifs, des otages. Parmi eux, Jean Moulin et l’historien Marc Bloch. Pour beaucoup, Montluc est une étape avant la déportation ou l’exécution. Les Allemands quittent la prison le 24 août 1944.

Après la guerre, la prison reste en service jusqu’en 2009. Elle devient un mémorial, inauguré en 2010, puis en 2014 un « haut lieu de la mémoire nationale ».`,
  anecdotes: `Dans la nuit du 24 au 25 août 1943, un résistant condamné à mort, André Devigny, s’évade de Montluc. Pendant environ trois semaines, il a élargi une planche de la porte de sa cellule avec sa cuillère, puis fabriqué des cordes avec des bandes de vêtements, une couverture et du fil de fer de son lit. Son évasion inspire le film de Robert Bresson « Un condamné à mort s’est échappé », sorti en 1956 et récompensé par le prix de la mise en scène au Festival de Cannes en 1957.

Le 6 avril 1944, la Gestapo arrête 44 enfants juifs et 7 adultes dans la colonie d’Izieu. Ils sont conduits à Montluc, où ils restent les 6 et 7 avril, avant d’être envoyés vers Drancy. Aucun des 44 enfants n’a survécu.

En février 1983, à la demande du ministre de la Justice Robert Badinter, Klaus Barbie est enfermé quelques jours à Montluc : un geste symbolique. Son procès s’achève en 1987 par une condamnation à la réclusion criminelle à perpétuité pour crimes contre l’humanité.`,
};

const places = [
  { name: "Rue Alphonse-Daudet (départ)", lat: 45.7512355, lng: 4.8506122, position: 1 },
  { name: "Fort Montluc, 5 rue du Général-Mouton-Duvernet", lat: 45.7520306, lng: 4.8614738, position: 2 },
  { name: "Mémorial national de la prison de Montluc, 4 rue Jeanne-Hachette", lat: 45.7503925, lng: 4.8618764, position: 3 },
];

const ACCESSED = "2026-10-22";
const MINARM = {
  reference: "Ministère des Armées, « Le mémorial national de la prison de Montluc », Chemins de mémoire",
  url: "https://www.defense.gouv.fr/chemins-memoire/tourisme-memoire/lieux-memoire/10-hauts-lieux-memoire-nationale/memorial-national-prison-montluc",
  license: "Licence Ouverte Etalab 2.0",
};
const WP = (title, path) => ({
  reference: `Wikipédia, « ${title} »`,
  url: `https://fr.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});

const sources = [
  {
    claim: "La rue Alphonse-Daudet mesure environ 140 mètres ; le trajet à pied jusqu’à la prison fait environ 1,1 km.",
    reference: "OpenStreetMap (voie n° 4378879) et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap",
    url: "https://www.openstreetmap.org/way/4378879",
    license: "ODbL (© contributeurs OpenStreetMap)",
  },
  {
    claim: "Le fort Montluc est construit entre 1831 et 1835, dans la première ceinture de fortifications de Lyon ; il porte le nom de Blaise de Montluc ; il accueille un hôtel de police depuis 2007.",
    ...WP("Fort Montluc", "Fort_Montluc"),
  },
  {
    claim: "La prison est construite en 1921 ; elle sert peu jusqu’à la Seconde Guerre mondiale ; prison militaire de Vichy à partir de 1940 ; réquisitionnée par l’occupant de janvier 1943 à août 1944, sous l’autorité de la Gestapo de Lyon et de Klaus Barbie.",
    ...MINARM,
  },
  {
    claim: "La prison militaire compte 122 cellules individuelles ; les Allemands la quittent le 24 août 1944 ; le mémorial est inauguré en 2010.",
    ...WP("Prison Montluc", "Prison_Montluc"),
  },
  {
    claim: "Près de 10 000 hommes, femmes et enfants (résistants, Juifs, otages) y sont enfermés, dont Jean Moulin et Marc Bloch ; fermeture en 2009 ; haut lieu de la mémoire nationale en 2014.",
    ...MINARM,
  },
  {
    claim: "Évasion d’André Devigny dans la nuit du 24 au 25 août 1943 ; méthode (cuillère, cordes) ; film de Robert Bresson (1956), prix de la mise en scène à Cannes en 1957.",
    ...WP("André Devigny", "Andr%C3%A9_Devigny"),
  },
  {
    claim: "Rafle d’Izieu le 6 avril 1944 : 44 enfants et 7 adultes arrêtés, passés par Montluc les 6 et 7 avril, puis envoyés vers Drancy ; aucun des 44 enfants n’a survécu.",
    ...WP("Enfants d’Izieu", "Enfants_d%27Izieu"),
  },
  {
    claim: "Klaus Barbie est symboliquement incarcéré à Montluc en février 1983 à la demande de Robert Badinter ; condamné en 1987 à la réclusion criminelle à perpétuité pour crimes contre l’humanité.",
    ...MINARM,
  },
];

await sql.query(`DELETE FROM ${T("walk")} WHERE slug = $1`, [walk.slug]);
const [{ id }] = await sql.query(
  `INSERT INTO ${T("walk")} (slug, title, neighborhood, "durationMinutes", "distanceMeters", "safetyNote", intro, tour, anecdotes, route, status)
   VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,'draft') RETURNING id`,
  [walk.slug, walk.title, walk.neighborhood, walk.durationMinutes, walk.distanceMeters, walk.safetyNote, walk.intro, walk.tour, walk.anecdotes, JSON.stringify(route)],
);
for (const p of places) {
  await sql.query(`INSERT INTO ${T("place")} ("walkId", name, lat, lng, position) VALUES ($1,$2,$3,$4,$5)`, [id, p.name, p.lat, p.lng, p.position]);
}
for (const s of sources) {
  await sql.query(
    `INSERT INTO ${T("source")} ("walkId", claim, reference, url, license, "accessedOn") VALUES ($1,$2,$3,$4,$5,$6)`,
    [id, s.claim, s.reference, s.url, s.license, ACCESSED],
  );
}
console.log(`Balade "${walk.slug}" enregistrée en brouillon (id ${id}) : ${places.length} lieux, ${sources.length} sources, tracé de ${route.length} points.`);
