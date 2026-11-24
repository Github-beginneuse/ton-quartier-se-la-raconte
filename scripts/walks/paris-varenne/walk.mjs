// Balade « Varenne » : boucle au départ de la station de métro Varenne (ligne 13), Paris 7e.
// Fil rouge : les jardins cachés du faubourg Saint-Germain. Derrière les portes de la rue de Varenne
// et les murs de la rue de Babylone : le jardin du musée Rodin, celui de Matignon, celui des Missions
// étrangères, l'ancien potager des Filles de la Charité ; au retour, l'hôtel des Invalides et Napoléon.
// Écrite selon docs/charte-ecriture.md, à partir de fiche-recherche.md (matière validée par l'autrice
// le 18/11/2026, compléments du 19/11 : Invalides et Napoléon). Sans marche test : vérifications sur
// image par l'autrice le 19/11 (Dôme visible du boulevard, jardin Rodin invisible, mur de la rue de
// Babylone, bas-reliefs du 98 rue du Bac, plaques), voir la fiche.
//
// Décisions de l'autrice : pas de détour ni de mention de la chapelle de la Médaille miraculeuse ;
// un détail visuel non vu par elle est dit d'après la source, sans « regardez ».
//
// Boucle, aller et retour différents (route-aller.json, route-retour.json ; route.json = les deux).
//   aller  989 m, 13 min : boulevard des Invalides, rue de Varenne, rue du Bac
//   sur place ~2 min : square des Missions-Étrangères, devant le buste de Chateaubriand
//   retour 1 262 m, 17 min : fin de la rue du Bac, rue de Babylone, boulevard des Invalides
// Une ligne commençant par "## " devient un intertitre. Chaque fait est rattaché à une source.
// Repères de mise en espace ({@lieu}, {arrêt}, {reprise}, {attendre}, {vérifier}) : scripts/walks/anchors.mjs.

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";

export const walk = {
  slug: "paris-varenne",
  title: "De la rue de Varenne à la rue de Babylone : les jardins cachés du faubourg Saint-Germain",
  neighborhood: "Paris 7e, faubourg Saint-Germain",
  // Aller 13 min + sur place ~2 min + retour 17 min, plus le départ à l'arrêt et les pauses d'observation.
  durationMinutes: 38,
  distanceMeters: 2251,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons. Vous traversez la rue de Varenne deux fois : pour entrer dans la rue du Bac à l’aller, et pour rejoindre le métro à la fin. Les trottoirs de la rue du Bac et de la rue de Babylone sont étroits. Le trajet ne comporte pas d’escalier, en dehors de ceux de la station de métro.",
  thingsToSpot: [
    "La façade du musée Rodin, au 77 rue de Varenne",
    "Les plaques d’Edith Wharton, au 53, et de Louis Aragon et Elsa Triolet, au 56 rue de Varenne",
    "Les bas-reliefs au-dessus de la porte du 98 rue du Bac",
    "Les plaques de Romain Gary, au 108, et du peintre Whistler, au 110 rue du Bac",
    "Le buste de Chateaubriand, dans le square des Missions-Étrangères",
    "Le long mur du jardin des Missions étrangères, rue de Babylone",
    "La plaque d’Yves Saint Laurent, au 55 rue de Babylone",
    "La Pagode, au 57 bis rue de Babylone",
    "Le Dôme des Invalides, depuis le boulevard",
  ],
  intro: `## Station Varenne

{@depart}{arrêt} Vous êtes à la sortie du métro Varenne, sur le boulevard des Invalides, à Paris, dans le septième arrondissement. Avant de partir, un mot sur cette balade. Elle dure une demi-heure, et elle fait une boucle. Son sujet : les jardins cachés de ce quartier. Derrière les grandes portes et les hauts murs que vous allez longer, il y a quelques-uns des plus grands jardins privés de Paris. Vous ne les verrez presque pas. Mais vous saurez ce qu’il y a derrière.

Un mot sur cette station. Elle ouvre en 1923, sur une autre ligne que celle d’aujourd’hui. Elle passe ensuite sur la ligne 14 de l’époque, puis, en 1976, sur la ligne 13. Sur son quai, en direction de Châtillon-Montrouge, deux statues attendent les voyageurs : des copies de deux sculptures d’Auguste Rodin, « Le Penseur » et le « Monument à Balzac ». C’est que la station dessert le musée Rodin, à quelques pas d’ici.

{@boulevard}{reprise} Mettez-vous en route. Suivez le boulevard jusqu’au premier carrefour, celui de la rue de Varenne.

Ce nom, Varenne, vient d’un vieux mot : garenne. Avant la Révolution, une garenne, c’est un terrain où un seigneur se réserve le droit de chasse. Ici, le seigneur, c’est une abbaye : celle de Saint-Germain-des-Prés. La rue a été percée, disent les archives de la Ville de Paris, sur « la grande garenne du fief de Saint-Germain-des-Prés ». Le fief, c’est le domaine de l’abbaye. Et le quartier, aujourd’hui encore, s’appelle le faubourg Saint-Germain.

## Rue de Varenne

{@varenne-coin} Au carrefour, tournez à gauche dans la rue de Varenne. Elle s’ouvre au début du dix-septième siècle. Elle s’est appelée rue du Plessis, puis rue de la Garenne, puis rue de la Varenne. Elle va vous mener, pendant près de dix minutes, devant les portes de grandes maisons du dix-huitième siècle. On les appelle des hôtels : non pas des hôtels où l’on dort une nuit, mais de grandes maisons de ville, bâties entre une cour, côté rue, et un jardin, à l’arrière. C’est le jardin qu’on ne voit pas.

{@rodin} Sur votre droite, au numéro 77, voici le premier : l’hôtel Biron, aujourd’hui le musée Rodin. Il est construit à partir de 1727 pour un financier, Abraham Peyrenc de Moras, par l’architecte Jean Aubert. Peyrenc de Moras ne profite pas longtemps de sa maison : il meurt cinq ans plus tard, avant la fin des décors. Sa veuve loue l’hôtel à une duchesse, la duchesse du Maine. Puis la maison est vendue au futur maréchal de Biron, qui lui laisse son nom. Biron double la surface du jardin, et y fait creuser un bassin rond.

{@bourgeois} Derrière le bâtiment s’étend le jardin, près de trois hectares de sculptures. D’après le musée, on aperçoit de la rue l’un de ses chefs-d’œuvre : « Les Bourgeois de Calais ».

Au siècle suivant, l’hôtel change de vie. Des religieuses l’achètent, celles de la Société du Sacré-Cœur, fondée par Madeleine-Sophie Barat. Elles y ouvrent un pensionnat de jeunes filles. Le bassin de Biron est comblé. Elles construisent une chapelle, achevée en 1876. Les religieuses restent là plus de quatre-vingts ans, jusqu’à leur expulsion, en juillet 1904.

Alors la grande maison vide se loue par morceaux, en attendant un acheteur. Et les locataires ont des noms connus : le poète Jean Cocteau, le peintre Henri Matisse, la danseuse Isadora Duncan. Et une sculptrice, Clara Westhoff, épouse du poète Rainer Maria Rilke. C’est elle qui parle du lieu à Rodin. Le jour où il s’installe, Rilke écrit à Rodin : « Vous devriez, cher grand ami, voir ce beau bâtiment et la salle que j’habite depuis ce matin. »

Rodin vient. En octobre 1908, il loue quatre pièces au rez-de-chaussée. Trois ans plus tard, il occupe toute la maison. Il propose à l’État de lui donner ses œuvres. Huit ans après son arrivée, une loi accepte ses donations, et décide que l’hôtel Biron deviendra le musée Rodin. Rodin meurt l’année suivante, sans voir l’ouverture. Le musée ouvre ses portes en août 1919. Sept ans plus tard, l’hôtel et ses jardins sont classés monument historique.

{@broglie} Sur votre droite, au numéro 73, l’hôtel de Broglie, construit en 1752. On dit que Stendhal s’en est inspiré pour l’hôtel de La Mole, dans son roman « Le Rouge et le Noir ».

{@barbet} Sur votre droite, la rue Barbet-de-Jouy. Elle porte le nom de l’homme qui a donné le terrain à la Ville pour l’ouvrir, il y a près de deux cents ans. À l’angle, au numéro 69, l’hôtel de Clermont, bâti à partir de 1708. Le ministère de la Culture le décrit comme « un des plus anciens hôtels du faubourg Saint-Germain ». Il est construit pour une marquise, la marquise de Saissac, par l’architecte Alexandre Le Blond. Plus d’un siècle plus tard, l’architecte Visconti lui ajoute un étage. L’État achète l’hôtel en 1948.

{@agriculture} Sur votre gauche, au numéro 78, le ministère de l’Agriculture. Il occupe un ancien hôtel, l’hôtel de Villeroy, construit vers 1720 par l’architecte François Debias-Aubry, et transformé en 1881. Une de ses grandes salles, la salle Sully, est protégée comme monument historique.

{@castries} Toujours sur votre gauche, au numéro 72, l’hôtel de Castries. Il date de 1708, et il est classé monument historique depuis 1957.

{@vaneau} Sur votre droite, voici la rue Vaneau. Pour l’ouvrir, en 1826, on a coupé en deux un hôtel, l’hôtel de Rohan-Chabot, au numéro 61. Le nom de la rue est celui d’un jeune homme, Vaneau, élève de l’École polytechnique. Il est tué le 29 juillet 1830, pendant une révolution, en menant l’attaque d’une caserne toute proche : la caserne de Babylone.

{@duprat} Sur votre gauche, au numéro 60, l’hôtel Duprat, bâti en 1727 par Dominique Pineau.

{@matignon} Sur votre droite, au numéro 57, une grande porte : c’est l’hôtel de Matignon, la résidence du Premier ministre. Le prince de Tingry achète le terrain en 1719. Il fait construire l’hôtel à partir de 1722, par l’architecte Jean Courtonne. Avant la fin du chantier, le prince le vend à Jacques de Matignon, qui lui donne son nom. Le jardin est confié à Claude Desgots, petit-neveu de Le Nôtre, le jardinier de Versailles. Ce jardin fait près de deux hectares. C’est le plus grand jardin privé de Paris. Au fond, il y a un pavillon de musique.

Le premier chef du gouvernement à s’installer ici, c’est Pierre-Étienne Flandin, en 1935.

En face, sur votre gauche, au numéro 58, l’hôtel de Montalivet. Il est bâti en 1736 pour une marquise, la marquise de Feuquière. Puis il passe de famille en famille : les La Rochefoucauld, la famille Calmann-Lévy, puis les Montalivet, jusqu’en 1947. Cette année-là, l’État l’achète. Il abrite aujourd’hui le Secrétariat général du Gouvernement.

À côté, au numéro 56, l’hôtel Gouffier de Thoix travaille, lui aussi, pour le Premier ministre. Il est classé monument historique en 1946.

{@aragon} Sur votre gauche, au numéro 56, cherchez une plaque. Le poète Louis Aragon et la romancière Elsa Triolet ont vécu là. Ils se rencontrent en 1928, au bar de La Coupole, à Montparnasse. Pendant la Seconde Guerre mondiale, ils entrent dans la Résistance. À la fin de la guerre, Elsa Triolet devient la première femme à recevoir le prix Goncourt, le grand prix littéraire français. Aragon, lui, écrit pour elle « Les Yeux d’Elsa ». Il meurt dans cette maison, le 24 décembre 1982. ${PAUSE}

{@janet} Juste après, sur votre gauche, au numéro 54, une plaque pour Pierre Janet. Il a vécu dans cette maison. Pierre Janet est d’abord philosophe, puis psychologue, puis médecin. C’est lui qui invente le mot « subconscient ». Il étudie comment un choc, un traumatisme, peut effacer des souvenirs. Pendant plus de trente ans, il enseigne la psychologie au Collège de France.

{@wharton} Sur votre droite, au numéro 53, une autre plaque : celle d’Edith Wharton, romancière américaine. D’après la plaque, elle a vécu ici dix ans, à partir de 1910. Pendant la Première Guerre mondiale, elle reste à Paris. Elle ouvre des ateliers pour les couturières sans travail, des foyers pour les réfugiés, des écoles pour les enfants belges. La France lui donne la Légion d’honneur. Et en 1921, elle est la première femme à recevoir le prix Pulitzer du roman, le grand prix littéraire américain, pour « Le Temps de l’innocence ».

{@italie} Sur votre droite, au numéro 47, l’hôtel de Boisgelin, bâti en 1787 par l’architecte Henri Parent. C’est aujourd’hui l’ambassade d’Italie. En face, au numéro 50, l’hôtel de Galliffet abrite l’Institut culturel italien.

{@narbonne} Sur votre droite, au numéro 45, regardez la grande porte de l’hôtel de Narbonne, construit au dix-huitième siècle par l’architecte Antoine. Elle est protégée comme monument historique, avec ses vantaux, ses battants de bois.

{@varenne-fin} Vous arrivez au bout de votre part de la rue de Varenne. Elle continue tout droit, devant vous. En 1850, on lui a ajouté une voisine, la rue de la Planche, et elle a atteint sa longueur d’aujourd’hui : neuf cent trente mètres.

## Rue du Bac

{@bac} Au bout de la rue, tournez à droite dans la rue du Bac. Traversez la rue de Varenne au passage piéton. Pourquoi « du Bac » ? Parce qu’en 1550, avant le pont Royal, on traversait la Seine sur un bac, un grand bateau plat. Cette rue, c’était le chemin qui y menait. On l’appelait le grand chemin du Bac, puis la ruelle du Bac, puis la grande rue du Bac. Aujourd’hui, elle descend de la Seine jusqu’à la rue de Sèvres, sur plus d’un kilomètre.

{@bas-reliefs} Juste à l’angle, au numéro 98, levez les yeux au-dessus de la porte. Vous voyez des bas-reliefs, des sculptures en faible relief : deux anges de chaque côté, et un visage au centre. Ils sont protégés depuis 1928. ${PAUSE}

{@hotels-bac} Vous passez maintenant devant d’autres hôtels du dix-huitième siècle. Sur votre gauche, au numéro 99, un hôtel de 1720, du même architecte que le ministère de l’Agriculture, rue de Varenne : François Debias-Aubry. Puis, au numéro 101, l’hôtel de La Feuillade. Sur votre droite, au numéro 102, l’hôtel de Sainte-Aldegonde.

{@gary} Sur votre droite, au numéro 108, une plaque pour l’écrivain Romain Gary. Il est né sous le nom de Roman Kacew, à Vilnius, en Lituanie. En 1940, il rejoint la France libre du général de Gaulle, comme aviateur. Il est blessé quatre ans plus tard, en menant une formation de six avions. Il devient compagnon de la Libération.

Après la guerre, il est diplomate, jusqu’à devenir consul général de France à Los Angeles. Et il écrit. Il reçoit le prix Goncourt en 1956. Puis une seconde fois, dix-neuf ans plus tard, sous un faux nom, Émile Ajar, pour « La Vie devant soi ». C’est le seul écrivain qui l’ait reçu deux fois. Et on ne l’apprend qu’après sa mort, ici, en 1980.

{@whistler} Juste après, au numéro 110, une plaque encore : le peintre américain Whistler a vécu ici avec sa femme, Beatrix, pendant neuf ans, à partir de 1892. Son tableau le plus célèbre, c’est le portrait de sa mère, assise de profil, en noir. Il la peint à Londres, en 1871. Au début, elle devait poser debout. C’était trop fatigant pour elle : il l’a fait asseoir. L’État français l’achète vingt ans plus tard. Il est aujourd’hui au musée d’Orsay.

{@commaille} Sur votre gauche, une petite rue s’ouvre : la rue de Commaille. Elle a été tracée sur l’emplacement de l’hôtel d’une baronne, la baronne de Commaille. Son nom est récent : il date de 1959.

{@hotels-missions} Sur votre droite, un peu plus loin, les numéros 118 et 120. Ce sont deux hôtels construits à partir de 1714 par l’architecte Claude-Nicolas Lepas-Dubuisson, pour les Missions étrangères, comme maisons de rapport : des maisons qu’on loue. Au portail du 118, d’après le ministère de la Culture, une sculpture de Louis Dupain représente une allégorie, une idée en forme de personnage. Le 118 est classé monument historique, en partie, depuis 1997.

{@arrivee}{arrêt} Juste après, sur votre gauche, entrez dans le square des Missions-Étrangères, et arrêtez-vous devant le buste, près de l’entrée.`,
  tour: `## Square des Missions-Étrangères

{@square}{arrêt} Ce visage de pierre, c’est l’écrivain François-René de Chateaubriand. Le buste est sculpté en 1948 par Gambier. Regardez de l’autre côté de la rue, le numéro 120. Chateaubriand y a vécu dix ans, jusqu’à sa mort, le 4 juillet 1848. Victor Hugo vient le voir sur son lit de mort. Il raconte qu’au pied du lit, une caisse contient le manuscrit complet des Mémoires, en quarante-huit cahiers.

Chaque jour, il partait d’ici avec quelques pages de son grand livre, les « Mémoires d’outre-tombe ». Il les portait à l’Abbaye-aux-Bois, chez son amie Madame Récamier, et les faisait relire à un cercle d’amis.

Dans ces Mémoires, il parle de ce qu’il voit de chez lui. Un jour de novembre 1841, il écrit : « ma fenêtre, qui donne à l’ouest sur les jardins des Missions étrangères, est ouverte ». Ces jardins, vous les longerez tout à l’heure, derrière un mur.

Chateaubriand n’est pas enterré à Paris. Il a demandé une tombe face à la mer, sur un îlot devant Saint-Malo, sa ville natale : le Grand Bé. Il y est inhumé le 19 juillet 1848. On n’y accède qu’à marée basse. Et ses Mémoires paraissent, en feuilleton, dans un journal, quelques mois après sa mort.

Le square où vous êtes est plus récent. Il est créé en 1939. Près de l’entrée, deux cerisiers du Japon. Et au pied d’un haut mur peint par Patrice Chanton, le premier jardin partagé de l’arrondissement, cultivé par des habitants, depuis 1995. ${PAUSE}

Quand vous êtes prêt, lancez l’enregistrement du retour.`,
  anecdotes: `## Rue du Bac

{@square-depart}{reprise} Ressortez du square, et continuez la rue du Bac dans le même sens, jusqu’au carrefour de la rue de Babylone.

{@missions} Sur votre droite, au numéro 128, voici les Missions étrangères de Paris. C’est une société de prêtres, reconnue en 1663 par le roi Louis XIV. Sa mission : former des prêtres, et les envoyer en Asie. Leur chapelle, la chapelle de l’Épiphanie, est construite en 1683 par l’architecte Pierre Lambert, avec le maçon Lepas-Dubuisson, le père de celui qui a bâti les numéros 118 et 120. Sa façade n’est terminée que six ans plus tard.

C’est dans cette chapelle qu’ont lieu les obsèques de Chateaubriand, le 8 juillet 1848. Victor Hugo y assiste.

## Rue de Babylone

{@babylone} Au carrefour, tournez à droite dans la rue de Babylone. Babylone, en plein Paris ? Ce nom vient d’un évêque, Bernard de Sainte-Thérèse, nommé évêque de Babylone en 1638. Il possédait plusieurs maisons dans cette rue. Il avait fondé ici un séminaire, une école pour former des prêtres. Il n’a pas réussi à le faire vivre, et il l’a cédé aux Missions étrangères.

{@mur-missions} Sur votre gauche, ce long mur de pierre cache le jardin des Missions étrangères. Un jardin privé d’un hectare, l’un des plus grands de Paris. Celui que Chateaubriand voyait de sa fenêtre.

Dans un coin du jardin, il y a un petit oratoire, une petite chapelle, construite vers 1844. Quand des missionnaires partaient pour l’Asie, les jeunes prêtres restés ici s’y réunissaient chaque soir, pendant un mois, pour prier pour eux. On allumait un cierge où étaient écrits les noms de ceux qui venaient de partir. Cette tradition remonterait, dit le diocèse de Paris, à un naufrage, en mer de Chine, en 1860 : huit missionnaires y trouvent la mort. Dans l’oratoire, autour d’une statue de la Vierge, on lit les noms de missionnaires devenus saints.

Il y a aussi, dans ce jardin, une cloche chinoise. Elle est offerte en 1858 par un officier de marine, au nom des soldats français envoyés à Canton, en Chine, et placée ici quinze ans plus tard. Une inscription en chinois dit qu’elle a été dédiée en 1721 à Guanyin, une divinité bouddhiste de la miséricorde.

Et il y a une grande pierre gravée, une stèle, venue de Corée. Elle est posée sur une tortue, qui représente la terre et la longue vie. Elle est coiffée d’un chapeau orné de deux dragons, qui représente le ciel. Et elle porte les noms de martyrs coréens. Elle a été offerte par la cathédrale de Séoul. Ce jardin n’ouvre au public que quelques jours par an, par exemple pour la Fête des jardins, en septembre.

{@cassini} Sur votre droite, au numéro 32, l’hôtel Cassini. Il est d’abord bâti en 1768 pour le marquis de Cassini, puis reconstruit un siècle plus tard pour la comtesse de Talleyrand-Périgord. Il appartient aujourd’hui à l’État, et travaille, lui aussi, pour les services du Premier ministre. En 1930, on y donne un bal resté célèbre, le Bal blanc, avec le photographe Man Ray.

{@laboure} Sur votre gauche, au numéro 29, une entrée dans le mur : c’est le jardin Catherine-Labouré. Lui, vous pouvez y entrer. C’était le potager d’un couvent, celui des Filles de la Charité. Ces religieuses sont fondées en 1633 par Vincent de Paul et Louise de Marillac. Les fenêtres de leur couvent donnent encore sur le jardin. Le jardin a gardé son ancien dessin en forme de croix, ses pommiers taillés le long de fils, et une longue treille de vigne.

Il y a aussi quatre pelouses, bordées de tilleuls et de peupliers, des haies de noisetiers et de groseilliers. Des écoliers du quartier y apprennent à jardiner, dans un petit potager clos. Le potager reste fermé au public jusqu’en 1977. Il ouvre alors, grâce aux religieuses. S’il est ouvert, jetez un œil par l’entrée. ${PAUSE}

{@matignon-jardin} De l’autre côté de la rue, sur votre droite, derrière les murs, voici le fond du jardin de Matignon, le jardin du Premier ministre. Dans ce jardin, il y a une tradition. Chaque Premier ministre y plante un arbre. Elle commence en 1978, avec Raymond Barre : il plante un érable à sucre, offert par une école canadienne. Un seul a fait autrement : Jacques Chirac, qui a planté des rosiers. Bernard Cazeneuve a planté un magnolia. Édouard Philippe, un pommier de Normandie. Élisabeth Borne, elle, a choisi un chêne vert, en 2022.

{@caserne} Sur votre gauche, au numéro 49, la caserne de Babylone. Elle est construite à la fin du dix-huitième siècle pour les Gardes françaises, un régiment de l’armée du roi. Souvenez-vous de la rue Vaneau, à l’aller : c’est ici que l’élève de Polytechnique Vaneau est tué, le 29 juillet 1830. Ce jour-là, Paris est en pleine révolution contre le roi Charles X, et les insurgés attaquent la caserne. Un peintre, Jean Abel Lordon, en a fait un tableau, « Attaque de la caserne de la rue de Babylone ». Il est conservé au château de Versailles. La caserne a été reconstruite en 1934. Elle abrite aujourd’hui la Garde républicaine.

{@ysl} Sur votre gauche, au numéro 55, une plaque. Ne la cherchez pas près de la porte : elle est à droite, entre deux fenêtres. Le couturier Yves Saint Laurent s’installe ici en 1970 avec Pierre Bergé, dans un appartement de plus de six cents mètres carrés. Ils y réunissent une collection d’art extraordinaire : des tableaux de Goya et de Warhol, de Géricault et de Matisse, des marbres romains.

Après la mort d’Yves Saint Laurent, en 2008, la collection est vendue aux enchères. Plus de trente mille personnes viennent la voir au Grand Palais, en trois jours. Elle est vendue trois cent soixante-quinze millions d’euros : un record pour une collection privée. ${PAUSE}

{@legation} Juste après, au numéro 57, une autre plaque rappelle quatre élus de la région qui, le 10 juillet 1940, ont voté contre les pleins pouvoirs au maréchal Pétain. Au début du vingtième siècle, ce bâtiment abritait la représentation de la Chine en France.

{@pagode} Juste après, sur votre gauche, au numéro 57 bis, voici La Pagode. Elle est construite en 1896 par l’architecte Alexandre Marcel, avec des céramiques de la maison Muller. Elle devient un cinéma. Sa grande salle est classée monument historique en 1990, et son jardin près de trente ans plus tard. Il y a quelques années, le ministère de la Culture y a signalé des dégradations et des vols.

{@monsieur} La rue qui part sur votre gauche, à l’angle de la Pagode, c’est la rue Monsieur. Monsieur, c’était le titre du frère du roi. La rue est ouverte à la demande du frère de Louis XVI, le futur Louis XVIII. Pendant la Révolution, on l’a rebaptisée rue Bigot, puis, plus tard, rue de Fréjus.

## Boulevard des Invalides

{@invalides-coin} Au bout de la rue de Babylone, tournez à droite sur le boulevard des Invalides. Il est ouvert en 1760, et il porte ce nom parce qu’il longe l’hôtel des Invalides. Il fait trente-neuf mètres de large. Il fait partie d’une ceinture de boulevards tracée au sud de Paris au dix-huitième siècle, qu’on appelait les boulevards du Midi.

{@b35} Au coin, sur votre droite, le numéro 35. Il a été le siège du conseil régional d’Île-de-France jusqu’en 2018.

{@lycee} Sur votre droite, au numéro 33, le lycée Victor-Duruy. Vous vous souvenez de l’hôtel Biron, le musée Rodin ? En 1911, quand l’État achète le domaine, il en garde une partie pour un lycée : c’est celui-ci. Avant le lycée, il y avait ici un couvent, celui des religieuses du Sacré-Cœur, les mêmes qui tenaient le pensionnat de l’hôtel Biron. Elles y construisent deux chapelles, au milieu du dix-neuvième siècle. Le lycée ouvre l’année suivante, pour les jeunes filles. Les garçons n’y entrent que bien plus tard, en 1970. Pendant la Première Guerre mondiale, il aurait abrité le quartier général du général Gallieni.

Sur le mur du lycée, il y a deux plaques, une grande et une petite. Je n’ai pas pu vérifier ce qui y est écrit. Si vous en avez envie, approchez-vous et lisez-les : peut-être parlent-elles de Gallieni. ${PAUSE}

{@dome} Regardez maintenant sur votre gauche. Le dôme doré, c’est le Dôme des Invalides. Et tout ce que vous longez, c’est l’hôtel des Invalides.

Tout commence en 1670. Le roi Louis XIV décide de créer un hôtel pour loger et soigner les soldats blessés : les invalides. Il confie le projet à son ministre de la Guerre, Louvois. On achète un terrain hors de Paris, la plaine de Grenelle, et l’architecte Libéral Bruant dirige les travaux. Les premiers pensionnaires arrivent quatre ans plus tard. L’hôtel est prévu pour mille cinq cents invalides. Il en accueille bientôt plus de quatre mille. L’hôtel est organisé autour de quinze cours. Douze prêtres et trente religieuses y vivent avec les soldats.

Pour le musée de l’Armée, c’est la première caserne construite en France. Les invalides portent un uniforme. Ils sont rangés en compagnies, font de l’exercice, et suivent une discipline stricte. Ils mangent trois fois par jour, avec du vin, dans quatre grands réfectoires. La punition la plus courante ? Le pain sec et l’eau, à une table placée au milieu du réfectoire, sous les yeux de tous. Et qui rentre en retard le soir risque d’être renvoyé.

Les invalides travaillent aussi dans des ateliers de cordonnerie, de tapisserie, d’enluminure. Un hôpital de trois cents lits les soigne, tenu par ces trente religieuses, des Filles de la Charité. Trois des quatre réfectoires sont aujourd’hui des salles du musée de l’Armée. Chaque malade y a son propre lit. L’écrivain Montesquieu appelle cet hôtel « le lieu le plus remarquable de la terre ».

Le 14 juillet 1789, c’est ici que des milliers de Parisiens viennent prendre des armes, avant de marcher sur la Bastille. Les invalides ne tirent pas.

Le Dôme est l’œuvre d’un autre architecte, Jules Hardouin-Mansart. Il mesure cent sept mètres. Pendant deux siècles, c’est le plus haut édifice de Paris, jusqu’à la tour Eiffel. Le gros œuvre est fini en 1692, mais les peintures, les sculptures et les dorures ne sont terminées que quatorze ans plus tard. Sous la Révolution, on rebaptise le Dôme : il devient le temple de Mars, le dieu de la guerre. En 1989, pour le redorer, il a fallu cinq cent cinquante mille feuilles d’or, soit douze kilos et demi d’or.

Napoléon, de son vivant, vient souvent ici. En 1800, il y fait transférer les restes du maréchal de Turenne, puis le cœur de Vauban. Les Invalides deviennent le panthéon de l’armée. Et le 15 juillet 1804, il y remet les premières croix de la Légion d’honneur, dans l’église des soldats, l’église Saint-Louis des Invalides. Dans cette même église ont lieu les obsèques de Romain Gary, dont vous avez vu la plaque rue du Bac. Ses cendres sont dispersées en mer, au large de Menton.

Il y revient après sa mort. Napoléon meurt en exil, sur l’île de Sainte-Hélène, dans l’Atlantique Sud. En 1840, le roi Louis-Philippe obtient l’accord des Britanniques, et envoie son fils, le prince de Joinville, chercher le corps. Quand on ouvre le cercueil, le corps est parfaitement conservé. Seul le bout du nez s’est affaissé. Le vieux cercueil d’acajou, lui, est découpé en morceaux, que les témoins se partagent en souvenir. Un navire, la Belle-Poule, le ramène à Cherbourg. Le cercueil remonte la Seine. Et le 15 décembre 1840, un immense cortège l’accompagne jusqu’ici.

{@intendant} Sur votre gauche, derrière les grilles, se trouve le jardin de l’Intendant. D’après la Ville de Paris, il est réalisé en 1980, d’après des plans dessinés par l’architecte Robert de Cotte. C’est un jardin à la française : des ifs taillés en cône, des buis, un bassin. On y trouve une statue de Jules Hardouin-Mansart. Et une fontaine, « Parole portée », à la mémoire des victimes du terrorisme, inaugurée en 1998.

Il lui faut encore attendre vingt ans dans une chapelle du Dôme. Le temps de construire un tombeau. Un concours reçoit quatre-vingts projets. L’architecte Visconti l’emporte. Le chantier dure dix-huit ans. Sous le Dôme, on creuse une fosse de six mètres de profondeur, entourée d’une galerie. Sur les murs, des sculptures racontent l’œuvre de l’Empereur. Des statues de femmes ailées représentent ses victoires. Le sarcophage est taillé dans une pierre rouge venue de Finlande, le quartzite.

Le 2 avril 1861, Napoléon y est installé, en présence de l’empereur Napoléon III. Son corps repose dans cinq cercueils emboîtés les uns dans les autres : un de fer blanc, un d’acajou, deux de plomb, un d’ébène. Et le tout dans le sarcophage de pierre. Près de lui, une petite salle abrite aussi la dépouille du duc de Reichstadt.

Aujourd’hui, l’hôtel n’est pas seulement un musée. L’Institution nationale des Invalides y soigne toujours des blessés de guerre, et depuis peu, des victimes d’attentats. Le nom d’Institution nationale des Invalides date de la Première Guerre mondiale, du temps de Clemenceau. Un centre pour aider les blessés à se reconstruire y ouvre en 2001. En tout, près de quatre cents personnes y travaillent, et plus de deux mille patients y sont suivis. Et de grands invalides y vivent encore : des soldats dont l’invalidité, à cause de leurs blessures, atteint au moins quatre-vingt-cinq pour cent.

{@varenne-traversee} Traversez la rue de Varenne au passage piéton.

{@fin} Vous êtes revenu au métro Varenne. Vous avez fait le tour des jardins cachés du faubourg Saint-Germain. Le jardin où Rodin a fini sa vie. Celui où chaque Premier ministre plante un arbre. Celui où l’on priait pour les missionnaires partis en Asie. Un potager de religieuses ouvert à tous. Et, sous le Dôme, l’empereur revenu de Sainte-Hélène. Merci d’avoir marché avec moi.`,
};

// Coordonnées prises sur le tracé contrôlé (route-aller.json, route-retour.json) : adresses de la
// Base Adresse Nationale projetées sur le tracé, distances du contrôle (controle-trace.md).
// Contrôle : node scripts/walks/mise-en-espace.mjs paris-varenne
export const anchors = {
  "depart": { label: "Station Varenne, sortie 1, boulevard des Invalides", lat: 48.856839, lng: 2.315292 },
  "boulevard": { label: "Boulevard des Invalides, vers la rue de Varenne", lat: 48.856794, lng: 2.315286 },
  "varenne-coin": { label: "Coin du boulevard des Invalides et de la rue de Varenne", lat: 48.856152, lng: 2.315248 },
  "rodin": { label: "Rue de Varenne, devant le musée Rodin (77)", lat: 48.856056, lng: 2.315631 },
  "bourgeois": { label: "Rue de Varenne, face au n° 88", lat: 48.855851, lng: 2.316464 },
  "broglie": { label: "Hôtel de Broglie (73)", lat: 48.855633, lng: 2.317356 },
  "barbet": { label: "Croisement de la rue Barbet-de-Jouy (69)", lat: 48.855523, lng: 2.317804 },
  "agriculture": { label: "Ministère de l’Agriculture (78)", lat: 48.855413, lng: 2.318266 },
  "castries": { label: "Hôtel de Castries (72)", lat: 48.85516, lng: 2.319261 },
  "vaneau": { label: "Croisement de la rue Vaneau (61)", lat: 48.855036, lng: 2.31976 },
  "duprat": { label: "Hôtel Duprat (60)", lat: 48.854807, lng: 2.320689 },
  "matignon": { label: "Hôtel de Matignon (57)", lat: 48.854785, lng: 2.320778 },
  "aragon": { label: "56 rue de Varenne, plaque Aragon-Triolet", lat: 48.854665, lng: 2.321264 },
  "janet": { label: "54 rue de Varenne, plaque Pierre Janet", lat: 48.854586, lng: 2.321584 },
  "wharton": { label: "53 rue de Varenne, plaque Edith Wharton", lat: 48.854564, lng: 2.321674 },
  "italie": { label: "Ambassade d’Italie (47)", lat: 48.85443, lng: 2.322225 },
  "narbonne": { label: "Hôtel de Narbonne (45)", lat: 48.854334, lng: 2.322594 },
  "varenne-fin": { label: "Rue de Varenne, avant la rue du Bac", lat: 48.854205, lng: 2.323148 },
  "bac": { label: "Coin de la rue de Varenne et de la rue du Bac", lat: 48.854033, lng: 2.323745 },
  "bas-reliefs": { label: "98 rue du Bac, bas-reliefs", lat: 48.853945, lng: 2.323786 },
  "hotels-bac": { label: "Rue du Bac, du 99 au 102", lat: 48.8538, lng: 2.323903 },
  "gary": { label: "108 rue du Bac, plaque Romain Gary", lat: 48.853171, lng: 2.323784 },
  "whistler": { label: "110 rue du Bac, plaque Whistler", lat: 48.853019, lng: 2.323761 },
  "commaille": { label: "Débouché de la rue de Commaille", lat: 48.852801, lng: 2.323792 },
  "hotels-missions": { label: "Rue du Bac, face aux 118 et 120", lat: 48.852675, lng: 2.323601 },
  "arrivee": { label: "Square des Missions-Étrangères, devant le buste de Chateaubriand", lat: 48.852272, lng: 2.323542 },
  "square": { label: "Square des Missions-Étrangères, buste de Chateaubriand", lat: 48.852147, lng: 2.323523 },
  "square-depart": { label: "Square des Missions-Étrangères", lat: 48.852144, lng: 2.323523 },
  "missions": { label: "Missions étrangères (128 rue du Bac)", lat: 48.851876, lng: 2.323481 },
  "babylone": { label: "Coin de la rue du Bac et de la rue de Babylone", lat: 48.851745, lng: 2.323446 },
  "mur-missions": { label: "Rue de Babylone, mur du jardin des Missions étrangères", lat: 48.851727, lng: 2.322978 },
  "cassini": { label: "Hôtel Cassini (32)", lat: 48.851719, lng: 2.320928 },
  "laboure": { label: "Jardin Catherine-Labouré (29)", lat: 48.851718, lng: 2.320504 },
  "matignon-jardin": { label: "Rue de Babylone, fond du jardin de Matignon (36)", lat: 48.851647, lng: 2.319661 },
  "caserne": { label: "Caserne de Babylone (49)", lat: 48.851684, lng: 2.31799 },
  "ysl": { label: "55 rue de Babylone, plaque Yves Saint Laurent", lat: 48.851725, lng: 2.317109 },
  "legation": { label: "57 rue de Babylone", lat: 48.851731, lng: 2.316945 },
  "pagode": { label: "La Pagode (57 bis)", lat: 48.851737, lng: 2.316768 },
  "monsieur": { label: "Croisement de la rue Monsieur", lat: 48.851757, lng: 2.316222 },
  "invalides-coin": { label: "Coin de la rue de Babylone et du boulevard des Invalides", lat: 48.851907, lng: 2.314767 },
  "b35": { label: "35 boulevard des Invalides", lat: 48.85197, lng: 2.314774 },
  "lycee": { label: "Lycée Victor-Duruy (33 boulevard des Invalides)", lat: 48.852302, lng: 2.314816 },
  "dome": { label: "Boulevard des Invalides, vue sur le Dôme", lat: 48.852669, lng: 2.314861 },
  "intendant": { label: "Boulevard des Invalides, à hauteur du jardin de l’Intendant", lat: 48.854651, lng: 2.315097 },
  "varenne-traversee": { label: "Traversée de la rue de Varenne", lat: 48.856075, lng: 2.31527 },
  "fin": { label: "Station Varenne, sortie 1", lat: 48.856839, lng: 2.315292 },
};

// Lieux numérotés sur la carte, dans l'ordre de passage.
export const places = [
  {name: "Départ et retour : métro Varenne",lat: 48.856839,lng: 2.315292,position: 1},
  {name: "Musée Rodin, hôtel Biron",lat: 48.856056,lng: 2.315631,position: 2},
  {name: "Hôtel de Matignon",lat: 48.854785,lng: 2.320778,position: 3},
  {name: "Bas-reliefs du 98 rue du Bac",lat: 48.853945,lng: 2.323786,position: 4},
  {name: "Square des Missions-Étrangères, buste de Chateaubriand",lat: 48.852147,lng: 2.323523,position: 5},
  {name: "Missions étrangères de Paris",lat: 48.851876,lng: 2.323481,position: 6},
  {name: "Jardin Catherine-Labouré",lat: 48.851718,lng: 2.320504,position: 7},
  {name: "Caserne de Babylone",lat: 48.851684,lng: 2.31799,position: 8},
  {name: "La Pagode",lat: 48.851737,lng: 2.316768,position: 9},
  {name: "Lycée Victor-Duruy",lat: 48.852302,lng: 2.314816,position: 10},
  {name: "Hôtel des Invalides et le Dôme",lat: 48.852669,lng: 2.314861,position: 11},
];

const VOIES = (rue, fiche) => ({
  reference: `Ville de Paris, nomenclature officielle des voies (jeu de données « Dénominations des emprises des voies actuelles »), fiche « ${rue} »${fiche ? ` (n° ${fiche})` : ""}`,
  url: "https://opendata.paris.fr/explore/dataset/denominations-emprises-voies-actuelles/",
  license: "Licence ODbL",
});
const MERIMEE = (nom, ref) => ({
  reference: `Ministère de la Culture, base Mérimée, notice « ${nom} » (${ref})`,
  url: `https://pop.culture.gouv.fr/notice/merimee/${ref}`,
});
const RODIN = {
  reference: "Musée Rodin, « L’hôtel Biron »",
  url: "https://musee-rodin.fr/en/resources/rodin-life/houses-and-workshops/hotel-biron",
};
const DPMA = {
  reference: "Musée de l’Armée, dossier pédagogique « L’Hôtel des Invalides et son Dôme » (2025)",
  url: "https://www.musee-armee.fr/fileadmin/user_upload/Ressources_pedagogiques/2025/DossierPedagogique_Hotel_des_invalides_BAT2.pdf",
};
const WIKI = (titre) => ({
  reference: `Wikipédia, « ${titre} » (seule source trouvée)`,
  url: `https://fr.wikipedia.org/wiki/${encodeURIComponent(titre.replace(/ /g, "_"))}`,
  license: "CC BY-SA 4.0",
});

export const accessedOn = "2026-11-19";

export const sources = [
  { claim: "Point de départ (sortie n° 1 de la station Varenne), tracé, longueurs, temps de marche, rues suivies et traversées.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org/", license: "ODbL" },
  { claim: "Adresses le long du trajet et côté de la rue.", reference: "Base Adresse Nationale", url: "https://adresse.data.gouv.fr/", license: "Licence Ouverte 2.0" },
  { claim: "Station Varenne : ouverture en 1923 ; copies du « Penseur » et du « Monument à Balzac » sur le quai direction Châtillon-Montrouge.", ...WIKI("Varenne (métro de Paris)") },
  { claim: "Station Varenne : dossier de rénovation de 1994, « personnalisation consacrée au Musée Rodin (qu’elle dessert) ».", reference: "Archives de la RATP, notice « Station Varenne » (12D223)", url: "https://ratp.histolab.fr/index.php/station-varenne" },
  { claim: "Rue de Varenne : nom tiré de « la grande garenne du fief de Saint-Germain-des-Prés, sur laquelle cette voie a été percée » ; ouverte au début du XVIIe siècle ; anciens noms rue du Plessis, rue de la Garenne, rue de la Varenne.", ...VOIES("rue de Varenne", 13956) },
  { claim: "Garenne : terrain où les seigneurs se réservaient le droit de chasse et de pêche.", reference: "CNRTL, Trésor de la langue française informatisé, « garenne »", url: "https://www.cnrtl.fr/definition/garenne" },
  { claim: "Hôtel Biron : construit à partir de 1727 pour Abraham Peyrenc de Moras par Jean Aubert ; mort de Peyrenc de Moras en 1732 avant la fin des décors ; location à la duchesse du Maine (1736) ; vente au futur maréchal de Biron (1753), qui double le jardin et fait creuser un bassin circulaire ; achat en 1820 par Madeleine-Sophie Barat, Société du Sacré-Cœur, pensionnat ; bassin comblé (1839) ; expulsion des religieuses en juillet 1904 ; locataires Cocteau, Matisse, Isadora Duncan, Clara Westhoff, qui parle du lieu à Rodin ; Rodin loue quatre pièces en octobre 1908, occupe tout le bâtiment en 1911 ; achat par l’État en 1911, partie réservée au futur lycée ; loi de 1916 acceptant les donations ; ouverture du musée le 4 août 1919.", ...RODIN },
  { claim: "Lettre de Rilke à Rodin : « Vous devriez, cher grand ami, voir ce beau bâtiment et la salle que j’habite depuis ce matin. »", reference: "Musée Rodin, « Rainer Maria Rilke »", url: "https://www.musee-rodin.fr/ressources/rodin-et-artistes/rainer-maria-rilke" },
  { claim: "Jardin du musée : « seven-acre garden » (environ 2,8 hectares) ; depuis la rue de Varenne, les passants aperçoivent « Les Bourgeois de Calais ».", reference: "Musée Rodin, « Sculpture garden »", url: "https://www.musee-rodin.fr/en/museum/musee-rodin/sculpture-garden" },
  { claim: "Mort de Rodin en 1917.", ...WIKI("Auguste Rodin") },
  { claim: "Ancien hôtel de Biron, classé avec ses jardins le 12 juin 1926.", ...MERIMEE("Ancien hôtel de Biron, actuellement musée Rodin", "PA00088697") },
  { claim: "Rue Barbet-de-Jouy : nom du propriétaire qui a donné à la Ville le terrain nécessaire à son établissement ; ordonnance royale du 18 mai 1838.", ...VOIES("rue Barbet-de-Jouy", 9169) },
  { claim: "Hôtel de Clermont, 69 rue de Varenne : 1708-1714, « un des plus anciens hôtels du faubourg Saint-Germain ».", ...MERIMEE("Hôtel de Clermont", "PA00088708") },
  { claim: "Hôtel de Villeroy, 78 rue de Varenne : vers 1720, François Debias-Aubry ; ministère de l’Agriculture.", ...MERIMEE("Ancien hôtel de Villeroy, actuellement ministère de l’Agriculture", "PA00088747") },
  { claim: "Hôtel de Castries, 72 rue de Varenne : 1708.", ...MERIMEE("Hôtel de Castries", "PA00088703") },
  { claim: "Hôtel de Rohan-Chabot, 61 rue de Varenne, coupé en deux en 1826 pour ouvrir la rue Vaneau.", ...WIKI("Rue de Varenne") },
  { claim: "Rue Vaneau : ouverte en 1826 ; nom de Vaneau, élève de l’École polytechnique tué le 29 juillet 1830 en conduisant l’attaque de la caserne de Babylone.", ...VOIES("rue Vaneau", 13951) },
  { claim: "Hôtel de Matignon, 57 rue de Varenne : 1722, Courtonne ; hôtel, dépendances, parc et pavillon de musique classés le 3 janvier 1923 ; services du Premier ministre.", ...MERIMEE("Hôtel de Matignon", "PA00088722") },
  { claim: "Matignon : terrain acheté en 1719 par le prince de Tingry ; construction à partir de 1722 par Jean Courtonne ; vente avant achèvement à Jacques Goyon de Matignon ; jardin confié en 1723 à Claude Desgots, petit-neveu de Le Nôtre ; premier chef de gouvernement installé : Pierre-Étienne Flandin, 1935.", reference: "Gouvernement, info.gouv.fr, « La petite histoire de l’hôtel de Matignon » (lu par extraits de recherche)", url: "https://www.info.gouv.fr/actualite/la-petite-histoire-de-lhotel-de-matignon" },
  { claim: "Jardin de Matignon : près de 2 hectares, le plus grand jardin privé de Paris.", reference: "Gouvernement, info.gouv.fr, « Le jardin de Matignon » (lu par extraits de recherche)", url: "https://www.info.gouv.fr/patrimoine/le-jardin-de-matignon" },
  { claim: "Arbre des Premiers ministres : tradition lancée par Raymond Barre en 1978 avec un érable à sucre offert par une école canadienne ; exception de Jacques Chirac, des rosiers.", reference: "Gouvernement, info.gouv.fr, « La petite histoire de l’arbre de Matignon » (lu par extraits de recherche)", url: "https://www.info.gouv.fr/actualite/la-petite-histoire-de-larbre-de-matignon" },
  { claim: "Élisabeth Borne plante un chêne vert en novembre 2022.", reference: "Gouvernement, info.gouv.fr, « Élisabeth Borne a planté son arbre dans le jardin de Matignon » (lu par extraits de recherche)", url: "https://www.info.gouv.fr/actualite/elisabeth-borne-a-plante-son-arbre-dans-le-jardin-de-matignon" },
  { claim: "Hôtel de Montalivet, 58 rue de Varenne : siège du Secrétariat général du Gouvernement.", ...MERIMEE("Hôtel de Montalivet", "PA00088724") },
  { claim: "Plaque de Louis Aragon et Elsa Triolet au 56 rue de Varenne ; plaque d’Edith Wharton au 53 ; Institut culturel italien au 50 (hôtel de Galliffet). Plaques vues sur image par l’autrice le 19/11/2026.", ...WIKI("Rue de Varenne") },
  { claim: "Hôtel de Boisgelin, 47 rue de Varenne : 1787 ; ambassade d’Italie.", ...MERIMEE("Hôtel de La Rochefoucauld-Doudeauville ou de Boisgelin", "PA00088718") },
  { claim: "Hôtel de Narbonne, 45 rue de Varenne : porte monumentale sur rue protégée, y compris les vantaux.", ...MERIMEE("Hôtel de Narbonne", "PA00088726") },
  { claim: "Rue du Bac : nom d’un « bac établi sur la rivière, en 1550, avant la construction du pont Royal » ; d’abord « grand chemin du Bac ».", ...VOIES("rue du Bac", 9145) },
  { claim: "98 rue du Bac : bas-reliefs encadrant l’imposte de la porte d’angle sur la rue de Varenne, inscrits le 29 mars 1928. Deux anges de chaque côté et un visage au centre : vus sur image par l’autrice le 19/11/2026.", ...MERIMEE("Maison, 98 rue du Bac", "PA00088762") },
  { claim: "99 rue du Bac : hôtel de 1720 par François Debias-Aubry ; 101 : hôtel de La Feuillade ; 102 : hôtel de Sainte-Aldegonde.", reference: "Ministère de la Culture, base Mérimée, notices PA00088802, PA00088717, PA00088735", url: "https://pop.culture.gouv.fr/notice/merimee/PA00088802" },
  { claim: "Plaques de Romain Gary (mort le 2 décembre 1980) au 108 rue du Bac et du peintre Whistler (de 1892 à 1901) au 110 ; vues sur image par l’autrice le 19/11/2026.", ...WIKI("Rue du Bac") },
  { claim: "Rue de Commaille : ouverte sur l’emplacement de l’hôtel de la baronne de Commaille.", ...VOIES("rue de Commaille", 9979) },
  { claim: "Square des Missions-Étrangères : buste de Chateaubriand par Gambier (1948) ; Chateaubriand a vécu dix ans au 120 rue du Bac, en face du jardin, jusqu’à sa mort en 1848 ; il portait chaque jour des feuillets des « Mémoires d’outre-tombe » à l’Abbaye-aux-Bois, chez Madame Récamier.", reference: "Ville de Paris, paris.fr, « Square des Missions étrangères »", url: "https://www.paris.fr/lieux/square-des-missions-etrangeres-2463" },
  { claim: "Lecture des feuillets à un cercle d’amis ; square créé en 1939 ; deux cerisiers du Japon à l’entrée ; premier jardin partagé de l’arrondissement (1995) au pied d’un mur peint par Patrice Chanton.", reference: "Mairie du 7e arrondissement, « Square des Missions étrangères » (mise à jour 2017)", url: "https://mairie07.paris.fr/pages/square-des-missions-etrangeres-14082" },
  { claim: "« ma fenêtre, qui donne à l’ouest sur les jardins des Missions étrangères, est ouverte » (16 novembre 1841).", reference: "Chateaubriand, « Mémoires d’outre-tombe », quatrième partie, livre X, sur Wikisource", url: "https://fr.wikisource.org/wiki/M%C3%A9moires_d%E2%80%99outre-tombe/Quatri%C3%A8me_partie/Livre_X" },
  { claim: "Missions étrangères de Paris : société reconnue en 1663 (lettres patentes de Louis XIV), pour l’Asie ; rue de Babylone nommée d’après Mgr Bernard de Sainte-Thérèse, évêque de Babylone, qui avait fondé ici un séminaire sans parvenir à le faire fonctionner et l’a cédé à la Société ; jardin privé d’un hectare, l’un des plus grands jardins privés de Paris ; ouverture pour la Fête des jardins.", reference: "Missions étrangères de Paris, « Fête des jardins 2025 » et « Histoire des MEP »", url: "https://missionsetrangeres.com/evenement/fete-des-jardins-2025/" },
  { claim: "Chapelle de l’Épiphanie, construite en 1683.", reference: "Paris Promeneurs, « Le séminaire des Missions étrangères » (d’après le Guide du patrimoine Paris, Hachette, 2008)", url: "https://paris-promeneurs.com/le-jardin-des-missions-etrangeres/" },
  { claim: "Rue de Babylone : « Bernard de Sainte-Thérèse, évêque de Babylone, y possédait plusieurs maisons ».", ...VOIES("rue de Babylone", 9144) },
  { claim: "Oratoire construit vers 1844 ; prière chaque soir pendant un mois pour les partants, cierge portant leurs noms ; cloche chinoise offerte en 1858, placée dans le jardin en 1873, dédiée en 1721 à Kouan-in (Guanyin), divinité bouddhique de la miséricorde ; stèle coréenne portée par une tortue, portant les noms des martyrs.", reference: "Diocèse de Paris, Commission diocésaine d’art sacré, « Oratoire du jardin des Missions »", url: "https://dioceseparis.fr/oratoire-du-jardin-des-missions.html" },
  { claim: "Hôtel Cassini, 32 rue de Babylone : bâti en 1768 pour le marquis de Cassini, reconstruit à partir de 1863.", ...MERIMEE("Hôtel Cassini ou Pecci-Blunt", "PA00088702") },
  { claim: "Bal blanc de 1930 à l’hôtel Cassini, avec Man Ray.", ...WIKI("Rue de Babylone") },
  { claim: "Jardin Catherine-Labouré, 29 rue de Babylone : partie du potager du couvent des Filles de la Charité (1633) ; dessin en croix, pommiers en cordon, pergola de vigne, potager pédagogique ; ouvert au public grâce aux Filles de la Charité.", reference: "Ville de Paris, paris.fr, « Jardin Catherine Labouré »", url: "https://www.paris.fr/lieux/jardin-catherine-laboure-2465" },
  { claim: "Jardin Catherine-Labouré : ouvert au public en 1977, après plus de trois siècles de jardin privé.", ...WIKI("Jardin Catherine-Labouré") },
  { claim: "Attaque de la caserne de la rue de Babylone, 29 juillet 1830, tableau de Jean Abel Lordon, château de Versailles (MV 6310).", reference: "Ministère de la Culture, base Joconde", url: "https://www.pop.culture.gouv.fr/notice/joconde/000PE011540" },
  { claim: "Caserne de Babylone, 49 rue de Babylone : reconstruite en 1934, occupée par la Garde républicaine. Plaque d’Yves Saint Laurent au 55, vue sur image par l’autrice le 19/11/2026, à droite entre deux fenêtres.", ...WIKI("Rue de Babylone") },
  { claim: "Révolution de juillet 1830 contre Charles X.", ...WIKI("Trois Glorieuses") },
  { claim: "La Pagode, 57 bis rue de Babylone : 1896, Alexandre Marcel, céramiques des établissements Muller ; grande salle classée le 21 août 1990, jardin classé le 9 avril 2018.", ...MERIMEE("Cinéma La Pagode", "PA00088680") },
  { claim: "Rue Monsieur : ouverte sur la demande de Monsieur, frère de Louis XVI, futur Louis XVIII ; rue Bigot pendant la Révolution.", ...VOIES("rue Monsieur", 12301) },
  { claim: "Boulevard des Invalides : ouvert par lettres patentes du 9 août 1760 ; largeur 39 m ; « longe l’Hôtel des Invalides ».", ...VOIES("boulevard des Invalides", 11355) },
  { claim: "Lycée Victor-Duruy : ouvert le 8 octobre 1912 pour les jeunes filles ; quartier général de Gallieni en 1914-1915.", ...WIKI("Lycée Victor-Duruy") },
  { claim: "Hôtel des Invalides : édit de 1670, Louvois, plaine de Grenelle hors de Paris, Libéral Bruant ; premiers pensionnaires en 1674 ; prévu pour 1 500, plus de 4 000 accueillis ; « première caserne construite en France » ; trois repas par jour avec du vin, quatre réfectoires ; pain sec et eau à une table au centre du réfectoire ; retard le soir passible d’expulsion ; ateliers ; hôpital de 300 lits tenu par trente Filles de la Charité, un lit par malade ; Montesquieu ; 14 juillet 1789 ; Dôme de Jules Hardouin-Mansart, 107 m, plus haut édifice de Paris jusqu’à la tour Eiffel, redoré en 1989 avec 550 000 feuilles d’or (12,6 kg) ; transfert de Turenne en 1800 ; retour des cendres (Joinville, corps conservé, bout du nez affaissé) ; cercueil d’abord dans une chapelle du Dôme ; tombeau installé en 1861.", ...DPMA },
  { claim: "15 juillet 1804 : premières croix de la Légion d’honneur remises dans l’église des Soldats des Invalides.", reference: "Fondation Napoléon, « Jours de fête aux Invalides » (T. Lentz)", url: "https://www.napoleon.org/histoire-des-2-empires/articles/jours-de-fete-aux-invalides" },
  { claim: "Retour des cendres : 15 décembre 1840, cortège de Courbevoie aux Invalides ; la Belle-Poule.", reference: "Fondation Napoléon, « 15 décembre 1840 : le retour des cendres »", url: "https://www.napoleon.org/histoire-des-2-empires/dossiers-thematiques/15-decembre-1840-le-retour-des-cendres-napoleon-ier-revient-a-paris" },
  { claim: "Tombeau : concours de 80 projets, Visconti, chantier de 18 ans, sarcophage en quartzite rouge de Finlande, translation le 2 avril 1861 en présence de Napoléon III.", reference: "Fondation Napoléon, « Le tombeau de Napoléon Ier » (É. Lefort, 2020)", url: "https://www.napoleon.org/histoire-des-2-empires/objets/le-tombeau-de-napoleon-ier/" },
  { claim: "Arrivée à Cherbourg, remontée de la Seine.", reference: "Musée de l’Armée, livret de l’exposition « Napoléon à Sainte-Hélène »", url: "https://www.musee-armee.fr/ExpoNapoleonSainteHelene/doc/MA-napoleon-sainte-helene-livretFR.pdf" },
  { claim: "Institution nationale des Invalides : soins aux blessés militaires et, depuis 2015-2016, aux victimes civiles d’attentats ; centre des pensionnaires pour les grands invalides.", reference: "Institution nationale des Invalides, « Histoire » et « Pensionnaires »", url: "https://www.invalides.fr/histoire" },
  { claim: "Filles de la Charité fondées en 1633 par Vincent de Paul et Louise de Marillac.", reference: "Filles de la Charité, medaillemiraculeuse.org, « Les Filles de la Charité »", url: "https://www.medaillemiraculeuse.org/fr/connaitre/les-filles-de-la-charite/" },
  { claim: "Jardin Catherine-Labouré : fenêtres du couvent donnant sur le jardin ; quatre pelouses, tilleuls, peupliers, haies de groseilliers et de noisetiers ; petit potager pédagogique clos.", reference: "Ville de Paris, paris.fr, « Jardin Catherine Labouré »", url: "https://www.paris.fr/lieux/jardin-catherine-laboure-2465" },
  { claim: "Bernard Cazeneuve plante un magnolia kobus dans le jardin de Matignon.", reference: "Gouvernement, « Plantation de l’arbre de M. Bernard Cazeneuve » (lu par extraits de recherche)", url: "https://www.info.gouv.fr/actualite/9067-plantation-de-l-arbre-de-m-bernard-cazeneuve" },
  { claim: "Édouard Philippe choisit un pommier normand pour son arbre à Matignon.", reference: "Public Sénat, « Pour son arbre à Matignon, Philippe choisit un pommier normand »", url: "https://www.publicsenat.fr/actualites/politique/pour-son-arbre-a-matignon-philippe-choisit-un-pommier-normand-80326" },
  { claim: "Hôtel de Broglie (73 rue de Varenne), 1752, modèle supposé de l’hôtel de La Mole du « Rouge et le Noir ».", reference: "Wikipédia, « Rue de Varenne » (seule source trouvée)", url: "https://fr.wikipedia.org/wiki/Rue_de_Varenne", license: "CC BY-SA 4.0" },
  { claim: "Hôtel de Clermont : construit pour la marquise de Saissac par Alexandre Jean-Baptiste Le Blond, surélevé par Visconti en 1838, acquis par l’État en 1948.", reference: "Ministère de la Culture, base Mérimée, notice « Hôtel de Clermont » (PA00088708)", url: "https://pop.culture.gouv.fr/notice/merimee/PA00088708" },
  { claim: "Hôtel de Villeroy transformé en 1881 ; salle Sully protégée (1994).", reference: "Ministère de la Culture, base Mérimée (PA00088747)", url: "https://pop.culture.gouv.fr/notice/merimee/PA00088747" },
  { claim: "Hôtel Duprat, 60 rue de Varenne : 1727, Dominique Pineau.", reference: "Ministère de la Culture, base Mérimée, notice « Hôtel Duprat » (PA00088711)", url: "https://pop.culture.gouv.fr/notice/merimee/PA00088711" },
  { claim: "Hôtel de Montalivet : 1736-1737 pour la marquise de Feuquière ; La Rochefoucauld-Liancourt, famille Calmann-Lévy, Montalivet jusqu’en 1947, achat par l’État en 1947. Hôtel Gouffier de Thoix (56) : classé le 18 mai 1946, annexe des services du Premier ministre.", reference: "Ministère de la Culture, base Mérimée, notices PA00088724 et PA00088712", url: "https://pop.culture.gouv.fr/notice/merimee/PA00088724" },
  { claim: "Hôtel de Boisgelin : construit en 1787 par Henri Parent. Hôtel de Narbonne : XVIIIe siècle, maître d’œuvre Antoine.", reference: "Ministère de la Culture, base Mérimée, notices PA00088718 et PA00088726", url: "https://pop.culture.gouv.fr/notice/merimee/PA00088718" },
  { claim: "Rue de Varenne : rue de la Planche réunie par décision du 8 janvier 1850 ; longueur 930 m. Rue du Bac : « grand chemin du Bac puis ruelle du Bac et grande rue du Bac » ; 1 150 m, du quai à la rue de Sèvres. Rue Monsieur : rue Bigot pendant la Révolution, plus tard rue de Fréjus.", reference: "Ville de Paris, nomenclature officielle des voies, fiches 13956, 9145 et 12301", url: "https://opendata.paris.fr/explore/dataset/denominations-emprises-voies-actuelles/", license: "Licence ODbL" },
  { claim: "Station Varenne : ouverte sur la ligne 10, rattachée à l’ancienne ligne 14 en 1937, puis à la ligne 13 le 9 novembre 1976.", reference: "Wikipédia, « Varenne (métro de Paris) » (seule source trouvée)", url: "https://fr.wikipedia.org/wiki/Varenne_(m%C3%A9tro_de_Paris)", license: "CC BY-SA 4.0" },
  { claim: "Hôtel Biron : chapelle de Lisch achevée en 1876 ; Rilke secrétaire de Rodin de septembre 1905 au 11 mai 1906 ; classement en 1926.", reference: "Musée Rodin, « L’hôtel Biron » et « Rainer Maria Rilke »", url: "https://musee-rodin.fr/en/resources/rodin-life/houses-and-workshops/hotel-biron" },
  { claim: "118 rue du Bac, hôtel de Clermont-Tonnerre : élevé à partir de 1714 comme immeuble de rapport par Claude-Nicolas Le Pas-Dubuisson ; allégorie de Louis Dupain au portail. 120 rue du Bac : hôtel.", reference: "Ministère de la Culture, base Mérimée, notices PA00088709 et PA00088749", url: "https://pop.culture.gouv.fr/notice/merimee/PA00088709" },
  { claim: "118-120 rue du Bac construits pour les Missions étrangères par Claude-Nicolas Lepas-Dubuisson, fils du maître maçon de la chapelle ; chapelle de 1683 par Pierre Lambert et Lepas-Dubuisson, façade de 1689.", reference: "Paris Promeneurs, « Le séminaire des Missions étrangères » (d’après le Guide du patrimoine Paris, Hachette, 2008)", url: "https://paris-promeneurs.com/le-jardin-des-missions-etrangeres/" },
  { claim: "Oratoire : tradition qui remonterait au naufrage du Mercedes en mer de Chine en 1860 (huit missionnaires morts) ; noms de missionnaires canonisés autour de la statue de la Vierge. Cloche offerte par le contre-amiral Rigault de Genouilly au nom du corps expéditionnaire français à Canton. Stèle offerte par la cathédrale de Séoul ; tortue (terre, longévité), chapeau à deux dragons (ciel).", reference: "Diocèse de Paris, Commission diocésaine d’art sacré, « Oratoire du jardin des Missions »", url: "https://dioceseparis.fr/oratoire-du-jardin-des-missions.html" },
  { claim: "Hôtel Cassini : reconstruit à partir de 1863 pour la comtesse de Talleyrand-Périgord ; propriété de l’État, Secrétariat général du Gouvernement.", reference: "Ministère de la Culture, base Mérimée, notice PA00088702", url: "https://pop.culture.gouv.fr/notice/merimee/PA00088702" },
  { claim: "Caserne de Babylone construite vers 1780 pour les Gardes françaises. Au 57 rue de Babylone : plaque pour quatre élus régionaux ayant voté contre les pleins pouvoirs le 10 juillet 1940 ; légation de Chine dans les années 1900.", reference: "Wikipédia, « Rue de Babylone » (seule source trouvée)", url: "https://fr.wikipedia.org/wiki/Rue_de_Babylone", license: "CC BY-SA 4.0" },
  { claim: "La Pagode : dégradations et vols signalés le 23 mars 2021.", reference: "Ministère de la Culture, base Mérimée, notice « Cinéma La Pagode » (PA00088680)", url: "https://pop.culture.gouv.fr/notice/merimee/PA00088680" },
  { claim: "Boulevards du Midi : lettres patentes du 9 août 1760 pour un nouveau rempart au sud de Paris.", reference: "Félix et Louis Lazare, « Dictionnaire administratif et historique des rues de Paris », article « Enfer (boulevart d’) », sur Wikisource", url: "https://fr.wikisource.org/wiki/Dictionnaire_administratif_et_historique_des_rues_de_Paris_et_de_ses_monuments/Enfer_(boulevart_d%E2%80%99)" },
  { claim: "35 boulevard des Invalides : siège du conseil régional d’Île-de-France jusqu’en 2018. Lycée Victor-Duruy : nouveau couvent du Sacré-Cœur et deux chapelles (1855-1860), mixte en 1970.", reference: "Wikipédia, « Boulevard des Invalides (Paris) » et « Lycée Victor-Duruy » (seules sources trouvées)", url: "https://fr.wikipedia.org/wiki/Boulevard_des_Invalides_(Paris)", license: "CC BY-SA 4.0" },
  { claim: "Invalides : quinze cours ; douze prêtres et trente sœurs ; trois réfectoires devenus salles du musée ; gros œuvre du Dôme achevé en 1692, décor en 1706 ; « temple de Mars » sous la Révolution ; cœur de Vauban ; panthéon militaire ; fosse de 6 m avec déambulatoire, bas-reliefs, statues de victoires ; cercueils emboîtés (fer blanc, acajou, deux de plomb, ébène).", reference: "Musée de l’Armée, dossier pédagogique « L’Hôtel des Invalides et son Dôme » (2025)", url: "https://www.musee-armee.fr/fileadmin/user_upload/Ressources_pedagogiques/2025/DossierPedagogique_Hotel_des_invalides_BAT2.pdf" },
  { claim: "Cercueil d’acajou partagé en morceaux entre les participants de l’exhumation.", reference: "Musée de l’Armée, livret de l’exposition « Napoléon à Sainte-Hélène »", url: "https://www.musee-armee.fr/ExpoNapoleonSainteHelene/doc/MA-napoleon-sainte-helene-livretFR.pdf" },
  { claim: "Institution nationale des Invalides : nom donné pendant la Grande Guerre sous Clemenceau ; Centre de réhabilitation post-traumatique créé en 2001 ; 388 professionnels.", reference: "Institution nationale des Invalides, « Histoire »", url: "https://www.invalides.fr/histoire" },
  { claim: "Mars, dieu de la guerre.", reference: "Wikipédia, « Champ-de-Mars (Paris) »", url: "https://fr.wikipedia.org/wiki/Champ-de-Mars_(Paris)", license: "CC BY-SA 4.0" },
  { claim: "Jardin de l’Intendant, 6 boulevard des Invalides : réalisé en 1980 d’après des plans de Robert de Cotte ; ifs en cône, buis, bassin ; statue de Hardouin-Mansart ; statue-fontaine « Parole portée à la mémoire des victimes du terrorisme » de Nicolas Alquin, inaugurée le 3 décembre 1998.", reference: "Ville de Paris, paris.fr, « Jardin de l’Intendant »", url: "https://www.paris.fr/lieux/jardin-de-l-intendant-2475" },
  { claim: "La Cella du tombeau abrite la dépouille du duc de Reichstadt.", reference: "Fondation Napoléon, « Le tombeau de Napoléon Ier » (É. Lefort, 2020)", url: "https://www.napoleon.org/histoire-des-2-empires/objets/le-tombeau-de-napoleon-ier/" },
  { claim: "Pierre Janet : plaque au 54 rue de Varenne, où il vécut (plaque vue par l’autrice le 19/11/2026, nom confirmé par elle) ; philosophe, puis psychologue, puis médecin ; il crée le terme de subconscient ; rôle du traumatisme psychique dans l’amnésie ; chaire de psychologie expérimentale et comparée au Collège de France de 1902 à 1934.", reference: "Wikipédia, « Pierre Janet » (seule source trouvée : la BnF et le Collège de France n’ont pas pu être lus)", url: "https://fr.wikipedia.org/wiki/Pierre_Janet", license: "CC BY-SA 4.0" },
  { claim: "Aragon et Triolet : rencontre le 6 novembre 1928 au bar de La Coupole ; Résistance (Comité national des écrivains, 1943) ; Elsa Triolet première femme à obtenir le prix Goncourt, en 1945 (prix de 1944).", reference: "Maison Elsa Triolet-Aragon, « Elsa et Louis »", url: "https://www.maison-triolet-aragon.com/elsa-et-louis" },
  { claim: "Prix Goncourt 1944 : Elsa Triolet ; 1956 : Romain Gary, « Les Racines du ciel » ; 1975 : Émile Ajar (Romain Gary), « La Vie devant soi ».", reference: "Académie Goncourt, « Tous les lauréats »", url: "https://www.academiegoncourt.com/tous-les-laureats-prix-goncourt" },
  { claim: "Aragon : « Les Yeux d’Elsa » (1942) ; mort le 24 décembre 1982 à son domicile, 56 rue de Varenne.", reference: "Wikipédia, « Louis Aragon » (seule source trouvée pour l’adresse)", url: "https://fr.wikipedia.org/wiki/Louis_Aragon", license: "CC BY-SA 4.0" },
  { claim: "Plaque du 53 rue de Varenne : Edith Wharton y vécut de 1910 à 1920.", reference: "Open Plaques, transcription de la plaque (plaque vue par l’autrice le 19/11/2026)", url: "https://openplaques.org/people/7202" },
  { claim: "Edith Wharton pendant la guerre : ateliers pour couturières sans travail, foyers pour réfugiés, écoles pour enfants belges ; Légion d’honneur en 1916 ; prix Pulitzer 1921 pour « The Age of Innocence », première femme lauréate.", reference: "The Mount, maison d’Edith Wharton, « Edith Wharton »", url: "https://edithwharton.org/discover/edith-wharton/" },
  { claim: "Romain Gary : né Roman Kacew à Vilnius ; France libre en 1940, groupe de bombardement Lorraine ; blessé le 25 janvier 1944 en menant une formation de six avions ; compagnon de la Libération ; diplomate ; seul écrivain deux fois lauréat du Goncourt, supercherie révélée après sa mort ; mort à Paris le 2 décembre 1980.", reference: "Ordre de la Libération, « Romain Gary »", url: "https://www.ordredelaliberation.fr/fr/compagnons/romain-gary" },
  { claim: "Whistler au 110 rue du Bac de 1892 à 1901, avec sa femme Beatrix.", reference: "Université de Glasgow, édition de la correspondance de Whistler", url: "https://whistler.arts.gla.ac.uk/correspondence/people/display/?rs=535&nameid=Whistler_B&sr=0&initial=W" },
  { claim: "« Arrangement en gris et noir n° 1 », portrait de la mère de l’artiste, acheté par l’État français en 1891, musée d’Orsay.", reference: "Musée d’Orsay, notice de l’œuvre (lue par extrait de recherche)", url: "https://www.musee-orsay.fr/fr/oeuvres/974" },
  { claim: "Mort de Chateaubriand le 4 juillet 1848 ; manuscrit des Mémoires en quarante-huit cahiers au pied du lit ; obsèques le 8 juillet 1848 à la chapelle des Missions étrangères, rue du Bac.", reference: "Victor Hugo, « Choses vues », 1848, « Mort de Chateaubriand », sur Wikisource", url: "https://fr.wikisource.org/wiki/Choses_vues/1848/Mort_de_Chateaubriand" },
  { claim: "Chateaubriand : demande d’inhumation à la pointe du Grand Bé (lettre de 1828) ; inhumation au Grand Bé le 19 juillet 1848 ; Mémoires d’outre-tombe en feuilleton dans La Presse à partir du 21 octobre 1848.", reference: "Bibliothèque nationale de France, « Chateaubriand en 40 dates »", url: "https://essentiels.bnf.fr/fr/article/d38d7ed5-317d-44e5-bd9a-17da22d7016c-chateaubriand-en-40-dates" },
  { claim: "Tombeau de Chateaubriand au Grand Bé : accès à marée basse.", reference: "Ville de Saint-Malo, « Tombeau de Chateaubriand »", url: "https://www.saint-malo.fr/mes_contacts/tombeau-de-chateaubriand/" },
  { claim: "Yves Saint Laurent et Pierre Bergé emménagent en 1970 au 55 rue de Babylone, duplex de plus de 600 m² ; Goya et Warhol, Géricault et Matisse, marbres romains ; mort d’Yves Saint Laurent le 1er juin 2008 ; vente de février 2009, plus de 30 000 visiteurs au Grand Palais en trois jours, 375,3 millions d’euros, record pour une collection particulière.", reference: "Musée Yves Saint Laurent Paris, biographie (« Emménagement au 55 rue de Babylone », « Vente de la collection », « Décès d’Yves Saint Laurent »)", url: "https://museeyslparis.com/biographie/emmenagement-au-55-rue-de-babylone" },
  { claim: "Romain Gary : consul général de France à Los Angeles à partir de 1956 ; obsèques à Saint-Louis-des-Invalides ; cendres dispersées au large de Menton.", reference: "Ordre de la Libération, « Romain Gary »", url: "https://www.ordredelaliberation.fr/fr/compagnons/romain-gary" },
  { claim: "Portrait de la mère de Whistler peint à Londres en 1871 ; pose debout d’abord prévue, trop fatigante pour elle.", reference: "Wikipédia, « Whistler's Mother » (seule source trouvée)", url: "https://en.wikipedia.org/wiki/Whistler%27s_Mother", license: "CC BY-SA 4.0" },
  { claim: "Rue de Commaille : dénomination par arrêté du 20 août 1959.", reference: "Ville de Paris, nomenclature officielle des voies, fiche 9979", url: "https://opendata.paris.fr/explore/dataset/denominations-emprises-voies-actuelles/", license: "Licence ODbL" },
  { claim: "118 rue du Bac : inscrit le 19 novembre 1991, classé partiellement le 25 avril 1997.", reference: "Ministère de la Culture, base Mérimée (PA00088709)", url: "https://pop.culture.gouv.fr/notice/merimee/PA00088709" },
  { claim: "Institution nationale des Invalides : 2 115 patients suivis ; centre des pensionnaires pour les titulaires d’une pension militaire d’invalidité d’au moins 85 %.", reference: "Institution nationale des Invalides, « Histoire » et « Pensionnaires »", url: "https://www.invalides.fr/pensionnaires" },
];
