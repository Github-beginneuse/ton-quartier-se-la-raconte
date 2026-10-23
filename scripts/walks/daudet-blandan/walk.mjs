// Balade : de la rue Alphonse-Daudet au parc Blandan, par les noms de rues.
//
// Aller et retour par des chemins différents (route-aller.json, route-retour.json ;
// route.json = les deux mis bout à bout pour la carte).
//   aller  ~1,1 km, 15 min : Daudet, Rachais, Grande Rue de la Guillotière, Victorien-Sardou
//   retour ~1,3 km, 17 min : rue du Repos, rue de la Madeleine, place Saint-Louis, rue de Créqui
// Une ligne commençant par "## " devient un intertitre. Chaque fait est rattaché à une source.

export const walk = {
  slug: "daudet-blandan",
  title: "De la rue Alphonse-Daudet au parc Blandan : qui sont les noms des rues ?",
  neighborhood: "Lyon 7e",
  // Aller 1,1 km (15 min) + parc (~8 min) + retour 1,3 km (17 min).
  durationMinutes: 40,
  distanceMeters: 2400,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons, notamment sur la Grande Rue de la Guillotière et la rue Garibaldi. Dans le parc, partagez les allées avec les vélos et les enfants.",
  thingsToSpot: [
    "Les plaques de rues : beaucoup portent, sous le nom, une ligne qui dit qui était la personne",
    "L’école Jean-Pierre-Veyet, Grande Rue de la Guillotière",
    "L’école Julie-Victoire-Daubié, près de l’entrée du parc",
    "Le long bâtiment de l’ancienne caserne, dans le parc",
    "La plaque du 99e régiment d’infanterie, au retour, près du parc",
    "La façade et les quatre statues de l’église Notre-Dame-Saint-Louis",
  ],
  intro: `## Rue Alphonse-Daudet

Cette balade a un sujet : les noms des rues. Une ville ne choisit pas ses noms de rues au hasard. Ce sont des décisions, prises à un moment donné, pour se souvenir de quelqu’un ou de quelque chose. Et ces décisions changent : vous verrez que certaines rues ont porté plusieurs noms. À l’aller, vous allez rencontrer un écrivain, une rue sans nom de personne, une route très ancienne, un auteur de théâtre et deux pionnières de l’école. Au retour, par un autre chemin, des rues qui parlent de morts, de malades et d’une famille noble.

Premier nom : Alphonse Daudet. Il naît à Nîmes le 13 mai 1840 et meurt à Paris le 16 décembre 1897. Ce que l’on sait moins : il a grandi en partie à Lyon. Sa famille s’y installe en 1849, et il entre en sixième au lycée Ampère. Il en tire un roman autobiographique, « Le Petit Chose », publié en 1868, où le narrateur et sa famille partent pour un « exil à Lyon ». Il est aussi l’auteur des « Lettres de mon moulin » et de « Tartarin de Tarascon ».

## Rue Rachais

Vous passez par la rue Rachais. Ce nom-là, je n’ai pas trouvé de source fiable qui dise d’où il vient : il y a aussi des rues dont on a oublié l’origine.

C’est l’occasion de regarder le quartier. Vous êtes à la Guillotière, un ancien faubourg né au bout du pont sur le Rhône, sur la route de Chambéry et de l’Italie. Il est resté une commune indépendante jusqu’au 24 mars 1852, date à laquelle il est rattaché à Lyon. Le nom même de « Guillotière » reste un mystère : on a parlé de deux aubergistes, Guillot et Thiers, ou des clochettes des mulets, sans preuve.

## Grande Rue de la Guillotière

Vous voici sur la Grande Rue de la Guillotière. Vous allez la suivre sur près de 460 mètres, environ six minutes. Ici, le nom ne désigne pas une personne, mais un lieu et une fonction : c’est la grande rue du faubourg, l’axe autour duquel il s’est construit. Pendant des siècles, le pont de la Guillotière a été le seul passage sur le Rhône, et cette entrée dans Lyon par l’est était l’affaire des aubergistes et des cabaretiers qui accueillaient les voyageurs.

Sur votre chemin, cherchez l’école Jean-Pierre-Veyet, au numéro 128. Le groupe scolaire est ancien : ses plans, signés par l’architecte Bellemain, datent de 1884. Qui était Jean-Pierre Veyet ? Les sources ouvertes en disent très peu, et je ne vous raconterai pas ce que je n’ai pas pu vérifier. C’est un bon exemple d’une question que pose chaque plaque de rue ou d’école : on donne un nom pour honorer quelqu’un, puis, avec le temps, on oublie qui c’était. Si vous connaissez son histoire, elle a sa place ici.

Profitez de cette longue ligne droite pour lever les yeux vers les plaques de rues que vous croisez. Beaucoup portent, sous le nom, une petite ligne d’explication : une date, un métier, une raison. À Lyon, la rue Pauline-Kergomard, toute proche de votre trajet, porte ainsi la mention « pionnière de l’école maternelle en France ».

Pauline Kergomard, justement. Elle naît à Bordeaux le 24 avril 1838. À cette époque, les tout-petits des familles populaires sont accueillis dans des « salles d’asile », pensées surtout pour les garder. En 1881, les écoles maternelles sont créées, et Jules Ferry la nomme inspectrice générale. Elle joue un rôle décisif dans leur mise en place, et elle occupe ce poste jusqu’en 1917. Elle meurt en 1925.

## Rue Victorien-Sardou

Tournez dans la rue Victorien-Sardou. Victorien Sardou naît à Paris le 5 septembre 1831 et meurt à Paris en 1908. C’est un auteur de théâtre très célèbre en son temps, élu à l’Académie française en 1877. Vous connaissez peut-être, sans le savoir, l’une de ses pièces : « La Tosca », en 1887. Le compositeur Giacomo Puccini en a tiré l’opéra « Tosca », créé en 1900. Il a aussi écrit « Madame Sans-Gêne ».

## Esplanade Sardou, vers le parc

En approchant du parc, cherchez l’école Julie-Victoire-Daubié. Ce nom mérite qu’on s’y arrête, car il a un lien direct avec Lyon.

Julie-Victoire Daubié naît le 26 mars 1824 dans les Vosges. À son époque, aucune femme n’a jamais passé le baccalauréat en France. Elle s’inscrit aux épreuves à la faculté des lettres de Lyon. Les écrits ont lieu le 16 août 1861, et le 17 août 1861, elle devient la première femme bachelière de France. Ce n’est pas son seul combat : en 1859, un essai sur la condition des femmes pauvres lui vaut le premier prix d’un concours de l’Académie des sciences, belles-lettres et arts de Lyon ; il deviendra le livre « La Femme pauvre au XIXe siècle ». Le 28 octobre 1871, elle devient aussi la première femme licenciée ès lettres. Elle meurt en 1874, à 50 ans. Une école primaire porte son nom ici, et un bâtiment de l’université Lyon 1 depuis 2008.

Deux femmes qui ont ouvert l’école aux filles et aux tout-petits, à quelques rues l’une de l’autre : les noms de rues racontent aussi ce qu’une ville choisit de célébrer.

Vous entrez dans le parc.`,
  tour: `## Le parc Blandan

Vous êtes dans le parc Blandan, 17 hectares, le troisième plus grand parc de Lyon après le parc de la Tête d’Or et le parc Henry-Chabert. Il n’a rien d’un parc ordinaire : c’est une ancienne forteresse militaire.

Le site était d’abord le fort Lamothe, construit de 1831 à 1853 sous la direction du général Rohault de Fleury. Il fait partie de la première ceinture de fortifications de Lyon, comme le fort Montluc, un peu plus au nord. Sa construction a coûté 1 990 000 francs.

Cherchez des yeux le très long bâtiment de la caserne. Au moment de sa construction, ce casernement de 230 mètres de long était le plus long de France. En 1864, la caserne pouvait loger 1 193 hommes. Elle accueille aujourd’hui des logements étudiants.

Au centre du fort, on a conservé un bâtiment plus ancien : le château de la Motte. Il doit son nom à la « motte castrale » sur laquelle il est bâti, une butte de terre artificielle qui portait autrefois une fortification. Pendant la vie militaire du fort, il loge les officiers. Il est classé monument historique depuis le 4 novembre 1983.

Et le nom du parc ? En 1942, à l’occasion du centenaire de sa mort, le fort prend le nom du « sergent Blandan ». Jean-Pierre-Hippolyte Blandan est né à Lyon en 1819. Engagé dans l’armée à 18 ans, il part pour la conquête de l’Algérie. Le 11 avril 1842, son détachement, qui escorte le courrier entre Boufarik et Béni Méred, est attaqué par environ 300 cavaliers. Blandan est mortellement blessé. Quand les renforts arrivent, seuls cinq hommes tiennent encore debout. Le nom du parc rappelle donc un épisode de la conquête coloniale de l’Algérie : un nom de lieu dit aussi quelque chose de l’époque qui l’a choisi, ici les années 1940.

Le site est longtemps resté militaire. Le Grand Lyon l’achète le 4 juillet 2007 et en prend possession en 2008. Le parc ouvre au public le 13 septembre 2013. Sa partie centrale ouvre en septembre 2014, et la partie nord, autour de l’ancien fort, le 17 mai 2019. Cherchez aussi, au fil des allées, les vestiges qui ont été conservés, comme une ancienne sirène d’alerte.`,
  anecdotes: `## Vers la rue du Repos

Pour le retour, on prend un autre chemin. Sortez du parc en direction de la rue du Repos.

Près de la sortie, cherchez une plaque. Elle dit, en substance : « En août 1914, le 99e régiment d’infanterie, en garnison à Lyon, partit pour le front pour défendre la France. » Elle a été posée le 6 septembre 2014, cent ans plus tard. La caserne que vous venez de quitter était donc, en 1914, un point de départ pour la guerre.

## Rue du Repos

Vous voici rue du Repos. Le « repos », dans un nom de rue, désigne souvent celui des morts : ces rues se trouvent généralement près d’un cimetière. Pour celle-ci, je n’ai pas trouvé de source qui le dise noir sur blanc, mais le voisinage parle de lui-même : l’ancien cimetière de la Guillotière, l’un des plus anciens de Lyon, ouvert en 1822, avait son entrée principale sur cette rue. Elle n’est plus aujourd’hui qu’une porte secondaire ; l’entrée actuelle se trouve boulevard des Tchécoslovaques.

Dans ce cimetière reposent des familles lyonnaises connues, comme les Babolat ou les Combalot. Et un nom qui fait écho à une autre histoire : le docteur Dugoujon. C’est chez lui, à Caluire, que Jean Moulin a été arrêté le 21 juin 1943, avant d’être enfermé à la prison de Montluc. Si vous avez fait la balade vers Montluc, vous connaissez la suite.

En traversant la rue Garibaldi, une autre couche d’histoire : sous l’immeuble du numéro 360, à quelques pas, se trouvait un cimetière encore plus ancien. Les hôpitaux de Lyon y enterrent leurs morts à partir de 1696, et jusqu’en 1866. Il était situé entre le château de la Motte, que vous venez de voir, et l’ancienne maladrerie de la Madeleine. Une maladrerie, c’est un établissement où l’on isolait les malades, notamment les lépreux.

## Rue de la Madeleine

Vous voici justement rue de la Madeleine. La maladrerie de la Madeleine se trouvait dans ce secteur, et le cimetière des hôpitaux était bordé, à l’ouest, par la rue de la Madeleine. Les noms de rues gardent parfois la mémoire de bâtiments disparus depuis longtemps.

## Place Saint-Louis

Arrêtez-vous un instant devant l’église Notre-Dame-Saint-Louis. Elle est construite de 1842 à 1847 par l’architecte Christophe Crépet, dans un style néoclassique. Regardez la façade : deux étages, une porte centrale en arc, encadrée de pilastres, et un fronton triangulaire surmonté d’une croix. Sa seule décoration, ce sont les statues des quatre évangélistes, dans les niches. Le clocher, à quatre étages, se trouve à l’extrémité est du bas-côté nord.

L’église remplace une chapelle devenue trop petite pour un quartier très peuplé, celle des Franciscains, dédiée à saint Louis. La paroisse de la Guillotière, elle, remonte au XVIIe siècle : une chapelle dédiée à Notre-Dame de Grâce y est construite en 1619. D’où le double nom de l’église, et celui de la place.

Dans le quartier, vous croisez plusieurs écoles catholiques privées, comme le collège Saint-Louis de la Guillotière ou l’école Notre-Dame-Saint-Joseph. On entend parfois dire d’une école qu’elle est « jésuite ». Qu’est-ce que cela veut dire ? Les jésuites sont les membres de la Compagnie de Jésus, un ordre religieux catholique fondé par Ignace de Loyola et approuvé par le pape en 1540. Le surnom « jésuite », qui apparaît vers 1545, n’a jamais été officiel. Très vite, l’enseignement devient leur activité principale : à la fin du XVIe siècle, ils tiennent des collèges dans toute l’Europe. Leur histoire est mouvementée : chassés de France en 1764, supprimés par le pape en 1773, ils sont rétablis en 1814. Une école jésuite est donc une école fondée ou tenue par cet ordre. Pour les écoles de ce trajet, je n’ai pas trouvé de source qui dise qui les a fondées : je ne leur attribue donc pas cette étiquette.

## Rue de Créqui

Dernière rue : la rue de Créqui. Elle a changé plusieurs fois de nom. En 1848, elle s’appelle rue de la Concorde. Sa partie sud, celle où vous êtes, porte le nom de rue des Martyrs entre 1872 et 1874. Elle devient la rue de Créqui en 1878, en hommage à une famille noble de l’Artois, et plus précisément à Charles Ier de Créquy, duc de Lesdiguières, lieutenant général du Dauphiné, mort en 1638. En 1890, c’est le conseil municipal qui approuve son prolongement : derrière chaque nom de rue, il y a une décision publique.

## Rue Alphonse-Daudet

Vous voici revenus à votre point de départ. En une quarantaine de minutes, vous avez croisé un écrivain qui a grandi à Lyon, une route de voyageurs, un auteur de théâtre, deux femmes qui ont ouvert l’école à toutes et à tous, un sergent de la conquête de l’Algérie, des morts, des malades, un ordre religieux et une famille noble.

Les noms de rues ne sont pas neutres. Ils disent qui une ville a voulu honorer, à quel moment, et parfois ce qu’elle a oublié. La prochaine fois que vous lirez une plaque de rue, demandez-vous : qui était-ce, et qui a décidé de s’en souvenir ?`,
};

export const places = [
  { name: "Rue Alphonse-Daudet (départ et arrivée)", lat: 45.7517221, lng: 4.848997, position: 1 },
  { name: "École Jean-Pierre-Veyet, Grande Rue de la Guillotière", lat: 45.749939, lng: 4.851265, position: 2 },
  { name: "École Julie-Victoire-Daubié", lat: 45.747224, lng: 4.854836, position: 3 },
  { name: "Parc Blandan", lat: 45.7451691, lng: 4.8545946, position: 4 },
  { name: "Plaque du 99e régiment d’infanterie (retour)", lat: 45.745875, lng: 4.85146, position: 5 },
  { name: "Rue du Repos et ancien cimetière (retour)", lat: 45.747354, lng: 4.848815, position: 6 },
  { name: "Église Notre-Dame-Saint-Louis (retour)", lat: 45.750806, lng: 4.848115, position: 7 },
];

const WP = (title, path, lang = "fr") => ({
  reference: `Wikipédia${lang === "en" ? " (anglais)" : ""}, « ${title} »`,
  url: `https://${lang}.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});

export const accessedOn = "2026-10-23";

export const sources = [
  { claim: "Tracés aller et retour, longueurs, temps de marche, ordre des rues.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "Alphonse Daudet : naissance, mort, installation à Lyon en 1849, lycée Ampère, œuvres.", ...WP("Alphonse Daudet", "Alphonse_Daudet") },
  { claim: "« Le Petit Chose » : roman autobiographique de 1868, « exil à Lyon ».", ...WP("Le Petit Chose", "Le_Petit_Chose") },
  { claim: "La Guillotière : faubourg de tête de pont, route de Chambéry et de l’Italie, aubergistes et cabaretiers, seul pont sur le Rhône, rattachement à Lyon le 24 mars 1852, hypothèses sur le nom.", ...WP("La Guillotière", "La_Guilloti%C3%A8re") },
  { claim: "Groupe scolaire Jean-Pierre-Veyet : plans de l’architecte Bellemain datés de 1884.", reference: "Inventaire général du patrimoine culturel, Région Auvergne-Rhône-Alpes", url: "https://patrimoine.auvergnerhonealpes.fr/illustration/pdf/ad57f4cd-8a52-4d5c-add4-bf329ecb306b/ivr8420166901624nuca.pdf", license: null },
  { claim: "École maternelle Jean-Pierre-Veyet, 128 Grande Rue de la Guillotière.", reference: "Ville de Lyon, fiche « École maternelle Jean-Pierre Veyet »", url: "https://www.lyon.fr/node/29193", license: null },
  { claim: "Pauline Kergomard : naissance à Bordeaux, salles d’asile, création des écoles maternelles en 1881, inspectrice générale jusqu’en 1917, plaque lyonnaise « pionnière de l’école maternelle en France ».", ...WP("Pauline Kergomard", "Pauline_Kergomard") },
  { claim: "Victorien Sardou : naissance, mort, Académie française (1877), « La Tosca » (1887) et l’opéra de Puccini (1900), « Madame Sans-Gêne ».", ...WP("Victorien Sardou", "Victorien_Sardou") },
  { claim: "Julie-Victoire Daubié : première bachelière de France à Lyon le 17 août 1861, prix de l’Académie de Lyon en 1859, « La Femme pauvre au XIXe siècle », première licenciée ès lettres en 1871, bâtiment de Lyon 1 en 2008.", ...WP("Julie-Victoire Daubié", "Julie-Victoire_Daubi%C3%A9") },
  { claim: "Parc Blandan : 17 hectares, troisième parc de Lyon, ouverture le 13 septembre 2013, parties centrale (2014) et nord (17 mai 2019), caserne de 230 m devenue logements étudiants, château de la Motte.", ...WP("Parc Blandan", "Parc_Blandan") },
  { claim: "Fort Lamothe : construction de 1831 à 1853 sous Rohault de Fleury, coût, première ceinture, casernement de 230 m le plus long de France, 1 193 hommes en 1864, nom du sergent Blandan en 1942, achat par le Grand Lyon en 2007, château de la Motte classé le 4 novembre 1983.", ...WP("Fort Lamothe", "Fort_Lamothe") },
  { claim: "Sergent Blandan : né à Lyon en 1819, combat de Béni Méred le 11 avril 1842, environ 300 cavaliers, cinq hommes debout à l’arrivée des renforts.", ...WP("Sergent Blandan", "Sergent_Blandan", "en") },
  { claim: "Texte de la plaque du 99e régiment d’infanterie (août 1914, posée le 6 septembre 2014) et vestige de sirène dans le parc.", reference: "Données OpenStreetMap (texte relevé, à vérifier sur place)", url: "https://www.openstreetmap.org/node/6367017834", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "« Rue du Repos » : nom généralement donné près d’un cimetière.", ...WP("Rue du Repos", "Rue_du_Repos") },
  { claim: "Ancien cimetière de la Guillotière : ouvert en 1822, entrée d’origine rue du Repos, sépultures (Babolat, Combalot, docteur Dugoujon), entrée actuelle boulevard des Tchécoslovaques.", reference: "Ville de Lyon, « Cimetière de la Guillotière ancien »", url: "https://www.lyon.fr/lieu/cimetieres/cimetiere-de-la-guillotiere-ancien", license: null },
  { claim: "Arrestation de Jean Moulin chez le docteur Dugoujon à Caluire le 21 juin 1943, puis Montluc.", ...WP("Jean Moulin", "Jean_Moulin") },
  { claim: "Cimetière des hôpitaux (1696-1866) sous le 360 rue Garibaldi, entre le château de la Motte et l’ancienne maladrerie de la Madeleine, bordé par la rue de la Madeleine et la rue du Repos.", reference: "Bibliothèque municipale de Lyon, Guichet du savoir, question n° 137703", url: "https://www.guichetdusavoir.org/question/voir/137703", license: null },
  { claim: "Église Notre-Dame-Saint-Louis : construite de 1842 à 1847 par Christophe Crépet, néoclassique, façade, statues des évangélistes, clocher, chapelle des Franciscains, paroisse du XVIIe siècle, chapelle de 1619.", ...WP("Église Notre-Dame Saint-Louis de Lyon", "%C3%89glise_Notre-Dame_Saint-Louis_de_Lyon") },
  { claim: "Compagnie de Jésus : fondation par Ignace de Loyola, approbation en 1540, surnom vers 1545, vocation enseignante, expulsion de France en 1764, suppression en 1773, rétablissement en 1814.", ...WP("Compagnie de Jésus", "Compagnie_de_J%C3%A9sus") },
  { claim: "Rue de Créqui : rue de la Concorde (1848), rue des Martyrs pour la partie sud (1872-1874), nom actuel en 1878 en hommage à la famille de Créquy et à Charles Ier de Créquy, prolongement approuvé par le conseil municipal en 1890.", ...WP("Rue de Créqui", "Rue_de_Cr%C3%A9qui") },
];
