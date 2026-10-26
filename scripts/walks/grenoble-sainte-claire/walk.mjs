// Balade : de la place Sainte-Claire à la place Saint-André (Grenoble).
// Fil rouge : « Grenoble, la ville qui a dit non » (Journée des Tuiles, 7 juin 1788) et Stendhal.
// Écrite selon docs/charte-ecriture.md (ton conteuse, écrit pour l'oreille, pauses d'observation).
//
// Boucle, aller et retour différents (route-aller.json, route-retour.json ; route.json = les deux).
//   aller  ~1,1 km, 14 min : place Sainte-Claire, rue du Président-Carnot, place Notre-Dame,
//          rue Frédéric-Taulier, avenue du Maréchal-Randon, quais Jongkind, Claude-Brosse,
//          Stéphane-Jay, rue Cujas, rue du Palais
//   sur place ~7 min : place Saint-André
//   retour ~0,7 km, 9 min : rue d'Agier, Jardin de Ville, place Grenette, Grande Rue,
//          rue Jean-Jacques-Rousseau
// Une ligne commençant par "## " devient un intertitre. Chaque fait est rattaché à une source.

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";

export const walk = {
  slug: "grenoble-sainte-claire",
  title: "De la place Sainte-Claire à la place Saint-André : Grenoble, la ville qui a dit non",
  neighborhood: "Grenoble, centre historique",
  // Aller 14 min + sur place ~7 min + retour 9 min.
  durationMinutes: 30,
  distanceMeters: 1750,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons, en particulier sur les quais de l’Isère et aux voies du tramway, place Notre-Dame. Le tramway est silencieux : regardez des deux côtés avant de traverser.",
  thingsToSpot: [
    "La halle Sainte-Claire, sa charpente de fonte et sa fontaine",
    "La fontaine des Trois Ordres, place Notre-Dame",
    "La tour de l’Isle, accolée au musée de Grenoble, au bord de l’Isère",
    "Les bulles du téléphérique de la Bastille, depuis le quai Stéphane-Jay",
    "La façade à deux couleurs du Palais du Parlement, place Saint-André",
    "La fontaine aux dauphins, au fond de la place Grenette",
    "La plaque de la maison natale de Stendhal, au 14 rue Jean-Jacques-Rousseau",
  ],
  intro: `## Place Sainte-Claire

{arrêt} Avant de partir, une date à retenir : le 7 juin 1788. Ce jour-là, à Grenoble, des habitants montent sur les toits et lancent des tuiles sur les soldats du roi. On l’appellera la Journée des Tuiles. Beaucoup y voient un prélude à la Révolution française. Pendant cette balade, nous allons marcher jusqu’au lieu où tout s’est joué. Et, en chemin, chaque rue va vous présenter quelqu’un.

{@halle} Commençons par ce que vous avez sous les yeux : la halle Sainte-Claire. Le marché couvert est construit à la fin du dix-neuvième siècle par un architecte grenoblois, Hector Riondel. Il s’est inspiré des célèbres halles Baltard, à Paris. Le toit repose sur des piliers de fonte. Les murs de brique, eux, ne portent rien : ils ferment simplement l’espace.

Avant la halle, il y avait ici un couvent, le couvent Sainte-Claire. C’est lui qui a donné son nom à la place. Au début du dix-neuvième siècle, la ville achète le terrain pour en faire une place publique.

Regardez la façade : des têtes de lion aux angles, des mascarons, et, au pied du pignon, une fontaine sculptée. Elle montre un poisson entouré de rayons de soleil. Au sommet, trois roses. Ces trois roses représentaient les pouvoirs de la ville au Moyen Âge. On les retrouve encore aujourd’hui sur le blason de Grenoble. La fontaine est taillée dans la pierre de Villebois, en 1874. Et sur le toit, une lanterne garnie de volets de bois laisse entrer l’air et la lumière. Depuis 2007, la halle est inscrite aux monuments historiques. ${PAUSE}

## Rue du Président-Carnot

{@rue-carnot}{reprise} Mettez-vous en route par la rue du Président-Carnot. Sadi Carnot est président de la République quand, en juin 1894, il vient en visite officielle à Lyon. Un anarchiste italien de vingt ans, Caserio, le poignarde. Le président meurt dans la nuit. Après des funérailles nationales à Notre-Dame de Paris, il est inhumé au Panthéon. Son grand-père, Lazare Carnot, avait déjà été une grande figure de la Révolution. Une famille de républicains, sur le chemin d’une balade qui parle de révolution.

## Place Notre-Dame

{@place-notre-dame} Vous arrivez place Notre-Dame. Elle est traversée par le tramway : prudence en traversant.

{@ancien-eveche} Cette place est très ancienne. À la fin du troisième siècle, les Romains entourent la ville d’un rempart. L’une des deux portes de ce rempart se trouvait ici, au nord de la place. Elle a été démolie au début du dix-neuvième siècle. Une partie des vestiges est conservée sous vos pieds : le musée de l’Ancien Évêché, dont le niveau bas s’étend en partie sous la place, montre un baptistère et des restes du rempart romain.

{@cathedrale} Face à vous, la cathédrale Notre-Dame. Elle a pris la suite d’une église plus ancienne, construite contre le rempart romain.

{@fontaine-trois-ordres} Au milieu de la place, une fontaine : la fontaine des Trois Ordres. La ville la fait construire en 1888, pour remplacer une petite fontaine. Elle est inaugurée quelques années plus tard par le président Félix Faure, en visite à Grenoble. Son nom évoque les trois ordres de l’Ancien Régime : la noblesse, le clergé et le tiers état. Les trois ordres du Dauphiné, justement, se réuniront ensemble au château de Vizille, près de Grenoble, quelques semaines après la Journée des Tuiles. ${PAUSE}

## Rue Frédéric-Taulier

{@rue-taulier} Continuez par la rue Frédéric-Taulier. Frédéric Taulier est un Grenoblois, avocat, professeur de droit, et deux fois maire de la ville, au milieu du dix-neuvième siècle. Pendant son premier mandat, la ville crée un musée archéologique, et l’on achève les fortifications de la Bastille, cette colline que vous verrez tout à l’heure. On lui doit aussi une idée originale : en 1851, il ouvre une association alimentaire, une sorte de restaurant coopératif pour les ouvriers les plus pauvres. Il en tirera un livre, « Le Vrai Livre du Peuple ». Un maire qui s’occupait de nourrir les plus modestes : un nom de rue qui raconte une politique.

## Avenue du Maréchal-Randon

{@avenue-randon} Vous longez ensuite l’avenue du Maréchal-Randon. Jacques Randon est né à Grenoble, à la fin du dix-huitième siècle. Il fait carrière dans l’armée. Il devient gouverneur général de l’Algérie, puis ministre de la Guerre sous Napoléon III. Ancien élève du lycée de Grenoble, il est enterré tout près, à Saint-Ismier. Le nom d’un militaire de la colonisation, donné à la principale avenue d’un quartier : là encore, un nom de rue dit ce qu’une époque a voulu honorer.

## Vers les quais

{@musee-grenoble} Juste avant les quais, voici le musée de Grenoble. Il est créé en 1798, par un professeur de dessin, Louis-Joseph Jay, bien avant la plupart des autres musées de province. Le bâtiment actuel, lui, date de 1994. Le musée a une fierté : en 1921, il est le premier musée public français à faire entrer dans ses collections un tableau de Picasso, « Femme lisant ». Il possède aussi l’un des tableaux les plus connus de Matisse, « Intérieur aux aubergines ». Et, fait rare, le bâtiment intègre un morceau de l’enceinte de la ville construite à la fin du dix-neuvième siècle.

{@tour-isle} Regardez la vieille tour, accolée au musée : c’est la tour de l’Isle. Elle est achevée en 1401. Une passerelle de verre et d’acier la relie aujourd’hui au musée. Une tour du Moyen Âge et un musée moderne, main dans la main. ${PAUSE}

## Quai Jongkind

{@quai-jongkind} Vous voici au bord de l’Isère, sur le quai Jongkind. Johan Barthold Jongkind est un peintre néerlandais. On le considère comme l’un des précurseurs de l’impressionnisme. Claude Monet disait lui devoir l’éducation définitive de son œil. Les deux peintres ont même travaillé sur les mêmes motifs. Jongkind découvre le Dauphiné et vient s’y installer, à La Côte-Saint-André. Il a peint les bords de l’Isère. Ce quai porte son nom en souvenir de ces tableaux. Regardez la rivière : c’est un peu son atelier que vous longez.

## Quai Claude-Brosse

{@quai-claude-brosse} Le quai change de nom : quai Claude-Brosse. Qui était Claude Brosse ? Aucune des sources consultées pour cette balade ne le dit. Une énigme. Les plaques de rues gardent parfois des noms dont l’histoire s’est perdue.

## Quai Stéphane-Jay

{@quai-stephane-jay} Puis vient le quai Stéphane-Jay. Stéphane Jay est un industriel grenoblois, maire de la ville à la fin du dix-neuvième siècle et au tout début du vingtième.

{@telepherique} Levez les yeux : c’est d’ici que part le téléphérique de la Bastille. Il est inauguré en 1934. Il compte parmi les premiers téléphériques construits dans une grande ville. Les fameuses cabines rondes, les « bulles », arrivent plus tard, en 1976. Elles grimpent de plus de deux cent cinquante mètres, jusqu’à la Bastille. Le succès est immédiat : rien qu’en trois mois d’ouverture, la première année, plus de cinquante mille passagers montent à bord. Aujourd’hui, ils sont plus de trois cent cinquante mille chaque année. ${PAUSE}

## Rue Cujas, rue du Palais

{@rue-cujas} Quittez les quais par la rue Cujas. Jacques Cujas est un grand juriste du seizième siècle, spécialiste du droit romain. Il enseigne à Valence, dont la faculté est alors réunie à celle de Grenoble. Et il est conseiller honoraire au Parlement de Grenoble. Gardez ce mot en tête : Parlement. La rue suivante s’appelle, justement, la rue du Palais. Elle vous mène là où siégeait ce Parlement.

{@place-saint-andre} Vous arrivez place Saint-André.`,
  tour: `## Place Saint-André

Vous êtes sur la place Saint-André. Prenez le temps de regarder autour de vous : c’est le cœur de notre histoire.

Le grand bâtiment, c’est le Palais du Parlement du Dauphiné. En 1453, le futur roi Louis XI transforme le conseil des dauphins en Parlement. C’est le troisième parlement créé en France. Attention au mot : à cette époque, un parlement n’est pas une assemblée d’élus, c’est une cour de justice souveraine.

Regardez la façade. Elle a deux couleurs. La partie la plus ancienne, d’un blanc crème, est commencée vers 1500. C’est du gothique flamboyant. La partie de droite, d’un gris bleuté, est ajoutée plus tard, au seizième siècle, sous François Ier puis sous Charles IX. Deux pierres, deux époques. Cherchez les blasons et les animaux sculptés. ${PAUSE}

Revenons maintenant au 7 juin 1788. Le roi impose une réforme de la justice. Le Parlement du Dauphiné résiste. Le roi décide alors d’exiler ses magistrats. Ce jour-là, c’est jour de marché. Les habitants tentent de fermer les portes de la ville pour empêcher les magistrats de partir. Les soldats interviennent. Depuis les toits, on leur lance des tuiles et des pierres. Les soldats tirent : trois morts, une vingtaine de blessés. Le gouverneur, le duc de Clermont-Tonnerre, s’enfuit, et son hôtel est en grande partie pillé. Devant la maison du premier président du Parlement, la foule détache les chevaux de la voiture : les magistrats ne partiront pas.

Et le soir, vers six heures, une foule d’environ dix mille personnes ramène les magistrats ici, dans ce palais. La ville a dit non.

Quelques semaines plus tard, le 21 juillet 1788, les représentants des trois ordres du Dauphiné se réunissent au château de Vizille. Ils sont environ cinq cent quarante. Ils demandent que l’on vote par tête, et non plus par ordre. Une idée qui annonce les États généraux de 1789, à Versailles.

Le Parlement, lui, disparaît avec la Révolution. Le palais devient un palais de justice. On y rendra la justice jusqu’en 2002. Aujourd’hui, il appartient au département de l’Isère, qui y organise des expositions. Une grande rénovation est prévue, avec l’arrivée du musée de la Résistance et de la Déportation de l’Isère.

Tournez-vous vers l’église : c’est la collégiale Saint-André, qui a donné son nom à la place. Elle est construite au treizième siècle, à la demande d’un dauphin, Guigues de Viennois.

Au centre de la place, une statue : celle du chevalier Bayard, Pierre Terrail de Bayard.

Enfin, regardez le café, sur la place : le café de la Table Ronde. On le dit le plus ancien café de Grenoble, et l’un des plus anciens de France. Pendant la Seconde Guerre mondiale, c’est un lieu de rendez-vous de la Résistance. Le 26 novembre 1943, le journaliste Jean Pain y est arrêté. Il est exécuté le lendemain. Une place où l’on a dit non, deux fois. ${PAUSE}`,
  anecdotes: `## Rue d’Agier, vers le Jardin de Ville

Pour le retour, on prend un autre chemin, plus court. Il passe par les lieux où vivait un petit garçon qui a vu la Journée des Tuiles de ses yeux. Dirigez-vous vers le Jardin de Ville.

## Jardin de Ville

{@jardin-de-ville} Vous entrez dans le Jardin de Ville. C’est le plus ancien jardin public de Grenoble. À l’origine, c’était le jardin de l’hôtel de Lesdiguières, le grand bâtiment qui le borde. Une grande partie de son tracé remonte à cette époque.

En 1719, la ville achète les lieux. L’hôtel de Lesdiguières devient l’hôtel de ville de Grenoble, et le jardin, le jardin de la ville. La mairie y restera jusque dans les années soixante. Aujourd’hui, l’hôtel accueille la Maison de l’International. Le bâtiment et le jardin sont protégés au titre des monuments historiques.

## Place Grenette

{@place-grenette} Vous débouchez sur la place Grenette. Son nom raconte ce qu’on y faisait : au Moyen Âge, on y tenait le marché aux grains. On l’a appelée champ du Breuil, place du Breuil, place de la Granaterie, puis place Grenette. Sous la Révolution, on la rebaptise même place de la Liberté. Le nouveau nom ne tient pas : on revient vite à Grenette.

Cette place a une histoire agitée. On y a pendu un homme accusé de sorcellerie, au début du dix-septième siècle. En 1753, un certain Louis Mandrin, condamné avec un complice, réussit à s’enfuir : il deviendra le contrebandier le plus célèbre de France. Et pendant la Seconde Guerre mondiale, un résistant y fabrique un journal clandestin : Henri Grouès, le futur abbé Pierre.

C’est ici, le 7 juin 1788, que tout commence. Près du couvent des Dominicains, l’émeute éclate. Une patrouille de quatre soldats ouvre le feu. Un manifestant est tué. Un garçon de douze ans est blessé : il mourra le soir même.

{@maison-gagnon} Et quelqu’un regarde. Sur un balcon donnant sur la place, un petit garçon de cinq ans et demi observe la scène, chez son grand-père. Il s’appelle Henri Beyle. Le monde le connaîtra sous un autre nom : Stendhal. Bien des années plus tard, il racontera ce souvenir dans un livre, « Vie de Henry Brulard ». Après cette journée, il se dira « républicain enragé ».

{@maison-gagnon} Son grand-père, le docteur Henri Gagnon, vit dans une maison de la place Grenette, avec une terrasse ensoleillée. L’enfant aime s’y réfugier. Le grand-père est un homme des Lumières, qui l’initie à la littérature.

La place Grenette a aussi inspiré son roman le plus célèbre. En 1828, un jeune homme, Antoine Berthet, y est exécuté. Son histoire inspire à Stendhal « Le Rouge et le Noir », publié deux ans plus tard.

{@chateau-eau-lavalette} Au fond de la place, regardez la fontaine : quatre anges chevauchent des dauphins de bronze. C’est le château d’eau Lavalette, mis en service en 1827. ${PAUSE}

## Grande Rue

{@grande-rue} Prenez la Grande Rue, puis tournez dans la rue Jean-Jacques-Rousseau. C’est la dernière rue de la balade, et la plus chargée d’histoire.

## Rue Jean-Jacques-Rousseau

{@rue-rousseau} Vous voici rue Jean-Jacques-Rousseau. Elle a changé plusieurs fois de nom. D’abord rue Bournolens, du nom d’une riche famille. Puis, au dix-septième siècle, des jésuites s’y installent : elle devient la rue des Vieux-Jésuites. Sous la Révolution, on lui donne quelques mois le nom de Jean-Jacques Rousseau, puis l’ancien nom revient. Il faut attendre 1881 pour que le nom de Rousseau s’installe pour de bon.

{@numero-2} Pourquoi Rousseau ? Parce que le philosophe a séjourné ici, à l’été 1768, sous un faux nom : Monsieur Renou. Il loge au début de la rue, dans la maison du numéro 2. Le séjour tourne mal : un certain Thévenin tente de l’escroquer, et Rousseau quitte Grenoble au mois d’août. Il y reviendra brièvement en septembre.

{@maison-barnave} Juste à côté, au numéro 4, se trouve la maison de la famille d’Antoine Barnave. Barnave est l’une des figures de la Révolution naissante : il sera député aux États généraux de 1789. La Révolution qui s’annonçait ici, il la vivra aux premières loges.

{@maison-natale-stendhal} Avancez jusqu’au numéro 14. C’est la maison natale de Stendhal. Il y naît le 23 janvier 1783, quand la rue s’appelle encore rue des Vieux-Jésuites. Sa mère meurt alors qu’il a sept ans. La maison de son père, il la trouve étroite et sombre : il lui préfère la terrasse ensoleillée du grand-père, place Grenette. À seize ans, il quitte Grenoble pour Paris, où il veut passer le concours de l’École polytechnique. Il mourra à Paris, en 1842, frappé en pleine rue. Il repose au cimetière de Montmartre. ${PAUSE}

{@maison-rabot} Un peu plus loin, levez encore les yeux. Au numéro 17, la maison Rabot porte une tourelle en encorbellement de la Renaissance. Au numéro 16, l’hôtel Coupier de Maille a une porte sculptée : on dit que le visage d’enfant qu’on y voit serait celui de Louis XIV. Au numéro 20, une porte porte un carré magique en latin, le carré SATOR. Et dans les cours des numéros 5 et 7, on a retrouvé des restes du rempart romain, le même que celui de la place Notre-Dame : la boucle se referme.

{@arrivee} Au bout de la rue, vous retrouvez la place Sainte-Claire. En une demi-heure, vous avez croisé un président assassiné, un maire qui nourrissait les plus pauvres, un peintre, un juriste, un philosophe sous un faux nom, un révolutionnaire, et un petit garçon devenu Stendhal. Et une ville qui, un jour de juin 1788, a dit non.`,
};

// Repères de mise en espace : où se trouve ce dont parle un paragraphe marqué {@identifiant}.
// Rue : point du tracé où on la rencontre. Bâtiment : son centre. Sources : OpenStreetMap
// (scripts/walks/anchors-along-route.mjs), Wikipédia pour le château d'eau Lavalette.
// Contrôle : node scripts/walks/mise-en-espace.mjs grenoble-sainte-claire
export const anchors = {
  // Aller
  halle: { label: "Halle Sainte-Claire", lat: 45.190801, lng: 5.730841 },
  "rue-carnot": { label: "Rue du Président-Carnot", lat: 45.191643, lng: 5.730718 },
  "place-notre-dame": { label: "Place Notre-Dame", lat: 45.192136, lng: 5.731079 },
  "fontaine-trois-ordres": { label: "Fontaine des Trois Ordres", lat: 45.192492, lng: 5.731197 },
  cathedrale: { label: "Cathédrale Notre-Dame", lat: 45.192583, lng: 5.732022 },
  "ancien-eveche": { label: "Musée de l’Ancien Évêché", lat: 45.192823, lng: 5.73217 },
  "rue-taulier": { label: "Rue Frédéric-Taulier", lat: 45.193239, lng: 5.731758 },
  "avenue-randon": { label: "Avenue du Maréchal-Randon", lat: 45.193832, lng: 5.732307 },
  "musee-grenoble": { label: "Musée de Grenoble", lat: 45.194975, lng: 5.732609 },
  "quai-jongkind": { label: "Quai Jongkind", lat: 45.195272, lng: 5.731667 },
  "tour-isle": { label: "Tour de l’Isle", lat: 45.195115, lng: 5.731395 },
  "quai-claude-brosse": { label: "Quai Claude-Brosse", lat: 45.194862, lng: 5.730811 },
  "quai-stephane-jay": { label: "Quai Stéphane-Jay", lat: 45.194091, lng: 5.729631 },
  telepherique: { label: "Gare du téléphérique", lat: 45.192962, lng: 5.726099 },
  "rue-cujas": { label: "Rue Cujas", lat: 45.193674, lng: 5.729014 },
  "place-saint-andre": { label: "Place Saint-André", lat: 45.19312, lng: 5.728911 },
  // Retour
  "jardin-de-ville": { label: "Entrée du Jardin de Ville", lat: 45.192286, lng: 5.727361 },
  "place-grenette": { label: "Place Grenette", lat: 45.191486, lng: 5.727436 },
  "chateau-eau-lavalette": { label: "Château d’eau Lavalette", lat: 45.19135, lng: 5.72777 },
  "maison-gagnon": { label: "Maison du docteur Gagnon", lat: 45.19158, lng: 5.728147 },
  "grande-rue": { label: "Grande Rue", lat: 45.191314, lng: 5.728 },
  "rue-rousseau": { label: "Rue Jean-Jacques-Rousseau", lat: 45.191539, lng: 5.728211 },
  "maison-rabot": { label: "N° 17, maison Rabot", lat: 45.191438, lng: 5.728559 },
  "maison-natale-stendhal": { label: "N° 14, maison natale de Stendhal", lat: 45.191385, lng: 5.728886 },
  "maison-barnave": { label: "N° 4, maison Barnave", lat: 45.191169, lng: 5.729985 },
  "numero-2": { label: "N° 2 (repère : n° 4)", lat: 45.191211, lng: 5.729856 },
  arrivee: { label: "Arrivée", lat: 45.191112, lng: 5.730201 },
};

export const places = [
  { name: "Place Sainte-Claire, halle Sainte-Claire (départ et arrivée)", lat: 45.1911497, lng: 5.7303975, position: 1 },
  { name: "Place Notre-Dame, fontaine des Trois Ordres", lat: 45.1927785, lng: 5.7315079, position: 2 },
  { name: "Musée de Grenoble et tour de l’Isle", lat: 45.1949735, lng: 5.732253, position: 3 },
  { name: "Place Saint-André, Palais du Parlement du Dauphiné", lat: 45.1930122, lng: 5.7282681, position: 4 },
  { name: "Jardin de Ville", lat: 45.1922202, lng: 5.72664, position: 5 },
  { name: "Place Grenette", lat: 45.1909962, lng: 5.727521, position: 6 },
  { name: "Maison natale de Stendhal, 14 rue Jean-Jacques-Rousseau", lat: 45.1913847, lng: 5.7288858, position: 7 },
];

const WP = (title, path) => ({
  reference: `Wikipédia, « ${title} »`,
  url: `https://fr.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});

export const accessedOn = "2026-10-26";

export const sources = [
  { claim: "Tracés aller et retour, longueurs, temps de marche, ordre des rues.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "Journée des Tuiles (7 juin 1788) : exil du Parlement, jour de marché, portes fermées, tuiles lancées des toits, trois morts et une vingtaine de blessés, hôtel du gouverneur envahi, place Grenette, foule d’environ 10 000 personnes ramenant les magistrats au palais vers 18 h, assemblée de Vizille le 21 juillet 1788 et vote par tête, prélude à la Révolution ; Stendhal témoin depuis le balcon de son grand-père, récit dans « Vie de Henry Brulard ».", ...WP("Journée des Tuiles", "Journ%C3%A9e_des_Tuiles") },
  { claim: "Halle Sainte-Claire : trois roses représentant les pouvoirs médiévaux de la ville, fontaine en pierre de Villebois (1874), lanterne à volets de bois.", ...WP("Halle Sainte-Claire", "Halle_Sainte-Claire") },
  { claim: "Halle Sainte-Claire : fin du XIXe siècle, architecte Hector Riondel inspiré des halles Baltard, piliers de fonte, murs de brique non porteurs, ancien couvent Sainte-Claire acquis par la ville en 1820, façade (têtes de lion, mascarons), fontaine au poisson et aux trois roses du blason de Grenoble, monument historique (2007).", ...WP("Halle Sainte-Claire", "Halle_Sainte-Claire") },
  { claim: "Sadi Carnot : président de la République, poignardé à Lyon en juin 1894 par l’anarchiste italien Caserio, mort dans la nuit, inhumé au Panthéon, petit-fils de Lazare Carnot.", ...WP("Sadi Carnot (homme d’État)", "Sadi_Carnot_(homme_d%27%C3%89tat)") },
  { claim: "Place Notre-Dame : tramway, porte du rempart romain (fin du IIIe siècle) démolie au début du XIXe siècle, musée de l’Ancien Évêché sous la place (baptistère, rempart), cathédrale succédant à une église contre le rempart, fontaine des Trois Ordres construite en 1888 et inaugurée par Félix Faure.", ...WP("Place Notre-Dame (Grenoble)", "Place_Notre-Dame_(Grenoble)") },
  { claim: "Assemblée des trois ordres au château de Vizille, été 1788.", ...WP("Journée des Tuiles", "Journ%C3%A9e_des_Tuiles") },
  { claim: "Frédéric Taulier : Grenoblois, avocat, professeur de droit, maire de Grenoble à deux reprises (1845-1848, 1849-1851), association alimentaire pour les ouvriers pauvres ouverte en 1851, « Le Vrai Livre du Peuple ».", ...WP("Frédéric Taulier", "Fr%C3%A9d%C3%A9ric_Taulier") },
  { claim: "Jacques Randon : né à Grenoble en 1795, gouverneur général de l’Algérie, ministre de la Guerre sous Napoléon III, avenue principale du quartier de l’Île-Verte à son nom.", ...WP("Jacques Louis Randon", "Jacques_Louis_Randon") },
  { claim: "Musée de Grenoble : créé en 1798 par Louis-Joseph Jay, bâtiment de 1994, premier tableau de Picasso entré dans les collections publiques françaises (1921), tour de l’Isle achevée en 1401 et reliée par une passerelle.", ...WP("Musée de Grenoble", "Mus%C3%A9e_de_Grenoble") },
  { claim: "Jongkind : peintre néerlandais, précurseur de l’impressionnisme, influence sur Monet, installation à La Côte-Saint-André, « Bords de l’Isère », quai Jongkind nommé en son honneur.", ...WP("Johan Barthold Jongkind", "Johan_Barthold_Jongkind") },
  { claim: "Quai Claude-Brosse : présence le long du trajet (origine du nom non trouvée).", reference: "OpenStreetMap", url: "https://www.openstreetmap.org", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "Stéphane Jay : industriel grenoblois, maire de Grenoble de 1896 à 1904.", reference: "Bibliothèque nationale de France, data.bnf.fr, « Stéphane Jay »", url: "https://data.bnf.fr/16557502/stephane_jay/fr.pdf", license: "Licence Ouverte Etalab 2.0" },
  { claim: "Téléphérique de la Bastille : inauguré en 1934, parmi les premiers construits dans une grande agglomération, bulles en service depuis 1976, gare basse quai Stéphane-Jay, dénivelé de 266 m.", ...WP("Téléphérique de Grenoble Bastille", "T%C3%A9l%C3%A9ph%C3%A9rique_de_Grenoble_Bastille") },
  { claim: "Jacques Cujas : juriste du XVIe siècle, droit romain, enseignement à Valence (faculté réunie à celle de Grenoble), conseiller honoraire au Parlement de Grenoble.", ...WP("Jacques Cujas", "Jacques_Cujas") },
  { claim: "Palais du Parlement du Dauphiné : Parlement créé en 1453 par Louis XI, troisième de France, partie la plus ancienne vers 1500 (gothique flamboyant), agrandissements au XVIe siècle, façade bicolore avec blasons et animaux sculptés, palais de justice jusqu’en 2002, propriété du département de l’Isère.", ...WP("Palais du Parlement du Dauphiné", "Palais_du_Parlement_du_Dauphin%C3%A9") },
  { claim: "Place Saint-André : collégiale du XIIIe siècle fondée par le dauphin Guigues, statue de Bayard, café de la Table Ronde (le plus ancien de Grenoble), lieu de la Résistance, arrestation de Jean Pain le 26 novembre 1943 et exécution le lendemain.", ...WP("Place Saint-André (Grenoble)", "Place_Saint-Andr%C3%A9_(Grenoble)") },
  { claim: "Jardin de Ville : plus ancien jardin public de Grenoble, jardin de l’hôtel de Lesdiguières, acquisition par la ville en 1719, hôtel de ville jusqu’en 1967, Maison de l’International, inscription aux monuments historiques (2021).", reference: "Monumentum (base Mérimée), « Ancien hôtel de Lesdiguières et Jardin de Ville à Grenoble »", url: "https://monumentum.fr/monument-historique/pa38000042/grenoble-ancien-hotel-de-lesdiguieres-et-jardin-de-ville", license: null },
  { claim: "Jardin de Ville, plus ancien jardin public de Grenoble ; hôtel de Lesdiguières, actuelle Maison de l’International.", reference: "Grenoble Alpes Tourisme, « Jardin de Ville »", url: "https://www.grenoble-tourisme.com/en/catalog/detail/jardin-de-ville-567777", license: null },
  { claim: "Place Grenette : pendaison pour sorcellerie (1606), fuite de Louis Mandrin (1753), journal clandestin d’Henri Grouès, futur abbé Pierre (1943).", ...WP("Place Grenette", "Place_Grenette") },
  { claim: "Place Grenette : marché aux grains, anciens noms (champ du Breuil, place du Breuil, Granaterie), place de la Liberté en 1794, émeute du 7 juin 1788 près du couvent des Dominicains, exécution d’Antoine Berthet en 1828 (inspiration du « Rouge et le Noir »), château d’eau Lavalette (1827) aux anges et dauphins de bronze.", ...WP("Place Grenette", "Place_Grenette") },
  { claim: "Journée des Tuiles place Grenette : patrouille de quatre soldats, un manifestant tué, un garçon de douze ans blessé, mort le soir même.", ...WP("Journée des Tuiles", "Journ%C3%A9e_des_Tuiles") },
  { claim: "Stendhal (Henri Beyle) : né à Grenoble le 23 janvier 1783 rue des Vieux-Jésuites, mort de sa mère quand il a sept ans, grand-père Henri Gagnon (homme des Lumières, maison place Grenette avec terrasse ensoleillée), maison paternelle « étroite, sombre », républicain depuis la Journée des Tuiles, départ pour Paris à seize ans.", ...WP("Stendhal", "Stendhal") },
  { claim: "Rue Jean-Jacques-Rousseau : rue Bournolens, rue des Vieux-Jésuites (1632), nom de Rousseau en 1794 puis rétabli le 7 novembre 1881, séjour de Rousseau en 1768 sous le nom de Monsieur Renou au numéro 2, maison de la famille Barnave au numéro 4, maison natale de Stendhal au numéro 14, maison Rabot au numéro 17, carré SATOR au numéro 20.", ...WP("Rue Jean-Jacques-Rousseau (Grenoble)", "Rue_Jean-Jacques-Rousseau_(Grenoble)") },
];
