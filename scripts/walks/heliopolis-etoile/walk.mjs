// Balade : de la rue d'Héliopolis à la station Charles-de-Gaulle–Étoile (Paris 17e). Aller simple.
// Fil rouge : on part d'une rue nommée d'après une victoire de Kléber en Égypte (1800), on arrive
// sous l'Arc de Triomphe où « Héliopolis » est gravé sur un bouclier ; entre les deux, deux
// maréchaux de Magenta (Niel, Mac-Mahon), et des vies moins guerrières.
// Écrite selon docs/charte-ecriture.md, à partir de fiche-recherche.md validée par l'autrice.
// Balade test proposée au public. Départ : une entreprise (adresse non confidentielle).
//
// Aller simple (route-aller.json = route.json), choisi par l'autrice : par l'avenue Mac-Mahon.
//   ~1 210 m, 16 min : rue d'Héliopolis, rue Rennequin (boulevard Pereire), avenue Niel,
//   avenue des Ternes (traversée), avenue Mac-Mahon, rue de Tilsitt, avenue Carnot
//   sur place ~4 min : à l'arrivée, avenue Carnot, face à l'Arc de Triomphe
//   pas de retour (anecdotes vide)
// Contrôle du tracé : controle-trace.md. Une ligne commençant par "## " devient un intertitre.
// Repères de mise en espace ({@lieu}, {arrêt}, {reprise}, {attendre}, {vérifier}) : scripts/walks/anchors.mjs.

export const walk = {
  slug: "heliopolis-etoile",
  title: "De la rue d’Héliopolis à l’Arc de Triomphe : une victoire, deux maréchaux, une môme et un compositeur",
  neighborhood: "Les Ternes, Paris 17e",
  // Marche 16 min + arrêt à l'arrivée ~4 min.
  durationMinutes: 20,
  distanceMeters: 1210,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons, en particulier le boulevard Pereire et l’avenue des Ternes, très passante. À l’arrivée, ne traversez jamais la place de l’Étoile : pour rejoindre l’Arc de Triomphe, prenez le passage souterrain depuis les Champs-Élysées ou l’avenue de la Grande-Armée.",
  thingsToSpot: [
    "L’immeuble des frères Perret, au 83 avenue Niel",
    "Les anciens Magasins réunis, au coin de l’avenue Niel et de l’avenue des Ternes",
    "L’ancien hôtel particulier à marquise du 33 avenue Mac-Mahon et ses têtes de chiens sculptées",
    "La façade néo-mauresque du 29 avenue Mac-Mahon",
    "Le cinéma Mac-Mahon, au numéro 5",
    "L’Arc de Triomphe, droit devant, tout au long de l’avenue Mac-Mahon",
  ],
  intro: `## Rue d’Héliopolis

{@depart}{arrêt} Vous êtes rue d’Héliopolis. Héliopolis, c’est loin d’ici. C’est en Égypte, tout près du Caire. Et c’est le nom d’une bataille.

Bonaparte a quitté l’Égypte, et il a confié son armée au général Kléber. Celui-ci veut ramener ses soldats en France, avec les honneurs. Il négocie, et un accord est signé. Mais les Britanniques ne le respectent pas. Alors Kléber refuse de capituler. Face à lui, l’armée ottomane marche sur Le Caire, dont la population s’est soulevée. Le 20 mars 1800, il l’attaque près d’Héliopolis, et la bat. Puis il rentre au Caire, et réprime l’insurrection.

Cette rue n’a pas toujours été parisienne. Elle s’appelait la rue de la Fontaine-des-Ternes, et elle faisait partie de Neuilly. Elle est rattachée à Paris en 1863, et ne prend son nom de victoire que plus tard.

Cette balade vous emmène, en une vingtaine de minutes, jusqu’à la place de l’Étoile. En chemin : deux maréchaux, un charpentier de génie, une chanteuse des rues et un compositeur. Et à l’arrivée, un mot à retrouver. Ce mot, c’est Héliopolis. Gardez-le en tête.

## Rue Rennequin

{@rue-rennequin}{reprise} Mettez-vous en route : dos au numéro 3, partez sur votre droite. Au bout de la rue, traversez la rue Guillaume-Tell, et continuez tout droit dans la rue Rennequin.

Cette rue porte le nom d’un charpentier venu de Liège, au dix-septième siècle : Rennequin Sualem, que les Français appelaient Samuel Rennequin. Un homme qui ne savait pas signer son nom : ses contrats, il les signait d’une croix. Et pourtant, c’est lui qui a conçu l’une des merveilles du règne de Louis XIV : la machine de Marly.

Sur la Seine, à Bougival, la machine fait tourner quatorze roues. Elles montent l’eau du fleuve de cent soixante-trois mètres, jusqu’aux bassins et aux fontaines du château de Marly et du parc de Versailles. À ses débuts, elle élève six mille mètres cubes d’eau par jour.

On raconte que Louis XIV, émerveillé, lui demanda comment il était parvenu à une telle chose. Et que Rennequin, qui ne parlait que le wallon, répondit : « Tot tusant, Sire. » En réfléchissant, Sire. Sur sa tombe, ses descendants ont fait graver qu’il était le seul inventeur de la machine de Marly.

{@boulevard-pereire} Vous arrivez au boulevard Pereire. Traversez-le prudemment, aux passages piétons : il a deux chaussées, une de chaque côté d’une promenade.

Les Pereire, ce sont deux frères, Émile et Isaac, de grands entrepreneurs du dix-neuvième siècle : la banque, l’immobilier, et surtout les chemins de fer. Au milieu des années 1850, ils construisent ici une ligne de train, la ligne d’Auteuil. Les communes de l’époque leur offrent les terrains, à une condition : tracer un boulevard de chaque côté de la voie. Le train passe dans une tranchée, sans aucun passage à niveau. Et ce boulevard devient la première rue tracée dans cette campagne encore vide de maisons.

À la fin des années 1980, la tranchée est recouverte : le RER C, le réseau express régional, remplace la vieille ligne, et une promenade prend la place du ciel ouvert. La rue Rennequin donne d’ailleurs accès à deux de ces promenades, qui portent les noms de deux résistantes : Gilberte Brossolette et Rosemonde Pujol.

Sous l’Occupation, ce boulevard a failli changer de nom. Les frères Pereire étaient juifs. Le directeur d’un institut antisémite propose alors de le rebaptiser du nom d’un agitateur antisémite, Édouard Drumont. Le projet n’aboutit pas. Et c’est sur ce même boulevard, un peu plus loin, que la grande tragédienne Sarah Bernhardt est morte, en 1923. Un jeune compositeur y a aussi vécu, au tout début du vingtième siècle : Maurice Ravel. Gardez son nom, vous le retrouverez à l’arrivée.

## Avenue Niel

{@immeuble-perret} Au bout de la rue Rennequin, regardez l’immeuble d’angle, sur votre gauche : c’est le numéro 83 de l’avenue Niel. Un immeuble en pierre de taille, construit en 1904 par les frères Perret. L’aîné, Auguste Perret, deviendra l’un des premiers grands spécialistes du béton armé. Et de l’autre côté de l’avenue, au numéro 84, un immeuble de 1910 a reçu un prix au concours de façades de la Ville de Paris.

{@avenue-niel} Prenez à droite la large avenue Niel, et suivez-la tout droit.

{@numero-46} Un peu plus loin, de l’autre côté de l’avenue, au numéro 46, a vécu Mistinguett, la meneuse de revue, chanteuse et actrice. Née à Enghien-les-Bains, elle mourra à Bougival, là même où tournait la machine de Rennequin.

Le maréchal Niel, lui, est un homme du génie militaire : des sièges et des fortifications. Sorti de l’École polytechnique, il se distingue à la prise de Constantine, en Algérie, puis en Crimée. En 1859, en Italie, il se bat à Magenta, puis à Solférino, et Napoléon III le fait maréchal de France. Retenez ce nom de Magenta : il va revenir. Devenu ministre de la Guerre, Niel veut moderniser l’armée, malgré les oppositions. Il meurt en 1869, sans avoir achevé sa réforme.

On le surnommait « le Poliorcète », d’un mot grec qui veut dire le preneur de villes. C’est lui qui dirige le siège de Sébastopol, en Crimée. C’est lui aussi qui donne aux fantassins français un excellent fusil, le Chassepot. Et bien avant, de 1840 à 1846, il avait dirigé les fortifications de Saint-Denis, au nord de Paris. À sa mort, son char funèbre, tiré par six chevaux, traverse Paris jusqu’aux Invalides.

Cette avenue a longtemps porté un autre nom : l’avenue du Prince-Jérôme, en l’honneur du plus jeune frère de Napoléon Ier. Elle prend le nom du maréchal en 1875. Et elle a mis du temps à se faire : en 1886, il lui manque encore un morceau, de cent soixante-huit mètres, avant l’avenue des Ternes.

{@rue-pierre-demours} Vous croisez la rue Pierre-Demours. Pierre Demours était médecin oculiste, et propriétaire d’une partie des terrains. Au numéro 21 de cette rue jaillissait une source, exploitée au dix-neuvième siècle. Et ce bout de rue est très ancien : il figure déjà sur un plan de 1730.

Les Ternes, justement : d’où vient ce nom ? Au Moyen Âge, il y avait ici une ferme qui appartenait à l’évêque de Paris, hors de la ville : une villa externa, une ferme extérieure. Externa, puis Estern, puis Ternes : c’est l’explication la plus souvent admise. Autour de cette ferme, puis d’un château, un hameau se forme.

Ce château des Ternes a eu des habitants illustres. Au seizième siècle, il est bâti pour Pierre Habert, poète et calligraphe, valet de chambre du roi Henri III. Plus tard, le grand prédicateur Bossuet y a vécu, et le marquis de Galliffet y donne des fêtes magnifiques.

À la Révolution, le hameau est rattaché à la toute nouvelle commune de Neuilly. Puis, vers 1840, on construit autour de la capitale une enceinte fortifiée, qui coupe Neuilly en deux. Le hameau se retrouve à l’intérieur des fortifications. Et en 1863, Paris l’annexe : il devient le soixante-cinquième quartier de la ville.

C’est aussi aux Ternes, à l’entrée du parc du château, qu’un drame frappe la famille royale. Le 13 juillet 1842, le fils aîné du roi Louis-Philippe, le duc d’Orléans, meurt après un accident de voiture à cheval. En sa mémoire, la paroisse du quartier porte son prénom : Saint-Ferdinand des Ternes. L’entrée du parc donnait sur une route au nom étrange : la route de la Révolte. On raconte que Louis XV l’avait fait restaurer pour contourner Paris, fâché contre les Parisiens. Elle était en si mauvais état que le cortège funèbre de Louis XIV s’y était embourbé.

Revenons à l’avenue. Tout en haut, au numéro 98, en 1929, un huissier et un commissaire de police viennent expulser un marchand de cycles. Ils sont accueillis par un millier de commerçants, venus manifester leur solidarité, et leur colère.

{@numero-17} Au numéro 17, le 21 mai 1894, une bombe est déposée devant une porte. Ce jour-là, on vient d’exécuter un anarchiste, Émile Henry. La porte est celle de l’ancien appartement de l’abbé Garnier, qui dirigeait un journal catholique et nationaliste.

L’avenue a aussi sa part de romans et de chansons. En 1935, un journal allemand publie en feuilleton un roman dont le titre veut dire « Le Secret de l’avenue Niel ». Ses auteurs, Marcel Allain et Pierre Souvestre, sont les créateurs de Fantômas, le génie du crime insaisissable, né en 1911. Et une chanson de Mireille et Jean Nohain évoque un entresol de l’avenue.

Au bout de l’avenue Niel, vous allez traverser l’avenue des Ternes. C’était la grande rue du hameau, sur la vieille route de Saint-Germain. Sous la Révolution, on l’a même appelée la route de la Montagne-du-Bon-Air. Dans les années 1950, on a élargi sa chaussée pour les voitures, au détriment des trottoirs. Au numéro 16, un traiteur, la Maison Pou, est installé depuis 1830. Et au numéro 25, un Monoprix a remplacé un Prisunic, l’un des premiers magasins d’alimentation en libre-service de France.

{@magasins-reunis} Sur votre gauche, au bout de l’avenue Niel, voyez le grand bâtiment d’angle. Ce sont les anciens grands magasins « À l’économie ménagère », devenus les Magasins réunis, construits en 1912 par l’architecte Marcel Oudin. Depuis le début des années 1990, c’est une Fnac, venue de l’une des toutes premières, la Fnac Étoile.

{@avenue-des-ternes} Vous arrivez sur l’avenue des Ternes, très passante. Traversez-la aux passages piétons, et continuez tout droit en face : c’est l’avenue Mac-Mahon.

## Avenue Mac-Mahon

{@avenue-mac-mahon} Devant vous, l’avenue Mac-Mahon. Et au bout, déjà, l’Arc de Triomphe.

Patrice de Mac Mahon descend d’une famille irlandaise, réfugiée en France à la fin du dix-septième siècle. Souvenez-vous de Magenta : en 1859, pendant la bataille, il pousse ses troupes en avant sans en avoir reçu l’ordre. Moitié par chance, moitié par audace et par flair. La victoire est française, et Napoléon III le fait maréchal, et duc de Magenta. Niel et Mac Mahon : deux maréchaux de la même bataille, dans deux avenues qui se suivent. Elles ont d’ailleurs porté le même nom, avenue du Prince-Jérôme.

La suite est moins glorieuse. En 1870, contre la Prusse, il est battu en Alsace, puis blessé et fait prisonnier à Sedan. Mais trois ans plus tard, il devient président de la République. Élu par une majorité royaliste, il ne devait être qu’un président de transition, avant le retour d’un roi. Le roi n’est jamais revenu. C’est de son mandat que date le septennat, la présidence de sept ans. Et c’est pendant sa présidence, en 1875, que l’avenue reçoit son nom. Une avenue baptisée du nom d’un président en exercice, de son vivant !

{@numero-22-bis} Au numéro 22 bis, de l’autre côté de l’avenue, le 8 octobre 1943, un résistant, Cesare Luccarini, lance une grenade dans un restaurant fréquenté par l’occupant. Elle n’explose pas. Il appartient au groupe de résistants que l’on connaîtra sous le nom de l’Affiche rouge.

{@numero-33} Au numéro 33, au coin du passage des Acacias, un ancien hôtel particulier, avec une marquise au-dessus de la porte. Levez les yeux, et cherchez sur sa façade des têtes de caniche et de bouledogue sculptées.

{@numero-29} Juste après, au numéro 29, une façade étonnante, inspirée de l’Orient : de grosses pierres en relief, des fenêtres en arc, des visages sculptés. On dit ce style néo-mauresque. Elle a été construite en 1902 pour un médecin, Francisco Henríquez de Zubiría, vice-champion olympique de tir à la corde aux Jeux de Paris, en 1900.

Et en face, au 18 bis, un chalet ! Construit en 1897, c’est aujourd’hui une crèche. On raconte qu’un guérisseur, le zouave Jacob, y aurait reçu ses patients.

{@numero-19} Au numéro 19, un immeuble de 1896, dessiné par l’architecte Jacques Hermant. Le marquis de Dion, l’un des pionniers de l’automobile, y a vécu.

{@rue-troyon} Un peu plus bas, de l’autre côté de l’avenue, voyez le coin de la rue Troyon. À l’automne 1935, une jeune chanteuse de dix-neuf ans chante ici, dans la rue. Un homme la remarque : Louis Leplée, qui dirige un cabaret élégant des Champs-Élysées, le Gerny’s. Elle chante surtout les chansons de Fréhel. Il l’engage, et lui trouve un nom de scène : la môme Piaf. Elle s’appelle Édith Gassion. Le monde entier la connaîtra sous le nom d’Édith Piaf.

{@numero-17-mac-mahon} Au numéro 17, au coin de la rue du Général-Lanrezac, un immeuble Art déco de 1930. Le général Lanrezac, en août 1914, décide seul de faire reculer son armée, menacée d’encerclement, et il la sauve : près de trois cent mille hommes. Joffre le destitue. On reconnaîtra plus tard qu’il a sauvé le début de la guerre.

Au numéro 13 a vécu le poète Jean Rameau, que l’on applaudissait au cabaret du Chat noir, à Montmartre. Et en face, au 6 bis, en 1965, un jeune couturier ouvre sa propre maison, dans une pièce de quarante mètres carrés, avec quatre ouvrières : Emanuel Ungaro.

{@cinema-mac-mahon} Au numéro 5, le cinéma Mac-Mahon. Il a ouvert en 1938, et c’est toujours l’un des hauts lieux de la cinéphilie parisienne : on y projette les grands films d’autrefois.

L’avenue Mac-Mahon est longue de quatre cents mètres, et large de trente-six. Les voitures n’y roulent que vers l’Étoile ; dans l’autre sens, elle est réservée aux bus, aux taxis et aux vélos. Elle a été ouverte en deux fois : d’abord près de l’Étoile, en 1854, puis jusqu’à l’avenue des Ternes, en 1867. Et devant vous, l’Arc de Triomphe grandit à chaque pas.

Mettez l’audio sur pause, et profitez de la vue jusqu’au bout de l’avenue. Reprenez l’écoute au coin de la rue de Tilsitt, la rue qui fait le tour de la place.

{@rue-de-tilsitt}{attendre} Ne traversez pas vers la place : tournez à droite dans la rue de Tilsitt. Avec sa jumelle, la rue de Presbourg, elle forme un cercle parfait autour de la place. Son nom rappelle un traité signé par Napoléon en 1807, à Tilsit, en Prusse. Et ses hôtels particuliers ont tous été bâtis sur le même modèle, dessiné par l’architecte Hittorff. L’un d’eux, au numéro 1, de l’autre côté de la place, l’hôtel de Carcano, renfermait des tableaux de Delacroix et de Corot. C’est aujourd’hui l’ambassade du Qatar.

{@avenue-carnot} Tournez encore à droite, dans l’avenue Carnot.

{@arrivee} Vous voici devant l’entrée de la station Charles-de-Gaulle–Étoile. Arrêtez-vous, et tournez-vous vers l’Arc de Triomphe.`,
  tour: `## La place de l’Étoile

{@arrivee-sur-place} L’avenue où vous êtes, l’avenue Carnot, est la plus courte des douze avenues de l’Étoile. Au printemps, ses arbres, des paulownias, se couvrent de fleurs violettes. Louis Aragon, dont la mère tenait une pension au numéro 20, l’appelait « l’avenue aux catalpas ». Il se trompait d’arbre.

Au numéro 4, juste ici, a vécu Maurice Ravel, de 1908 à 1917. Il y compose Ma mère l’Oye, et le ballet Daphnis et Chloé. Dans une lettre, il parle de son appartement : « une vue magnifique, un appartement délicieux ». Au numéro 6 est mort Juan Bautista Alberdi, qui avait inspiré la constitution de l’Argentine.

Douze avenues partent d’ici, en étoile : d’où le nom de place de l’Étoile. Elles ont été achevées sous le Second Empire, à l’époque du baron Haussmann. Autour de la place, les hôtels particuliers sont tous construits sur le même modèle : on les a appelés les hôtels des Maréchaux. Depuis 1970, après la mort du général de Gaulle, la place porte son nom. Mais tout le monde dit encore : l’Étoile.

Et au centre, l’Arc de Triomphe. Au lendemain de la victoire d’Austerlitz, Napoléon promet à ses soldats : « Vous ne rentrerez dans vos foyers que sous des arcs de triomphe. » Le décret date de 1806. Mais il faudra trente ans pour achever l’Arc. Napoléon, lui, ne passera dessous qu’après sa mort : quand ses cendres reviennent à Paris, le cortège passe sous l’Arc.

L’Arc a vu passer bien des histoires. Le corps de Victor Hugo y a été veillé toute une nuit, avant son entrée au Panthéon. Un aviateur, Charles Godefroy, est passé en avion sous la grande arche, en 1919. Et depuis 1921, un soldat inconnu, mort pendant la Première Guerre mondiale, repose sous l’Arc.

Maintenant, levez les yeux vers le haut de l’Arc. Tout en haut, trente boucliers portent des noms de batailles de la Révolution et de l’Empire : Valmy, Arcole, Rivoli, les Pyramides… et Héliopolis. Le nom de la rue d’où vous êtes partis. Vous ne pourrez pas le lire d’ici, mais il est là-haut, gravé dans la pierre. Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.

Sous vos pieds, la station Charles-de-Gaulle–Étoile. Elle a ouvert en 1900. Pendant plus d’un mois, les rames de la toute nouvelle ligne 1 la traversaient sans s’arrêter. Aujourd’hui, trois lignes de métro et le RER A s’y croisent.`,
  anecdotes: "",
};

// Repères de mise en espace : où se trouve ce dont parle un paragraphe marqué {@identifiant}.
// Rue : point du tracé où on la rencontre (calculé sur route-aller.json). Bâtiment : son adresse,
// géocodée par la Base adresse nationale. Contrôle : node scripts/walks/mise-en-espace.mjs heliopolis-etoile
export const anchors = {
  depart: { label: "3 rue d’Héliopolis", lat: 48.884628, lng: 2.294127 },
  "rue-rennequin": { label: "Rue Rennequin", lat: 48.884355, lng: 2.294385 },
  "boulevard-pereire": { label: "Boulevard Pereire", lat: 48.883953, lng: 2.294908 },
  "avenue-niel": { label: "Avenue Niel", lat: 48.882966, lng: 2.296235 },
  "immeuble-perret": { label: "83 avenue Niel", lat: 48.88326, lng: 2.296329 },
  "numero-46": { label: "46 avenue Niel", lat: 48.882689, lng: 2.296497 },
  "rue-pierre-demours": { label: "Rue Pierre-Demours", lat: 48.881856, lng: 2.295679 },
  "numero-17": { label: "17 avenue Niel", lat: 48.880211, lng: 2.294774 },
  "magasins-reunis": { label: "2 avenue Niel, Magasins réunis", lat: 48.878852, lng: 2.294542 },
  "avenue-des-ternes": { label: "Avenue des Ternes", lat: 48.878693, lng: 2.29404 },
  "avenue-mac-mahon": { label: "Avenue Mac-Mahon", lat: 48.878564, lng: 2.294004 },
  "numero-22-bis": { label: "22 bis avenue Mac-Mahon", lat: 48.87775, lng: 2.29455 },
  "numero-33": { label: "33 avenue Mac-Mahon", lat: 48.877743, lng: 2.29408 },
  "numero-29": { label: "29 avenue Mac-Mahon", lat: 48.877488, lng: 2.294149 },
  "numero-19": { label: "19 avenue Mac-Mahon", lat: 48.876767, lng: 2.294269 },
  "rue-troyon": { label: "Coin de l’avenue Mac-Mahon et de la rue Troyon", lat: 48.876597, lng: 2.294818 },
  "numero-17-mac-mahon": { label: "17 avenue Mac-Mahon", lat: 48.876393, lng: 2.294333 },
  "cinema-mac-mahon": { label: "5 avenue Mac-Mahon, cinéma", lat: 48.875536, lng: 2.294479 },
  "rue-de-tilsitt": { label: "Rue de Tilsitt", lat: 48.875321, lng: 2.294616 },
  "avenue-carnot": { label: "Avenue Carnot", lat: 48.875179, lng: 2.29406 },
  arrivee: { label: "Entrée de la station, avenue Carnot", lat: 48.875284, lng: 2.293873 },
  "arrivee-sur-place": { label: "Avenue Carnot", lat: 48.875284, lng: 2.293873 },
};

// Lieux numérotés sur la carte, dans l'ordre de passage.
export const places = [
  { name: "Départ : 3 rue d’Héliopolis", lat: 48.884603, lng: 2.294081, position: 1 },
  { name: "83 avenue Niel : immeuble des frères Perret (1904)", lat: 48.88326, lng: 2.296329, position: 2 },
  { name: "Coin de l’avenue Niel et de l’avenue des Ternes : les anciens Magasins réunis (1912)", lat: 48.878852, lng: 2.294542, position: 3 },
  { name: "Coin de l’avenue Mac-Mahon et de la rue Troyon : Édith Piaf y fut découverte en 1935", lat: 48.876597, lng: 2.294818, position: 4 },
  { name: "5 avenue Mac-Mahon : le cinéma Mac-Mahon (1938)", lat: 48.875536, lng: 2.294479, position: 5 },
  { name: "Arrivée : entrée de la station Charles-de-Gaulle–Étoile, avenue Carnot", lat: 48.875319, lng: 2.293843, position: 6 },
];

const WP = (title, path) => ({
  reference: `Wikipédia, « ${title} »`,
  url: `https://fr.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});

export const accessedOn = "2026-10-29";

export const sources = [
  { claim: "Tracé, longueurs, temps de marche, rues suivies et traversées.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org/#map=16/48.8800/2.2945", license: "ODbL" },
  { claim: "Rue d’Héliopolis : nom de la victoire de l’armée de Kléber du 20 mars 1800 ; ancienne rue de la Fontaine-des-Ternes, à Neuilly, rattachée à Paris en 1863 et renommée en 1877.", ...WP("Rue d’Héliopolis", "Rue_d%27H%C3%A9liopolis") },
  { claim: "Bataille d’Héliopolis : armée d’Orient confiée à Kléber après le départ de Bonaparte, accord d’évacuation non respecté par les Britanniques, victoire sur l’armée ottomane le 20 mars 1800, insurrection du Caire réprimée.", ...WP("Bataille d’Héliopolis (1800)", "Bataille_d%27H%C3%A9liopolis_(1800)") },
  { claim: "Rue Rennequin : nom du mécanicien liégeois Samuel Rennequin, constructeur de la machine de Marly ; accès aux promenades Gilberte-Brossolette et Rosemonde-Pujol, nommées pour deux résistantes.", ...WP("Rue Rennequin", "Rue_Rennequin") },
  { claim: "Rennequin Sualem : maître-charpentier liégeois, concepteur de la machine de Marly ; quatorze roues élevant l’eau de 163 m pour Marly et Versailles, 6 000 m³ par jour au début ; anecdote du « Tot tusant, Sire » ; contrats signés d’une croix ; pierre tombale « seul inventeur de la machine de Marly ».", ...WP("Rennequin Sualem", "Rennequin_Sualem") },
  { claim: "Machine de Marly, à Bougival, sur la Seine.", ...WP("Machine de Marly", "Machine_de_Marly") },
  { claim: "Boulevard Pereire : né avec la ligne d’Auteuil des frères Pereire (1852-1854), terrains offerts par les communes contre un boulevard de chaque côté, ligne en tranchée sans passage à niveau, première voie de cet espace rural ; tranchée recouverte à la fin des années 1980 pour le RER C ; projet de rebaptême antisémite sous l’Occupation, sans suite ; mort de Sarah Bernhardt au numéro 56 en 1923 ; Maurice Ravel au numéro 19 de 1901 à 1904.", ...WP("Boulevard Pereire", "Boulevard_Pereire") },
  { claim: "Frères Pereire : Émile et Isaac, entrepreneurs (banque, immobilier, chemins de fer).", ...WP("Frères Pereire", "Fr%C3%A8res_Pereire") },
  { claim: "Avenue Niel : ancienne avenue du Prince-Jérôme, nom actuel en 1875, section manquante en 1886 ; n° 83 bâti par les frères Perret en 1904 ; n° 84, immeuble de 1910 lauréat du concours de façades de 1911 ; n° 46, Mistinguett ; n° 17, bombe du 21 mai 1894 ; n° 98, expulsion empêchée par un millier de commerçants en 1929 ; n° 2-10, grands magasins de 1912 par Marcel Oudin ; feuilleton de Marcel Allain et Pierre Souvestre (1935) ; chanson de Mireille et Jean Nohain.", ...WP("Avenue Niel", "Avenue_Niel") },
  { claim: "Auguste Perret : architecte, l’un des premiers spécialistes du béton armé.", ...WP("Auguste Perret", "Auguste_Perret") },
  { claim: "Mistinguett : meneuse de revue, chanteuse et actrice, née à Enghien-les-Bains, morte à Bougival.", ...WP("Mistinguett", "Mistinguett") },
  { claim: "Adolphe Niel : polytechnicien, officier du génie, Constantine, Crimée, Magenta et Solférino, maréchal, ministre de la Guerre, réforme de l’armée inachevée, mort en 1869 ; surnommé « le Poliorcète » ; siège de Sébastopol ; fusil Chassepot ; fortifications de Saint-Denis de 1840 à 1846 ; char funèbre à six chevaux du ministère de la Guerre aux Invalides.", ...WP("Adolphe Niel", "Adolphe_Niel") },
  { claim: "Fantômas : génie du crime créé en 1911 par Pierre Souvestre et Marcel Allain.", ...WP("Fantômas", "Fant%C3%B4mas") },
  { claim: "Rue Pierre-Demours : médecin oculiste propriétaire de terrains, source au n° 21, tronçon sur le plan de 1730.", ...WP("Rue Pierre-Demours", "Rue_Pierre-Demours") },
  { claim: "Quartier des Ternes : villa externa de l’évêque de Paris, château et hameau, rattaché à Neuilly en 1792, coupé par l’enceinte de Thiers (1840), annexé à Paris en 1863, 65e quartier ; château bâti au XVIe siècle pour Pierre Habert, valet de chambre de Henri III, habité par Bossuet, fêtes du marquis de Galliffet ; mort du duc d’Orléans le 13 juillet 1842 à l’entrée du parc, paroisse Saint-Ferdinand des Ternes ; route de la Révolte, restaurée selon la tradition par Louis XV pour éviter Paris, où le cortège funèbre de Louis XIV s’était embourbé.", ...WP("Quartier des Ternes", "Quartier_des_Ternes") },
  { claim: "Avenue des Ternes : rue principale du hameau, route de Saint-Germain, route de la Montagne-du-Bon-Air en 1793, chaussée élargie dans les années 1950, Maison Pou depuis 1830, Prisunic (l’un des premiers libre-service d’alimentation en France) devenu Monoprix au n° 25, Magasins réunis devenus la Fnac par transfert de la Fnac Étoile.", ...WP("Avenue des Ternes", "Avenue_des_Ternes") },
  { claim: "Avenue Mac-Mahon : ancienne avenue du Prince-Jérôme, nom donné en 1875 du vivant du président ; n° 22 bis, grenade de Cesare Luccarini (1943) ; n° 33, têtes de caniche et de bouledogue ; n° 29, immeuble néo-mauresque de 1902 ; n° 18 bis, chalet de 1897 ; n° 19, immeuble de Jacques Hermant (1896), marquis de Dion ; n° 17, immeuble Art déco de 1930 ; n° 13, le poète Jean Rameau, applaudi au Chat noir ; n° 6 bis, maison de couture d’Emanuel Ungaro ouverte en 1965 dans 40 m² avec quatre ouvrières ; n° 5, cinéma ouvert en 1938 ; Édith Piaf au coin de la rue Troyon en 1935 ; avenue de 36 m de large, circulation vers l’Étoile et voie réservée aux bus, taxis et vélos dans l’autre sens, ouverte en 1854 puis en 1867.", ...WP("Avenue Mac-Mahon", "Avenue_Mac-Mahon") },
  { claim: "Patrice de Mac Mahon : famille irlandaise réfugiée en France en 1689, Magenta (1859), maréchal et duc de Magenta, Sedan (1870), président de la République de 1873 à 1879, élu par une majorité royaliste comme président de transition vers une restauration, instauration du septennat.", ...WP("Patrice de Mac Mahon", "Patrice_de_Mac_Mahon") },
  { claim: "Édith Piaf : née Édith Gassion en 1915 ; à l’automne 1935, chante au coin de l’avenue Mac-Mahon et de la rue Troyon, engagée par Louis Leplée au Gerny’s, qui lui donne le nom de « la môme Piaf » ; elle chante alors surtout le répertoire de Fréhel.", ...WP("Édith Piaf", "%C3%89dith_Piaf") },
  { claim: "Rue du Général-Lanrezac : le général Lanrezac sauve son armée de 290 000 hommes en août 1914, destitué par Joffre, réhabilité ensuite.", ...WP("Rue du Général-Lanrezac", "Rue_du_G%C3%A9n%C3%A9ral-Lanrezac") },
  { claim: "Rue de Tilsitt : cercle parfait avec la rue de Presbourg, traités de Tilsit (1807), hôtels sur le modèle de Hittorff ; n° 1, hôtel de Carcano, tableaux de Delacroix et de Corot, ambassade du Qatar depuis 2007.", ...WP("Rue de Tilsitt", "Rue_de_Tilsitt") },
  { claim: "Avenue Carnot : plus courte des douze avenues de l’Étoile, paulownias, « l’avenue aux catalpas » d’Aragon, pension de sa mère au n° 20 ; Maurice Ravel au n° 4 de 1908 à 1917 ; plaque de Juan Bautista Alberdi au n° 6.", ...WP("Avenue Carnot (Paris)", "Avenue_Carnot_(Paris)") },
  { claim: "Place Charles-de-Gaulle : douze avenues, hôtels des Maréchaux, Haussmann, nom donné en 1970, passage souterrain pour piétons vers l’Arc.", ...WP("Place Charles-de-Gaulle", "Place_Charles-de-Gaulle") },
  { claim: "Arc de triomphe de l’Étoile : promesse de Napoléon après Austerlitz, décret de 1806, inauguration en 1836, cendres de Napoléon, Victor Hugo veillé en 1885, Charles Godefroy en avion en 1919, Soldat inconnu (1921), trente boucliers de batailles dont Héliopolis.", ...WP("Arc de triomphe de l’Étoile", "Arc_de_triomphe_de_l%27%C3%89toile") },
  { claim: "Station Charles de Gaulle – Étoile : ouverte le 1er septembre 1900, traversée sans arrêt par les rames de la ligne 1 depuis le 19 juillet ; correspondance avec le RER A en 1970.", ...WP("Charles de Gaulle - Étoile (métro de Paris)", "Charles_de_Gaulle_-_%C3%89toile_(m%C3%A9tro_de_Paris)") },
  { claim: "N° 83 avenue Niel, à l’angle du 48-50 rue Rennequin : immeuble d’habitation des frères Perret (1904).", reference: "Cité de l’architecture et du patrimoine, Archives d’architecture contemporaine, fonds Perret (535 AP), dossier « Immeuble d’habitation, av. Niel, Paris 17e »", url: "https://archiwebture.citedelarchitecture.fr/archives/archives/fonds/FRAPN02_PERAU/inventaire/dossier-95997/open:all" },
  { claim: "N° 29 avenue Mac-Mahon : façade en pierre de taille d’inspiration orientale et Renaissance, lourds bossages, baies cintrées, mascarons ; construite pour Francisco Henríquez de Zubiría, vice-champion olympique de tir à la corde aux Jeux de 1900, par l’architecte Georges Massa ; deux étages, puis trois de plus l’année suivante.", reference: "Paris Zigzag, « La façade délirante du 29 de l’avenue Mac-Mahon »", url: "https://www.pariszigzag.fr/insolite/lieux-insolites/la-facade-delirante-du-29-de-lavenue-mac-mahon/" },
  { claim: "Avenue Carnot : 64 paulownias recensés parmi ses arbres d’alignement.", reference: "Ville de Paris, Paris Data, jeu de données « Les arbres »", url: "https://opendata.paris.fr/explore/dataset/les-arbres/", license: "ODbL" },
  { claim: "Lieux tels qu’ils sont aujourd’hui : Fnac Paris Ternes au 26-30 avenue des Ternes, Monoprix au n° 25, Maison Pou près du n° 16, cinéma Mac-Mahon au 5 avenue Mac-Mahon, crèche municipale de l’Étoile et chalet de 1897 au 18 bis, entrée « Avenue Carnot » de la station (accès 5, accessible en fauteuil, ascenseur vers le RER A), ambassade du Qatar à l’hôtel de Carcano.", reference: "OpenStreetMap", url: "https://www.openstreetmap.org/#map=17/48.8775/2.2945", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "Façades vues sur place en images : n° 3 rue d’Héliopolis, n° 83 avenue Niel (pierre de taille), n° 33 avenue Mac-Mahon (marquise, décor sculpté), n° 19 et immeuble Art déco du n° 17 avenue Mac-Mahon.", reference: "Google Street View, images de 2023", url: "https://www.google.com/maps/@48.8777,2.2942,17z" },
  { claim: "Cinéma Mac-Mahon : programmation de classiques et de films de patrimoine.", reference: "Site du cinéma Mac-Mahon", url: "https://www.cinemamacmahon1938.com/" },
];
