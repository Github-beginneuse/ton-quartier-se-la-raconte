// Balade : de l'église Notre-Dame-de-Lourdes aux pavillons de la Fourche (Les Pavillons-sous-Bois).
// Fil rouge : deux pavillons de garde de 1770 ont donné son nom à une ville née en 1905.
// Écrite selon docs/charte-ecriture.md (ton conteuse, écrit pour l'oreille, mise en espace).
// Départ choisi par l'autrice : devant l'église, à 140 m de l'adresse de la demande (jamais citée).
//
// Boucle, aller et retour différents (route-aller.json, route-retour.json ; route.json = les deux).
//   aller  ~710 m, 9 min : allée Émile-Zola, allée du Chevalier-de-la-Barre, allée
//          Pierre-et-Marie-Curie, avenue Aristide-Briand, la Fourche
//   sur place ~6 min : les deux pavillons de garde
//   retour ~960 m, 13 min : avenue Jean-Jaurès (ancienne allée du château), allée
//          Jean-Baptiste-Clément, rond-point du 11-Novembre, allée Émile-Zola
// Une ligne commençant par "## " devient un intertitre. Chaque fait est rattaché à une source.
// Repères de mise en espace ({@lieu}, {arrêt}, {reprise}, {attendre}, {vérifier}) : scripts/walks/anchors.mjs.

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";

export const walk = {
  slug: "pavillons-sous-bois-la-fourche",
  title: "De l’église Notre-Dame-de-Lourdes à la Fourche : les deux pavillons qui ont donné leur nom à la ville",
  neighborhood: "Les Pavillons-sous-Bois (93)",
  // Aller 9 min + sur place ~6 min + retour 13 min, plus les arrêts et les pauses.
  durationMinutes: 30,
  distanceMeters: 1660,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons, en particulier sur l’avenue Aristide-Briand, très passante, et au carrefour de la Fourche.",
  thingsToSpot: [
    "L’église Notre-Dame-de-Lourdes, bâtie sur des pilotis de chêne",
    "Les deux pavillons de garde de la Fourche, de part et d’autre de l’avenue Jean-Jaurès",
    "Les plaques des rues : Zola, La Barre, les Curie, Briand, Jaurès, Clément, Ledru-Rollin",
    "Le monument aux morts, au rond-point du 11-Novembre-1918-et-du-8-Mai-1945",
  ],
  intro: `## Église Notre-Dame-de-Lourdes

{@eglise}{arrêt} Imaginez. Nous sommes en 1910, ici même. Un prêtre, l’abbé Alfonsi, bénit la première pierre d’une église. Autour de lui, ses fidèles chantent des cantiques. Mais autour du terrain, une foule s’est massée. Elle crie « À bas la calotte ! ». Et pour couvrir les cantiques, elle entonne « L’Internationale ». Imperturbable, l’abbé continue sa bénédiction.

Nous sommes aux Pavillons-sous-Bois, une ville ouvrière et socialiste, où la majorité ne veut pas d’église. Celle-ci est pourtant inaugurée l’année suivante, en septembre 1911. Et elle cache un secret : le sol, ici, est un ancien marécage. Pour qu’elle tienne debout, on l’a bâtie sur des pilotis de chêne. Autre curiosité : elle n’est pas tournée vers l’est, comme la plupart des églises, mais vers le sud.

Une ville ouvrière, et une ville toute jeune : elle n’existe que depuis 1905. Avant, ici, c’était Bondy. Et encore avant, c’était la forêt. Cette balade va vous raconter comment ce bout de forêt est devenu une ville. Et pourquoi cette ville porte un nom aussi étrange. Les pavillons en question vous attendent au bout du chemin, à une dizaine de minutes d’ici.

## Allée du Chevalier-de-la-Barre

{@allee-emile-zola}{reprise} Mettez-vous en route : prenez l’allée Émile-Zola, à côté de l’église, puis tournez tout de suite à droite dans l’allée du Chevalier-de-la-Barre. Émile Zola, vous le retrouverez au retour.

{@allee-la-barre} Le chevalier de La Barre, lui, est un jeune homme de vingt ans, à Abbeville, au dix-huitième siècle. On l’accuse d’être passé devant une procession sans ôter son chapeau, d’avoir chanté une chanson impie, et de posséder un livre interdit de Voltaire. Il est condamné pour blasphème. Le 1er juillet 1766, il est torturé, puis décapité, et son corps est brûlé. C’est la dernière personne exécutée pour blasphème en France. Voltaire prendra sa défense, après sa mort. Plus d’un siècle après sa mort, en 1897, des libres-penseurs lui font élever une statue à Paris, juste devant la basilique du Sacré-Cœur. Déplacée, puis déboulonnée sous l’Occupation, elle sera remplacée par une nouvelle statue. Son nom reste un symbole de la liberté de penser. Dans une ville qui chantait « L’Internationale » devant son église, son nom sur une plaque prend tout son sens.

Revenons à la forêt. Il y a quatre siècles, ces rues, ces maisons, tout cela n’existe pas. À la place, une zone marécageuse, au milieu d’une immense forêt : la forêt de Bondy. Elle a très mauvaise réputation. On la dit pleine de brigands. La légende raconte même qu’un roi, Childéric II, y aurait été assassiné, il y a plus de mille trois cents ans. Et une autre légende parle de trois marchands, attaqués par des brigands, et sauvés par un ange. Bien plus tard, Victor Hugo s’en souviendra : c’est tout près d’ici, à Montfermeil, qu’il installe les Thénardier, dans « Les Misérables ». La forêt avait pourtant ses admiratrices : Madame de Sévigné aimait venir s’y détendre.

{@allee-garde-chasse} Vous croisez l’allée du Garde-Chasse. Retenez ce nom : la chasse va bientôt entrer dans notre histoire.

Au milieu de cette forêt, sur les hauteurs, se dresse un château : le château du Raincy. Un homme très riche, Jacques Bordier, intendant des finances du roi Louis XIII, le fait bâtir au milieu du dix-septième siècle. Il fait appel aux plus grands : l’architecte Louis Le Vau, et, selon la tradition, André Le Nôtre pour les jardins. Le parc couvre 240 hectares. Les écuries peuvent accueillir 200 chevaux. Le jeune roi Louis XIV vient lui-même, avec sa mère, inaugurer le château. Le chantier a englouti toute la fortune de Bordier.

En 1769, le domaine change de mains : il est acheté par un prince, le duc d’Orléans. Le duc est un grand amateur de chasse. Il fait redessiner le parc à l’anglaise, l’un des premiers en France, et y fait bâtir un chenil pour ses chiens. Pour alimenter les fontaines du château, il fait construire un aqueduc, qui va chercher l’eau à plusieurs sources des environs. Un mécanicien anglais installe même une « pompe à feu », une machine à vapeur, pour en grossir le débit. L’eau serpente alors dans le parc, en rivière artificielle, jusqu’à un lac où se dresse un pavillon, bâti sur un rocher.

Son fils, le futur Philippe Égalité, embellit encore le domaine. Un jardinier écossais transforme le parc en jardin paysager. On y bâtit une ferme, une ménagerie, et même des maisons russes en rondins de bois, comme des isbas. Des jardiniers venus d’Angleterre s’installent avec leurs familles : on appellera leur petit village le hameau anglais. Mais la Révolution arrive. Philippe Égalité a pris le parti de la Révolution. Cela ne le sauve pas : en avril 1793, il est arrêté alors qu’il dîne au Raincy, avec Marat. Il est guillotiné à la fin de l’année. On démonte alors la toiture du château pour en récupérer les métaux : c’est le début de la ruine. De tout cela, il ne reste presque rien.

## Allée Pierre-et-Marie-Curie

{@allee-curie} Au bout de l’allée, prenez légèrement à droite l’allée Pierre-et-Marie-Curie. Marie Curie est née à Varsovie, en Pologne ; elle devient française en épousant Pierre Curie. Elle est la première femme à avoir reçu le prix Nobel, et la seule femme à en avoir reçu deux. Elle est même la seule personne récompensée dans deux sciences différentes. Avec son mari, Pierre, elle étudie la radioactivité et le radium. Pierre meurt en 1906, dans un accident de la circulation, en pleine rue, à Paris. Marie, elle, devient la première femme à enseigner à la Sorbonne. Et la première femme à reposer au Panthéon pour ses propres mérites.

Regardez les maisons que vous longez : de petites maisons avec un jardin. On les appelle des pavillons. Ici, les habitants y sont très attachés. Alors, Les Pavillons-sous-Bois, c’est à cause d’elles ? Non. Le nom de la ville vient de deux autres pavillons, bien plus anciens. Vous allez les voir dans un instant.

Mettez l’audio sur pause, et suivez l’allée jusqu’au bout. Reprenez l’écoute en arrivant sur la grande avenue.

## Avenue Aristide-Briand

{@avenue-briand}{attendre} Prenez légèrement à gauche : vous voici sur l’avenue Aristide-Briand. C’est une très vieille route. Autrefois, on l’appelait le Grand Chemin : c’était la route de Paris à Meaux, devenue ensuite la route nationale 3. L’église de votre départ est d’ailleurs sur cette même avenue.

Aristide Briand, c’est un homme de 1905, lui aussi : c’est lui qui prépare et défend la loi de séparation des Églises et de l’État, la loi qui fonde la laïcité. Plus tard, ministre des Affaires étrangères, il travaille à réconcilier la France et l’Allemagne. Il reçoit pour cela le prix Nobel de la paix, en 1926. Deux ans plus tard, il signe avec un Américain, Frank Kellogg, un pacte qui veut mettre la guerre hors la loi. Onze fois chef du gouvernement : peu d’hommes ont autant compté sous la Troisième République.

{@fourche} Vous arrivez au carrefour de la Fourche. Devant vous, deux petits bâtiments. Arrêtez-vous.`,
  tour: `## Les deux pavillons de la Fourche

{@pavillons} Les voici. Ces deux petits pavillons, de part et d’autre de l’entrée de l’avenue Jean-Jaurès, ce sont eux qui ont donné son nom à la ville.

Ils sont bâtis à la fin du dix-huitième siècle, après l’achat du domaine par le duc d’Orléans. Ce sont des pavillons de garde. Ils gardent l’entrée de la grande allée qui part du Grand Chemin et monte jusqu’au château du Raincy. À l’époque, ce sont les seules constructions de tout le territoire de la future ville. Autour, rien que la forêt.

On les voit même sur de petits boutons d’habit de chasse, peints, sans doute, par l’artiste Carmontelle : le château, le chenil, et les pavillons d’entrée. ${PAUSE}

Puis le domaine connaît des jours sombres. Le château est abandonné, puis détruit. Au milieu du dix-neuvième siècle, le domaine est confisqué par Louis-Napoléon Bonaparte, puis vendu, pour être découpé en terrains à bâtir. De la grande allée bordée d’arbres et de jardins, il ne reste que l’allée centrale. Les deux pavillons de garde, eux, sont vendus : de petits commerces s’y installent.

Les bois du domaine sont rattachés à la commune de Bondy. Des lotissements s’y multiplient, et un faubourg naît, qu’on appelle « Bondy-Forêt ». En 1870, pendant la guerre contre la Prusse, l’armée prussienne stationne plusieurs mois ici même, à cette limite. Puis une ligne de chemin de fer, la ligne des Coquetiers, amène encore plus de Parisiens. Son nom vient d’un très vieux chemin : au Moyen Âge, les marchands d’œufs, les coquetiers, l’empruntaient avec les crémiers et les fromagers pour aller vendre à Paris. Et les habitants de Bondy-Forêt finissent par réclamer leur propre commune.

Ils l’obtiennent : le 3 janvier 1905, la ville est créée. Reste à lui trouver un nom. On propose « Bondy-la-Forêt ». On propose « Les Pavillons ». Le conseil général tranche : ce sera « Les Pavillons-sous-Bois », en hommage à ces deux pavillons de garde, et à la forêt de Bondy. Aux premières élections, la ville compte un peu plus de 2 000 habitants. Elle attire des Parisiens peu fortunés, venus pour les terrains bon marché et pour le train.

Les deux pavillons, eux, ont failli être oubliés. Il a fallu beaucoup de persévérance aux historiens pour les faire protéger. Ils sont inscrits aux monuments historiques en 1982, puis restaurés, l’un après l’autre. Deux maisons de gardiens, plus vieilles que la ville elle-même : c’est rare, une ville qui porte le nom de ce qui était là avant elle. ${PAUSE}`,
  anecdotes: `## Avenue Jean-Jaurès

{@avenue-jaures} Pour le retour, on prend un autre chemin : l’ancienne grande allée du château. Engagez-vous dans l’avenue Jean-Jaurès, qui part entre les deux pavillons.

L’autre rue qui part de la Fourche porte le nom d’une femme : Danielle Casanova. Née à Ajaccio, militante communiste, elle fonde en 1936 l’Union des jeunes filles de France. Pendant la guerre, elle entre dans la Résistance. Arrêtée, déportée à Auschwitz, elle y meurt en 1943.

{@allee-xavier-privas} Vous croisez l’allée Xavier-Privas. Xavier Privas, de son vrai nom Antoine Taravel, est un chansonnier et un poète, né à Lyon. Un chansonnier né à Lyon, sur une allée des Pavillons : les noms de rues voyagent.

Vous marchez maintenant sur l’allée qui menait au château. Elle était bordée d’arbres et de jardins. Quand le domaine a été découpé en terrains, il n’en est resté que l’allée centrale, ouverte à tous. On l’a rebaptisée plus tard avenue Jean-Jaurès.

Jean Jaurès est député socialiste, et un orateur célèbre. Il est aussi historien et philosophe. En 1904, il fonde un journal, « L’Humanité ». L’année suivante, en 1905, encore, il participe à la création du parti socialiste unifié. Il prend la défense du capitaine Dreyfus. Et, à l’été 1914, il se bat de toutes ses forces contre la guerre qui menace. Le 31 juillet, il dîne avec ses collaborateurs au Café du Croissant, à Paris. Un nationaliste, Raoul Villain, l’abat. Trois jours plus tard, la France entre en guerre. Ses cendres entrent au Panthéon dix ans après.

Mettez l’audio sur pause, et suivez l’avenue. Reprenez l’écoute au carrefour de l’allée Jean-Baptiste-Clément, où vous tournerez à gauche.

## Allée Jean-Baptiste-Clément

{@allee-clement}{attendre} Tournez à gauche dans l’allée Jean-Baptiste-Clément. Son nom ne vous dit peut-être rien. Mais vous connaissez sûrement sa chanson : « Le Temps des cerises ». Jean-Baptiste Clément est un chansonnier de Montmartre. Sous le Second Empire, il doit se réfugier en Belgique, et c’est là qu’il publie sa chanson, en 1867. Quelques années plus tard, il prend part à la Commune de Paris. On lui doit aussi « La Semaine sanglante », sur la fin tragique de la Commune. Il écrit aussi, contre le Second Empire, une version moqueuse d’une ronde d’enfants, « Dansons la capucine ». La plupart de ses chansons sont oubliées. Pas celle-là.

Mettez l’audio sur pause, et suivez l’allée jusqu’au bout. Reprenez l’écoute au rond-point.

{@allee-curie-retour} Vous recroisez l’allée Pierre-et-Marie-Curie, prise à l’aller.

## Rond-point du 11-Novembre

{@rond-point}{attendre}{arrêt}{vérifier} Vous voici à un rond-point au long nom : le rond-point du 11-Novembre-1918-et-du-8-Mai-1945. Deux dates : la fin de chacune des deux guerres mondiales. C’est ici que se trouve le monument aux morts de la commune. Une ville créée en 1905 : moins de dix ans plus tard, ses jeunes hommes partaient pour la Grande Guerre. ${PAUSE}

L’allée qui part du rond-point porte le nom de Ledru-Rollin. En 1848, au lendemain d’une révolution, Alexandre Ledru-Rollin, ministre de l’Intérieur, fait adopter le suffrage universel masculin. Pour la première fois, tous les hommes adultes peuvent voter. Les femmes, elles, attendront encore près d’un siècle.

## Allée Émile-Zola

{@allee-emile-zola-retour}{reprise} Tournez à gauche dans l’allée Émile-Zola : elle vous ramène à l’église. Le 13 janvier 1898, Émile Zola publie dans le journal « L’Aurore » une lettre ouverte au président de la République, sous un titre resté célèbre : « J’accuse… ! ». Il y prend la défense du capitaine Dreyfus. Zola est condamné pour diffamation et doit s’exiler à Londres. Zola, c’est aussi le romancier des Rougon-Macquart : vingt romans qui racontent la société française sous le Second Empire. Ses cendres entrent au Panthéon en 1908. Une plume contre une injustice : voilà ce que raconte cette plaque.

Mettez l’audio sur pause, et suivez l’allée jusqu’à l’église. Reprenez l’écoute devant elle, pour finir.

{@arrivee}{attendre} Vous voici revenus à l’église. Regardez autour de vous : Zola, La Barre, les Curie, Briand, Jaurès, Casanova, Clément, Ledru-Rollin. Les rues de cette jeune ville disent ce qu’elle a voulu honorer : la liberté de penser, la science, la paix, la République. Et son nom, elle le doit à deux maisons de gardiens, plus vieilles qu’elle, au bout de l’avenue. La prochaine fois que vous passerez à la Fourche, vous saurez pourquoi on habite ici « aux Pavillons ».`,
};

// Repères de mise en espace : où se trouve ce dont parle un paragraphe marqué {@identifiant}.
// Rue : point du tracé où on la rencontre. Bâtiment : son centre. Sources : OpenStreetMap
// (scripts/walks/anchors-along-route.mjs).
// Contrôle : node scripts/walks/mise-en-espace.mjs pavillons-sous-bois-la-fourche
export const anchors = {
  // Aller
  eglise: { label: "Église Notre-Dame-de-Lourdes", lat: 48.90888, lng: 2.50399 },
  "allee-emile-zola": { label: "Allée Émile-Zola", lat: 48.908794, lng: 2.503474 },
  "allee-la-barre": { label: "Allée du Chevalier-de-la-Barre", lat: 48.908445, lng: 2.503609 },
  "allee-garde-chasse": { label: "Allée du Garde-Chasse", lat: 48.908021, lng: 2.50188 },
  "allee-curie": { label: "Allée Pierre-et-Marie-Curie", lat: 48.907396, lng: 2.498671 },
  "avenue-briand": { label: "Avenue Aristide-Briand", lat: 48.908087, lng: 2.496594 },
  fourche: { label: "La Fourche, pavillons de garde", lat: 48.907745, lng: 2.495415 },
  // Sur place
  pavillons: { label: "Pavillons de garde", lat: 48.907815, lng: 2.49548 },
  // Retour
  "avenue-jaures": { label: "Avenue Jean-Jaurès", lat: 48.907681, lng: 2.495791 },
  "allee-xavier-privas": { label: "Allée Xavier-Privas", lat: 48.907235, lng: 2.496979 },
  "allee-clement": { label: "Allée Jean-Baptiste-Clément", lat: 48.905881, lng: 2.50053 },
  "allee-curie-retour": { label: "Allée Pierre-et-Marie-Curie", lat: 48.906121, lng: 2.50133 },
  "rond-point": { label: "Rond-point du 11-Novembre-1918-et-du-8-Mai-1945", lat: 48.90668, lng: 2.504002 },
  "allee-emile-zola-retour": { label: "Allée Émile-Zola", lat: 48.906707, lng: 2.504132 },
  "allee-balzac": { label: "Allée Balzac", lat: 48.90774, lng: 2.503888 },
  arrivee: { label: "Église Notre-Dame-de-Lourdes", lat: 48.90888, lng: 2.50399 },
};

// Lieux numérotés sur la carte, dans l'ordre de passage.
export const places = [
  { name: "Église Notre-Dame-de-Lourdes, avenue Aristide-Briand (départ et arrivée)", lat: 48.908881, lng: 2.503989, position: 1 },
  { name: "Les deux pavillons de garde, carrefour de la Fourche", lat: 48.907815, lng: 2.49548, position: 2 },
  { name: "Rond-point du 11-Novembre-1918-et-du-8-Mai-1945, monument aux morts", lat: 48.906742, lng: 2.504296, position: 3 },
];

const WP = (title, path) => ({
  reference: `Wikipédia, « ${title} »`,
  url: `https://fr.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});

export const accessedOn = "2026-10-28";

export const sources = [
  { claim: "Tracés aller et retour, longueurs, temps de marche, ordre des rues, virages, noms des voies et emplacement du monument aux morts.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "Église Notre-Dame-de-Lourdes : avenue Aristide-Briand, abbé Alfonsi installé en 1908 dans une commune ouvrière et socialiste, première pierre deux ans plus tard sous les cris « À bas la calotte » et le chant de L’Internationale, inauguration le 17 septembre 1911, terrain marécageux et pilotis en chêne, orientation vers le sud.", ...WP("Église Notre-Dame-de-Lourdes des Pavillons-sous-Bois", "%C3%89glise_Notre-Dame-de-Lourdes_des_Pavillons-sous-Bois") },
  { claim: "Les Pavillons-sous-Bois : commune créée le 3 janvier 1905 par séparation de Bondy ; vers 1600, zone marécageuse dans la forêt de Bondy ; deux pavillons de garde bâtis vers 1770 après l’achat du domaine du Raincy par les ducs d’Orléans (1769), à l’entrée de l’allée reliant le château au Grand Chemin, seules constructions du territoire ; domaine confisqué en 1852 et vendu en 1855 pour être loti, allée centrale devenue l’avenue Jean-Jaurès, pavillons vendus et occupés par des commerces ; bois rattachés à Bondy, faubourg de « Bondy-Forêt », armée prussienne en 1870, ligne des Coquetiers ; noms proposés (Bondy-la-Forêt, Les Pavillons), choix du conseil général ; 2 101 habitants aux premières élections ; Parisiens peu fortunés attirés par les terrains bon marché ; habitat pavillonnaire apprécié ; ex-RN 3 ; pavillons inscrits en 1982, restaurés en 1998 et 2009 ; datation : 1770 dans l’introduction de l’article, « vers 1785 » dans la liste des monuments (d’où « fin du XVIIIe siècle »).", ...WP("Les Pavillons-sous-Bois", "Les_Pavillons-sous-Bois") },
  { claim: "Anciens pavillons de garde (9 allée Danièle-Casanova et 60 avenue Aristide-Briand) : façades et toitures inscrites aux monuments historiques le 17 février 1982.", reference: "Monumentum (base Mérimée), notice PA00079949", url: "https://monumentum.fr/monument-historique/pa00079949/le-raincy-ancien-parc-a-langlaise-du-duc-dorleans-egalement-sur-commune-des-pavillons-sous-bois-et-lycee-albert-schweitzer", license: null },
  { claim: "Château du Raincy : bâti pour Jacques Bordier, intendant des finances de Louis XIII, sur la route de Paris à Meaux, architecte Le Vau, jardins attribués à Le Nôtre, parc de 240 hectares, écuries pour 200 chevaux, inauguration par Louis XIV et Anne d’Autriche, fortune de Bordier engloutie ; achat en 1769 par le duc d’Orléans, grand chasseur, parc à l’anglaise parmi les premiers de France, chenil ; boutons de chasse peints, sans doute par Carmontelle, montrant le château, les pavillons d’entrée et le chenil ; Philippe Égalité, jardinier écossais Thomas Blaikie, ferme, ménagerie, maisons russes en rondins, hameau anglais ; château détruit en 1819.", ...WP("Château du Raincy", "Ch%C3%A2teau_du_Raincy") },
  { claim: "Forêt de Bondy : réputation de repaire de brigands, assassinat légendaire de Childéric II (675), légende des trois marchands sauvés par un ange, Thénardier situés par Victor Hugo à Montfermeil.", ...WP("Forêt de Bondy", "For%C3%AAt_de_Bondy") },
  { claim: "Chevalier de La Barre : né en 1745, condamné pour blasphème et sacrilège (chapeau gardé devant une procession, chanson impie, Dictionnaire philosophique de Voltaire), torturé, décapité et brûlé à Abbeville le 1er juillet 1766, dernière personne exécutée pour blasphème en France, défendu par Voltaire.", ...WP("François-Jean Lefebvre de La Barre", "Fran%C3%A7ois-Jean_Lefebvre_de_La_Barre") },
  { claim: "Marie Curie : première femme prix Nobel, seule femme à en avoir reçu deux, seule personne récompensée dans deux sciences, travaux sur le radium.", ...WP("Marie Curie", "Marie_Curie") },
  { claim: "Pierre Curie : radioactivité, mort le 19 avril 1906 dans un accident de la circulation à Paris.", ...WP("Pierre Curie", "Pierre_Curie") },
  { claim: "Aristide Briand : initiateur et rapporteur de la loi de séparation des Églises et de l’État (1905), ministre des Affaires étrangères, prix Nobel de la paix en 1926 pour la réconciliation franco-allemande.", ...WP("Aristide Briand", "Aristide_Briand") },
  { claim: "Danielle Casanova : née à Ajaccio en 1909, militante communiste, fondatrice de l’Union des jeunes filles de France (1936), résistante, morte en déportation à Auschwitz en 1943.", ...WP("Danielle Casanova", "Danielle_Casanova") },
  { claim: "Xavier Privas (Antoine Taravel) : chansonnier et poète, né à Lyon en 1863.", ...WP("Xavier Privas", "Xavier_Privas") },
  { claim: "Jean Jaurès : député socialiste, fondation de L’Humanité (1904), participation à la création de la SFIO (1905), défense de Dreyfus, assassiné le 31 juillet 1914 à Paris par le nationaliste Raoul Villain, trois jours avant l’entrée en guerre de la France.", ...WP("Jean Jaurès", "Jean_Jaur%C3%A8s") },
  { claim: "Jean-Baptiste Clément : chansonnier montmartrois, communard, « Le Temps des cerises » publié en Belgique en 1867, « La Semaine sanglante », répertoire en grande partie oublié.", ...WP("Jean-Baptiste Clément", "Jean_Baptiste_Cl%C3%A9ment") },
  { claim: "Alexandre Ledru-Rollin : ministre de l’Intérieur du gouvernement provisoire de 1848, fait adopter le suffrage universel masculin.", ...WP("Alexandre Ledru-Rollin", "Alexandre_Ledru-Rollin") },
  { claim: "Émile Zola : « J’accuse… ! », lettre ouverte au président de la République publiée dans L’Aurore le 13 janvier 1898 pour défendre Dreyfus, procès en diffamation, exil à Londres.", ...WP("Émile Zola", "%C3%89mile_Zola") },
];
