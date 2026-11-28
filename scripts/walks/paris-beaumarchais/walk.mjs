// Balade « Beaumarchais » : boucle au départ du 52 boulevard Beaumarchais, Paris 11e.
// Décisions de l'autrice (24/11/2026) : le n° 52 est cité ; boucle de 30 min ; escaliers acceptés ;
// pas d'arrêt « sur place » ; thème libre ; un sujet dur se garde avec un avertissement.
// Fil rouge : les fêtes du quartier, et comment elles ont mal fini. La fête de Beaumarchais au
// printemps 1789, la Bastille ; puis le palais disparu des Tournelles : le tournoi fatal d'Henri II,
// la place Royale d'Henri IV et son carrousel de 1612, la statue renversée en 1792.
// Écrite selon docs/charte-ecriture.md, à partir de fiche-recherche.md (version 2, fiche et fil
// rouge validés par l'autrice le 24/11/2026). Sans marche test : vérifications de l'autrice sur
// Google le 24/11/2026 (voir la fiche). Un détail qu'elle n'a pas vu est dit d'après la source.
//
// Boucle en trois parties, coupée à l’entrée de la place des Vosges (route-aller.json, route-retour.json ;
// route.json = les deux) : 1 934 m, 25 min 47 de marche (aller 830 m, retour 1 104 m).
// Découpage demandé par l’autrice le 24/11/2026, comme pour les autres balades.
//   boulevard Beaumarchais (côté pair), traversée vers la rue de la Bastille, rue des Tournelles,
//   rue du Pas-de-la-Mule, tour de la place des Vosges sous les arcades, rue de Béarn,
//   rue des Minimes, rue de Turenne, rue Saint-Gilles, traversée du boulevard vers le n° 52.
// Sur place : à l’entrée de la place des Vosges, le palais des Tournelles, la mort d’Henri II et le marché aux chevaux.
// Une ligne commençant par "## " devient un intertitre. Chaque fait est rattaché à une source.
// Repères de mise en espace ({@lieu}, {arrêt}, {reprise}, {attendre}, {vérifier}) : scripts/walks/anchors.mjs.

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";

export const walk = {
  slug: "paris-beaumarchais",
  title: "Du boulevard Beaumarchais à la place des Vosges : des fêtes qui finissent mal",
  neighborhood: "Paris 3e, 4e et 11e, autour de la place des Vosges",
  // Marche 25 min 47 + départ à l'arrêt + une pause pour regarder.
  durationMinutes: 30,
  distanceMeters: 1934,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons. Vous traversez la rue du Chemin-Vert au début, le boulevard Beaumarchais près de la Bastille, la rue des Francs-Bourgeois sur la place des Vosges, et de nouveau le boulevard Beaumarchais pour revenir au départ. La circulation est forte autour de la Bastille. Le trajet ne comporte pas d’escalier.",
  thingsToSpot: [
    "Le buste de Clotilde de Vaux, rue Clotilde-de-Vaux, à côté du n° 52",
    "La devanture en céramique de la boulangerie du 28 boulevard Beaumarchais",
    "Le temple du Foyer de l’Âme, rue du Pasteur-Wagner",
    "La colonne de Juillet, place de la Bastille",
    "La statue de Beaumarchais, au coin de la rue des Tournelles",
    "La synagogue du 21 bis rue des Tournelles",
    "Les pavillons du Roi et de la Reine, place des Vosges",
    "La fontaine de Joyeuse, au 41 rue de Turenne",
  ],
  intro: `## Boulevard Beaumarchais

{@depart}{arrêt} Vous êtes à Paris, dans le onzième arrondissement, devant le numéro 52 du boulevard Beaumarchais. Le sujet de cette balade : les fêtes de ce quartier. Une fête somptueuse au printemps 1789, à deux pas de la Bastille. Un tournoi royal. Un carrousel géant. Et à chaque fois, la fête finit mal.

Ce boulevard porte le nom d’un homme de fêtes et de théâtre : Pierre-Augustin Caron de Beaumarchais. Il est l’auteur du « Barbier de Séville » et du « Mariage de Figaro ». Il naît à Paris en 1732, et il y meurt en 1799.

Le boulevard ne s’est pas toujours appelé ainsi. On disait le boulevard Saint-Antoine, parce qu’il commençait à la porte Saint-Antoine, une porte de la ville. En 1831, des propriétaires du boulevard demandent à lui donner le nom de Beaumarchais. Le maire fait une enquête. Personne ne s’y oppose, et le ministre de l’Intérieur donne son accord.

{@clotilde} Tout près, au numéro 56, une toute petite rue relie le boulevard à la rue Amelot, par un escalier. Elle mesure vingt-trois mètres. Elle porte le nom de Clotilde de Vaux, et son buste y est installé. Clotilde de Vaux meurt jeune, à trente et un ans. Elle inspire au philosophe Auguste Comte ce qu’il appelle la « religion de l’Humanité ».

{@chemin-vert}{reprise} Mettez-vous en route. Suivez le boulevard, sur ce même trottoir, vers la place de la Bastille et sa colonne, que vous verrez bientôt au bout. Tout de suite, vous traversez la rue du Chemin-Vert. Vers 1650, c’était un chemin sinueux, qui menait de la Bastille au village de Ménilmontant. Il doit son nom aux jardins maraîchers qu’il traversait : des potagers.

{@rempart} Et ce boulevard, d’où vient-il ? Il est né d’un ordre du roi Louis XIV, en 1670. Paris était alors entouré d’un rempart. Le roi ordonne d’en faire un « nouveau rempart planté d’arbres », de la porte Saint-Antoine jusqu’à la porte Saint-Martin, avec une rue pavée à son pied. Le rempart devient une promenade. Aujourd’hui, le boulevard Beaumarchais mesure sept cent cinquante mètres, et trente-cinq mètres de large. Les numéros pairs, de votre côté, sont dans le onzième arrondissement. Les numéros impairs, en face, sont dans le troisième et le quatrième, le Marais.

Le boulevard a aussi eu ses théâtres. En 1835, un théâtre y ouvre, sur le trottoir d’en face. Il a été construit en quarante-trois jours. On l’appelle d’abord le théâtre de la Porte-Saint-Antoine, puis le théâtre Beaumarchais. On y joue des drames et des comédies mêlées de chansons, qu’on appelle des vaudevilles. Il a disparu depuis.

{@boulangerie} Au numéro 28, sur votre gauche, une boulangerie-pâtisserie. Sa devanture date des environs de 1900. Elle est couverte de panneaux de céramique, avec des fleurs des champs : des coquelicots, des chardons. À l’intérieur, des toiles peintes sont fixées sous verre. Le ministère de la Culture la protège depuis 1984. ${PAUSE}

{@wagner} Un peu plus loin, sur votre gauche, s’ouvre la rue du Pasteur-Wagner. En jetant un œil dans cette rue, vous apercevez, de biais, un temple protestant : le temple du Foyer de l’Âme, construit en 1907. C’est le dernier grand temple protestant bâti dans Paris. Son histoire commence par un livre. Le pasteur Charles Wagner écrit « La vie simple ». Le président des États-Unis, Theodore Roosevelt, le lit, et l’invite à Washington. Le pasteur fait une tournée en Amérique, et l’argent recueilli paie le temple.

Le bâtiment s’inspire des grands magasins : de l’espace, de la lumière, des verrières colorées. À l’entrée, une inscription dit : « Ici on enseigne l’humanité ». Les sermons du pasteur Wagner attiraient énormément de monde. Son orgue, commandé au grand facteur Cavaillé-Coll, a été remplacé en 2009.

{@propriete} Vous longez maintenant les numéros 20 à 2 du boulevard. Aujourd’hui, il y a là plusieurs immeubles. En 1789, il n’y a qu’un seul propriétaire : Beaumarchais. Deux ans plus tôt, il a acheté un grand terrain, près de la porte Saint-Antoine, à deux pas de la Bastille : environ quatre mille mètres carrés. Il y fait bâtir une demeure somptueuse, qu’on appelle la « folie Beaumarchais ». Une folie, à l’époque, c’est une maison de plaisance, entourée de jardins. Ses affaires ont fait de lui le plus gros propriétaire du faubourg Saint-Antoine.

{@fete} Voici la première fête de cette balade. Au printemps 1789, le peuple du faubourg vit dans la misère, et la colère monte. Beaumarchais, lui, donne une fête somptueuse dans ses jardins. Fin avril, à l’autre bout du faubourg, la colère éclate : la riche maison de Réveillon, un fabricant de papiers peints, est saccagée. Le luxe affiché est devenu insupportable. Beaumarchais aurait pu être le suivant. Il est épargné : on voit en lui l’auteur de théâtre qui défend la liberté.

{@traversee} Au bout du boulevard, traversez-le au passage piéton, sur votre droite, pour rejoindre le trottoir d’en face. Attention : la circulation est forte autour de la Bastille.

{@canal} Que reste-t-il de la folie Beaumarchais ? Rien. En 1818, la Ville de Paris rachète la propriété à la fille de Beaumarchais et à son mari, pour plus de cinq cent mille francs. Il faut faire passer un canal : le canal Saint-Martin. Tout près d’ici, le boulevard Richard-Lenoir le recouvre depuis 1859. Sur le reste du terrain, on bâtit un grenier à sel, puis, après sa démolition, les immeubles d’aujourd’hui.

Et ce nom, Richard-Lenoir, c’est l’histoire de deux associés. François Richard fabrique des étoffes. Son associé, Joseph Lenoir-Dufresne, meurt en 1806. En souvenir de leur entreprise commune, Richard ajoute le nom de son ami au sien. Il devient François Richard-Lenoir. Le quartier était alors un quartier de fabriques.

## La Bastille

{@bastille}{arrêt} Vous voici au bord de la place de la Bastille. Arrêtez-vous un moment, pour écouter son histoire. La colonne, au centre, n’a rien à voir avec 1789. Elle rappelle une autre révolution, les trois journées de juillet 1830, et elle est inaugurée dix ans plus tard. En haut, le Génie de la Liberté.

Sous la place, il y avait la forteresse de la Bastille, construite au quatorzième siècle. Le 14 juillet 1789, les insurgés n’y libèrent que sept prisonniers. Mais on y avait enfermé Voltaire, et le marquis de Sade. Et le roi pouvait y faire enfermer n’importe qui, sur une simple lettre, sans passer par un juge. Le soir même, des ouvriers commencent à la démolir. Parmi les premiers curieux, il y a un voisin : Beaumarchais. Il jette quelques pierres dans les fossés, en prenant bien soin de se faire reconnaître.

La démolition dure un an et demi. Pendant ce temps, la Bastille devient un musée à ciel ouvert. On vient voir ses ruines de toute la France, d’Europe, et même d’Amérique. L’entrepreneur chargé du chantier, Pierre-François Palloy, fait payer des visites guidées. Dans un coin du chantier, un atelier fabrique des souvenirs : des médailles, des morceaux de pierre. Les pierres de la Bastille deviennent des objets de collection.

Le prisonnier le plus célèbre de la Bastille, à l’époque, s’appelle Latude. Il y est resté trente-cinq ans, à la suite d’intrigues ratées, et il a réussi à s’en échapper plusieurs fois. Quelques semaines après la prise de la forteresse, un grand peintre expose son portrait au Louvre. Latude y montre du doigt la Bastille, en pleine démolition.

{@rue-bastille}{reprise} Reprenez votre marche : suivez la rue de la Bastille, devant vous. Sur votre droite, au numéro 3, la brasserie Bofinger : sa façade et ses décors intérieurs sont protégés par le ministère de la Culture.

## Rue des Tournelles

{@statue} Au bout de la rue, au coin de la rue des Tournelles, une statue vous attend : Beaumarchais lui-même. Elle est l’œuvre du sculpteur Louis Causade, à la fin du dix-neuvième siècle. Il se tient bien campé, les bras croisés, comme s’il défiait les tyrans. La statue le présente en précurseur de la Révolution. Était-il un révolutionnaire ? Pas vraiment, dit la Ville de Paris. Il s’est enrichi pendant la guerre d’indépendance américaine, et il ne s’engage que peu de temps dans la Révolution.

{@tournelles} Tournez à droite dans la rue des Tournelles. Elle porte le nom d’un palais disparu, qu’elle longeait : le palais des Tournelles. En 1546, elle s’appelait encore rue Jean-Beausire.

Ce palais, c’était une maison des rois de France, sur votre gauche, jusqu’à la place des Vosges et au-delà. Vers 1390, un chancelier de France fait rebâtir là un simple hôtel. Il passe au duc de Berry, le frère du roi Charles V, puis au roi Charles VI. Le roi Louis XI y fait même construire une galerie, qui enjambe la rue Saint-Antoine pour rejoindre un hôtel d’en face. Vous allez entrer tout à l’heure sur son terrain. Retenez ce nom : les Tournelles. C’est là qu’aura lieu la deuxième fête de cette balade.

Le théâtre de Beaumarchais, lui, se trouvait un peu plus loin dans le Marais, rue de Sévigné. Il ouvre en 1791. Selon la tradition, il aurait été bâti avec des pierres de la Bastille. Un soir, on y joue « Le Mariage de Figaro ». La pièce se termine par une chanson : « Tout finit par des chansons ». Un spectateur du parterre se lève, et crie aux acteurs : « Tout finit par des canons ! »

{@synagogue} Au numéro 21 bis, sur votre gauche, une synagogue. Elle est construite à partir de 1867 par l’architecte Marcellin Varcollier, et consacrée en 1876. Elle suit le rite ashkénaze, celui des Juifs venus d’Europe centrale et de l’Est. Elle est adossée à une maison de la place des Vosges, et classée monument historique avec elle.

{@mansart} En face, sur votre droite, au numéro 28, l’hôtel Mansart, classé avec son jardin.

{@ninon} Une femme célèbre a longtemps habité cette rue : la belle Ninon de Lenclos. Elle y meurt en 1706, à quatre-vingt-onze ans. Au dix-neuvième siècle, deux historiens des rues de Paris, les frères Lazare, écrivaient que son souvenir avait rendu la rue plus célèbre que le palais royal qui lui a donné son nom.

## Rue du Pas-de-la-Mule

{@pas-de-la-mule} Au carrefour, tournez à gauche dans la rue du Pas-de-la-Mule. Drôle de nom. Selon ce même historien, la rue grimpait en pente raide vers l’ancien rempart, et les passants se donnaient un conseil : marcher prudemment, du pas de la mule. La Ville de Paris est plus prudente : pour elle, l’origine du nom est incertaine. Cette partie de la rue est construite en même temps que la place, devant vous. On l’appelait alors la petite rue Royale. Son autre bout, vers le boulevard, est ouvert en 1673 sur ordre du roi : il faut relier la place Royale à la nouvelle promenade plantée d’arbres, sur l’ancien rempart.

## Place des Vosges

{@place}{arrêt} Continuez jusqu’à la place des Vosges, au bout de la rue. Arrivé sous les arcades, à l’entrée de la place, arrêtez-vous. Puis lancez l’enregistrement « sur place ».`,
  tour: `## Place des Vosges

{@place}{arrêt} Les maisons de la place sont bâties de 1605 à 1612. Les galeries sous les arcades sont ouvertes à tous.

Vous êtes sur le terrain du palais des Tournelles. Au seizième siècle, le roi Henri II y vit, et il aime les fêtes : des tournois, des joutes, en l’honneur des dames. En 1559, un tournoi a lieu tout près d’ici, dans la rue Saint-Antoine. Le roi veut jouter contre le capitaine de sa garde écossaise, le comte de Montgomery. Les deux cavaliers foncent l’un vers l’autre, la lance en avant. Le choc est violent. La lance du comte se brise, et un éclat traverse la visière du casque du roi. Henri II est porté au palais des Tournelles. Il y meurt, en juillet 1559.

La reine, Catherine de Médicis, ne veut plus de ce palais. Il est abandonné, et il tombe en ruine. Quatre ans après la mort du roi, son fils, le jeune Charles IX, décide de le vendre par morceaux, avec l’avis de sa mère. L’argent servira à bâtir au Louvre. Sur une partie du parc, on installe un marché aux chevaux. En 1578, ce marché sert de décor à un duel resté célèbre. À cinq heures du matin, trois favoris du roi Henri III, qu’on appelle ses « mignons », affrontent trois partisans du duc de Guise. Deux jeunes gens de dix-huit ans meurent sur place. Au total, il y aura quatre morts.

Quand vous êtes prêt, lancez l’enregistrement du retour.`,
  anecdotes: `## Place des Vosges

{@place-retour}{reprise} Passez sous les arcades, et tournez à gauche : vous allez faire tout le tour de la place, toujours sous les arcades, avec le jardin sur votre droite.

{@ribault} Sur votre gauche, au numéro 14, l’ancien hôtel de Ribault. La synagogue que vous avez vue rue des Tournelles est adossée à cette maison : elles sont classées ensemble.

{@hugo} Sur votre gauche, au numéro 6, la maison où Victor Hugo a vécu seize ans, de 1832 à 1848. Il louait un appartement au deuxième étage. Il y reçoit Lamartine, Alexandre Dumas, Balzac. Pendant ces années, il entre à l’Académie française, puis devient député de Paris. Dans son cabinet de travail, il écrit « Ruy Blas », « Les Burgraves », et une grande partie des « Misérables ». C’est aujourd’hui la Maison de Victor Hugo, un musée de la Ville de Paris. Il ouvre au début du vingtième siècle, grâce au don de Paul Meurice, ami et exécuteur testamentaire du poète.

{@roi} Au milieu de ce côté de la place, sur votre gauche, le pavillon du Roi. Un passage voûté le traverse. Revenons au marché aux chevaux. Le roi Henri IV a un autre projet. En 1605, il décide d’y bâtir « une grande place bâtie des quatre côtés ». Il veut loger les ouvriers des manufactures de soie qu’il fait venir dans le royaume. Et il veut offrir une promenade aux Parisiens, à l’étroit dans leurs maisons. Il l’appelle la place Royale.

Chaque acheteur d’un terrain doit bâtir un pavillon de pierre et de brique, ouvert en arcades, avec des galeries et des boutiques dessous. Tous les pavillons doivent être pareils. Chaque propriétaire paie au roi, chaque année, un écu d’or. Et il est interdit de diviser un pavillon entre héritiers, pour ne pas abîmer les pièces qui donnent sur la place. Les façades, les arcades et les toits sont presque tous classés monuments historiques.

{@carrousel} Et voici la deuxième fête. En 1612, la place est à peine terminée. La reine Marie de Médicis, qui gouverne au nom de son jeune fils, veut fêter la paix avec l’Espagne. Elle commande un carrousel : un grand spectacle à cheval, pendant trois jours. Des seigneurs costumés défilent : les Chevaliers du Soleil, les Chevaliers du Lys, des Nymphes, des Romains. Il y a des machines, des géants, des éléphants, un monstre marin. On compte mille chevaux, et quatre-vingt mille spectateurs, jusque sur les toits. Les cavaliers courent la bague : il faut décrocher un anneau avec sa lance, au galop.

Le troisième soir, la cavalcade traverse la ville, à la lueur de mille flambeaux. Les flambeaux mettent le feu à deux maisons. Ainsi finit la fête.

{@chaulnes} Sur votre gauche, au numéro 9, l’hôtel de Chaulnes. Derrière la façade, l’escalier d’honneur et l’appartement noble du premier étage ont été classés monuments historiques en 2025. Au numéro 5, les plafonds sont ornés de peintures du dix-septième siècle.

{@francs-bourgeois} Au coin de la place, traversez la rue des Francs-Bourgeois. Son nom vient d’une maison d’aumône, qui accueillait des bourgeois dispensés d’impôts parce qu’ils étaient pauvres.

La maison d’angle, au numéro 19, est bâtie pour un capitaine, nommé Marchant. Elle passe ensuite à un marquis, puis à d’autres propriétaires. En 1852, elle est léguée à l’Assistance publique, l’administration des hôpitaux de Paris.

{@richelieu} Sur votre gauche, au numéro 21, l’ancien hôtel du cardinal de Richelieu. Le premier ministre de Louis XIII laisse sa marque au centre de la place : en 1639, il y fait poser une statue du roi à cheval, en bronze. Le cheval passait pour un chef-d’œuvre : il était l’œuvre d’un élève de Michel-Ange, Daniel Ricciarelli. Sur le piédestal, une longue inscription dit la fidélité du cardinal à son roi. La statue reste là cent cinquante ans.

La place devient le rendez-vous de la noblesse, et des plus jolies femmes de Paris : la belle Marion Delorme y demeure. En 1682, les propriétaires paient eux-mêmes une grille de fer, pour remplacer les barrières de bois qui l’entourent. Un siècle plus tard, en 1783, le roi fait planter deux rangs d’arbres à l’intérieur des grilles.

{@reine} Devant vous, au milieu du côté nord, le pavillon de la Reine, qui répond au pavillon du Roi. Et voici la fin de l’histoire royale. En août 1792, au lendemain de la chute de la monarchie, des sans-culottes font tomber la statue de Louis XIII. La place perd son nom. On y entrepose des canons et des armes, et on l’appelle le parc d’Artillerie. Puis elle devient place des Fédérés, puis place de l’Indivisibilité. En 1800, elle reçoit son nom actuel, celui d’un département, les Vosges. Pourquoi les Vosges ? Parce que ce département a été le premier à payer ses impôts.

Une nouvelle statue est décidée en 1816. Le jardin, lui, date de 1866. Avec ses fontaines et sa statue, il s’appelle aujourd’hui le square Louis-XIII.

## Rue de Béarn

{@bearn} Passez sous le pavillon de la Reine, par le passage voûté, et continuez tout droit dans la rue de Béarn. Son nom honore Henri IV, qu’on appelait le Béarnais. Avant, elle s’est appelée rue du Pavillon-du-Roi, rue du Parc-des-Tournelles, rue du Parc-Royal, et pendant la Révolution, rue des Fédérés. Son début figure déjà sur un plan de Paris de 1615, celui du graveur Mérian.

{@caserne} Sur votre droite, l’ancienne caserne des Minimes. Pendant près de deux siècles, des gendarmes y ont vécu. Depuis 2020, elle abrite soixante-dix logements sociaux, une crèche de quatre-vingt-dix places, des ateliers d’artisans, et sa cour est devenue un jardin public. Cette transformation a reçu un prix d’urbanisme, les Défis urbains. L’allée et le jardin portent le nom d’Arnaud Beltrame, un officier de gendarmerie. En 2018, lors d’une attaque terroriste à Trèbes, il a pris la place d’une otage, et il en est mort.

## Rue des Minimes

{@minimes} Tournez à gauche dans la rue des Minimes. Avant les gendarmes, il y avait ici des religieux : les Minimes. Leur ordre est né en Italie, en Calabre, au quinzième siècle. Son fondateur, François de Paule, voulait que ses religieux s’appellent ainsi : les minimes, c’est-à-dire les plus petits, les plus humbles des hommes.

À Paris, leur installation tient à un héritage. Un chanoine de Notre-Dame, Olivier Chaillou, entre chez les Minimes, et veut leur léguer tous ses biens. Avec cet argent, ils peuvent acheter un terrain.

{@minimes-12} Au début du dix-septième siècle, les Minimes achètent une partie des jardins de l’ancien palais des Tournelles. Encore lui. Ils y bâtissent à la hâte une petite chapelle. La première messe y est dite le jour de l’Annonciation, en 1610 : on appellera parfois le couvent l’Annonciade.

Puis la reine Marie de Médicis veut se déclarer fondatrice du couvent : elle leur rembourse leur terrain, et la première pierre de l’église est posée en son nom. L’église n’est consacrée qu’en 1670, soixante ans plus tard. Son portail est l’œuvre d’un grand architecte, François Mansart : huit colonnes en bas, quatre en haut, et dans le fronton, un bas-relief qui montre le pape envoyant François de Paule auprès du roi Louis XI.

Sur votre droite, au numéro 12, une façade de pierre serait, d’après le ministère de la Culture, un reste de cette église.

À la Révolution, le couvent est fermé. L’église est vendue et démolie. On pense un temps y installer un collège, le collège Charlemagne. Le projet n’aboutit pas. Les bâtiments deviennent une caserne, que la Ville de Paris achète en 1823.

## Rue de Turenne

{@turenne} Au bout de la rue, tournez à droite dans la rue de Turenne. Sur votre gauche, entre le numéro 41 et le numéro 39, une fontaine publique : la fontaine de Joyeuse. Elle date du dix-septième siècle. Le ministère de la Culture la protège depuis 1925.

{@turenne-nom} La rue porte le nom du maréchal de Turenne, qui vécut au dix-septième siècle et avait sa maison dans cette rue. Mais à la fin du seizième siècle, cette partie de la rue s’appelait la ruelle des Égouts, puis la rue de l’Égout-Couvert : des noms qui disent ce qui coulait là. Le nom de Turenne arrive sous le Consulat, le régime de Bonaparte. La maison du maréchal, elle, avait été vendue en 1684 à des religieuses.

## Rue Saint-Gilles

{@saint-gilles} Tournez à droite dans la rue Saint-Gilles. Elle est percée vers 1640, sur l’emplacement du palais des Tournelles. Vous marchez maintenant sur le palais disparu. Son nom viendrait d’une statue de saint Gilles, placée autrefois à l’un de ses bouts, selon les frères Lazare. Pour la Ville de Paris, d’une enseigne de Saint-Gilles.

{@saint-gilles-17} Sur votre droite, au numéro 17, un immeuble du dix-septième siècle garde son escalier ancien, avec une rampe en fer forgé.

Ce palais, à quoi ressemblait-il ? Il faisait face à l’autre grande maison des rois, l’hôtel Saint-Paul, de l’autre côté de la rue Saint-Antoine, et il était aussi riche et aussi vaste. Il comptait douze galeries, deux parcs et sept jardins. Le roi Charles VI y a vécu pendant sa folie.

Pendant la guerre de Cent Ans, le duc de Bedford, qui gouverne la France au nom du roi d’Angleterre, s’installe aux Tournelles. Il achète aux religieux voisins de Sainte-Catherine douze arpents de leurs terres, pour deux cents livres, et agrandit le palais. Il fait bâtir une galerie dont les murs sont peints de courges vertes : on l’appelle la galerie des Courges. Sur le toit, il fait peindre ses armes et ses devises. Une partie du palais s’appelait le logis du Roi. Sa porte était ornée des armes de France, peintes par un artiste, Jean de Boulogne. Puis le roi Charles VII, grâce à Jeanne d’Arc, revient en vainqueur aux Tournelles.

{@villehardouin} Sur votre gauche s’ouvre la rue Villehardouin, du nom d’un chroniqueur des croisades. Elle est ouverte en 1640, comme la rue Saint-Gilles. Elle s’appelait la rue Neuve-Saint-Pierre, et sa partie la plus lointaine, la rue des Douze-Portes. Juste après, au numéro 22, toujours sur votre gauche, l’hôtel Delisle-Mansart, du début du dix-huitième siècle : la façade, au fond de la cour, est protégée.

{@danse} Aux Tournelles, on s’amuse aussi. En 1451, on y joue une danse macabre, devant le duc Charles d’Orléans : un spectacle où la Mort entraîne les vivants dans sa ronde. Et le roi Louis XII y meurt, le premier jour de 1515. Dans les rues, des crieurs annoncent la nouvelle : « Le bon roi Louis, le père du peuple, est mort. » Paris est en deuil, comme jamais pour un roi. Son successeur, François Ier, vient rarement dans ce palais : il préfère Fontainebleau et le Louvre. Il faut attendre Henri II pour que les fêtes reviennent. Vous connaissez la suite.

{@tournelles-2} Vous croisez de nouveau la rue des Tournelles. Ce bout-là de la rue est plus récent : ouvert en 1637, il s’appelait la petite rue Neuve-Saint-Gilles, avant de prendre le nom de la rue principale, en 1839. Le palais allait d’ici jusqu’à la rue Saint-Antoine. Il en reste surtout des noms : celui de cette rue, la rue Saint-Gilles, et la place, née de ses ruines.

{@retour} Au bout de la rue, traversez le boulevard Beaumarchais au passage piéton, près de la bouche du métro Chemin-Vert, et revenez devant le numéro 52.

{@fin} Vous voici presque revenu à votre point de départ, le numéro 52. Trois fêtes, trois fins. La fête de Beaumarchais, au printemps 1789, quelques mois avant la prise de la Bastille. Le tournoi d’Henri II, qui coûte la vie au roi, puis son palais. Le carrousel de la place Royale, qui met le feu à deux maisons. Et il reste ce boulevard, un ancien rempart devenu promenade, qui porte le nom d’un auteur de comédies. « Le Mariage de Figaro » se termine ainsi : tout finit par des chansons.`,
};

// Coordonnées prises sur le tracé contrôlé (route.json) : adresses de la Base Adresse Nationale
// projetées sur le tracé (scripts/walks/paris-beaumarchais/_anchors.mjs).
// Contrôle : node scripts/walks/mise-en-espace.mjs paris-beaumarchais
export const anchors = {
  "depart": { label: "Devant le 52 boulevard Beaumarchais", lat: 48.857354, lng: 2.368315 },
  "clotilde": { label: "Rue Clotilde-de-Vaux, à côté du n° 52", lat: 48.857354, lng: 2.368315 },
  "chemin-vert": { label: "Boulevard Beaumarchais, vers la rue du Chemin-Vert", lat: 48.857309, lng: 2.368324 },
  "rempart": { label: "Boulevard Beaumarchais, après la rue du Chemin-Vert", lat: 48.856954, lng: 2.368404 },
  "boulangerie": { label: "28 boulevard Beaumarchais, boulangerie", lat: 48.856027, lng: 2.368673 },
  "wagner": { label: "Rue du Pasteur-Wagner, temple du Foyer de l’Âme", lat: 48.855741, lng: 2.36863 },
  "propriete": { label: "20 boulevard Beaumarchais, ancienne propriété de Beaumarchais", lat: 48.85527, lng: 2.368742 },
  "fete": { label: "10 boulevard Beaumarchais", lat: 48.854897, lng: 2.368832 },
  "traversee": { label: "Bout du boulevard, traversée vers la rue de la Bastille", lat: 48.85432, lng: 2.368972 },
  "canal": { label: "Traversée du boulevard Beaumarchais", lat: 48.854154, lng: 2.368818 },
  "bastille": { label: "Place de la Bastille", lat: 48.853745, lng: 2.368707 },
  "rue-bastille": { label: "Rue de la Bastille", lat: 48.853765, lng: 2.368439 },
  "statue": { label: "Coin de la rue des Tournelles, statue de Beaumarchais", lat: 48.853816, lng: 2.367519 },
  "tournelles": { label: "Rue des Tournelles", lat: 48.853877, lng: 2.367455 },
  "synagogue": { label: "21 bis rue des Tournelles, synagogue", lat: 48.855075, lng: 2.367236 },
  "mansart": { label: "28 rue des Tournelles, hôtel Mansart", lat: 48.855282, lng: 2.367242 },
  "ninon": { label: "Rue des Tournelles, vers la rue du Pas-de-la-Mule", lat: 48.855408, lng: 2.367246 },
  "pas-de-la-mule": { label: "Rue du Pas-de-la-Mule", lat: 48.855768, lng: 2.367257 },
  "place": { label: "Place des Vosges, coin du n° 22", lat: 48.85591, lng: 2.366668 },
  "place-retour": { label: "Place des Vosges, coin du n° 22, début du retour", lat: 48.855902, lng: 2.366665 },
  "ribault": { label: "14 place des Vosges, ancien hôtel de Ribault", lat: 48.855422, lng: 2.366482 },
  "hugo": { label: "6 place des Vosges, Maison de Victor Hugo", lat: 48.854875, lng: 2.36614 },
  "roi": { label: "1 place des Vosges, pavillon du Roi", lat: 48.855011, lng: 2.365382 },
  "carrousel": { label: "Place des Vosges, côté sud", lat: 48.855175, lng: 2.364961 },
  "chaulnes": { label: "9 place des Vosges, hôtel de Chaulnes", lat: 48.855299, lng: 2.36452 },
  "francs-bourgeois": { label: "Place des Vosges, rue des Francs-Bourgeois", lat: 48.856213, lng: 2.364801 },
  "richelieu": { label: "21 place des Vosges, ancien hôtel du cardinal de Richelieu", lat: 48.856403, lng: 2.36501 },
  "reine": { label: "28 place des Vosges, pavillon de la Reine", lat: 48.856315, lng: 2.36554 },
  "bearn": { label: "Rue de Béarn", lat: 48.856357, lng: 2.36573 },
  "caserne": { label: "Rue de Béarn, ancienne caserne des Minimes", lat: 48.856793, lng: 2.365897 },
  "minimes": { label: "Rue des Minimes", lat: 48.857165, lng: 2.366043 },
  "minimes-12": { label: "12 rue des Minimes", lat: 48.857204, lng: 2.365804 },
  "turenne": { label: "Rue de Turenne, fontaine de Joyeuse", lat: 48.857403, lng: 2.364583 },
  "turenne-nom": { label: "Rue de Turenne", lat: 48.857599, lng: 2.364537 },
  "saint-gilles": { label: "Rue Saint-Gilles", lat: 48.858132, lng: 2.36457 },
  "saint-gilles-17": { label: "17 rue Saint-Gilles", lat: 48.858061, lng: 2.364994 },
  "villehardouin": { label: "Rue Saint-Gilles, rue Villehardouin", lat: 48.858022, lng: 2.365611 },
  "danse": { label: "22 rue Saint-Gilles", lat: 48.857973, lng: 2.365903 },
  "tournelles-2": { label: "Rue Saint-Gilles, rue des Tournelles", lat: 48.857854, lng: 2.366633 },
  "retour": { label: "Bout de la rue Saint-Gilles, traversée du boulevard", lat: 48.857633, lng: 2.367593 },
  "fin": { label: "Devant le 52 boulevard Beaumarchais", lat: 48.857362, lng: 2.368276 },
};

export const places = [
  {name: "Départ et arrivée : devant le 52 boulevard Beaumarchais",lat: 48.857354,lng: 2.368315,position: 1},
  {name: "Boulangerie du 28 boulevard Beaumarchais",lat: 48.856027,lng: 2.368673,position: 2},
  {name: "Temple du Foyer de l’Âme",lat: 48.855741,lng: 2.36863,position: 3},
  {name: "Place de la Bastille",lat: 48.853745,lng: 2.368707,position: 4},
  {name: "Statue de Beaumarchais",lat: 48.853816,lng: 2.367519,position: 5},
  {name: "Synagogue de la rue des Tournelles",lat: 48.855075,lng: 2.367236,position: 6},
  {name: "Maison de Victor Hugo",lat: 48.854875,lng: 2.36614,position: 7},
  {name: "Pavillon du Roi",lat: 48.855011,lng: 2.365382,position: 8},
  {name: "Pavillon de la Reine",lat: 48.856315,lng: 2.36554,position: 9},
  {name: "Ancienne caserne des Minimes",lat: 48.856793,lng: 2.365897,position: 10},
  {name: "Fontaine de Joyeuse",lat: 48.857403,lng: 2.364583,position: 11},
  {name: "Rue Saint-Gilles, sur l’emplacement du palais des Tournelles",lat: 48.858132,lng: 2.36457,position: 12},
];

const VOIE = (nom) => ({
  reference: `Ville de Paris, nomenclature des voies, « ${nom} » (jeu de données « Dénominations des emprises des voies actuelles »)`,
  url: "https://opendata.paris.fr/explore/dataset/denominations-emprises-voies-actuelles/",
  license: "ODbL",
});
const PR = (titre, page) => ({
  reference: `Ville de Paris, Parcours Révolution, « ${titre} »`,
  url: `https://parcoursrevolution.paris.fr/fr/points-interet/${page}`,
});
const LAZARE = (article, page) => ({
  reference: `Félix et Louis Lazare, « Dictionnaire administratif et historique des rues de Paris et de ses monuments » (1844), article « ${article} »`,
  url: `https://fr.wikisource.org/wiki/${encodeURIComponent(`Dictionnaire administratif et historique des rues de Paris et de ses monuments/${page ?? article}`.replace(/ /g, "_"))}`,
  license: "Domaine public",
});
const MERIMEE = (nom, ref) => ({
  reference: `Ministère de la Culture, base Mérimée, notice « ${nom} » (${ref})`,
  url: `https://pop.culture.gouv.fr/notice/merimee/${ref}`,
});
const WIKI = (titre) => ({
  reference: `Wikipédia, « ${titre} » (seule source trouvée)`,
  url: `https://fr.wikipedia.org/wiki/${encodeURIComponent(titre.replace(/ /g, "_"))}`,
  license: "CC BY-SA 4.0",
});
const VERIF = {
  reference: "Vérification de l’autrice sur images Google, le 24/11/2026",
  url: "https://www.google.com/maps",
};

export const accessedOn = "2026-11-24";

export const sources = [
  { claim: "Tracé, longueurs, temps de marche, rues suivies et traversées.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org/", license: "ODbL" },
  { claim: "Adresses le long du trajet et côté de la rue ; le 52 boulevard Beaumarchais est dans le 11e, côté pair.", reference: "Base Adresse Nationale", url: "https://adresse.data.gouv.fr/", license: "Licence Ouverte 2.0" },
  { claim: "Boulevard Saint-Antoine renommé boulevard Beaumarchais par décision ministérielle du 22 janvier 1831, à la demande de propriétaires, sans opposition à l’enquête ; Beaumarchais né à Paris le 24 janvier 1732, mort le 19 mai 1799, auteur du Barbier de Séville et du Mariage de Figaro ; achat de la propriété en 1787 (environ 4 000 m², de la rue Daval à la rue Amelot et à la place) ; rachat par la Ville le 28 mai 1818, 508 300 francs, à M. Delarue et à Amélie-Eugénie Caron de Beaumarchais, pour le canal Saint-Martin ; grenier à sel abattu en 1841, terrains vendus en 1842.", ...LAZARE("Beaumarchais (boulevart de)") },
  { claim: "Boulevard Beaumarchais : ancien boulevard Saint-Antoine ; ouverture par arrêt du Conseil du 7 juin 1670 ; 750 m de long, 35 m de large ; 3e, 4e et 11e arrondissements ; hôtel de Beaumarchais à l’angle du boulevard Richard-Lenoir.", ...VOIE("boulevard Beaumarchais") },
  { claim: "Arrêt du conseil de 1673 citant celui du 7 juin 1670 : « nouveau rampart planté d’arbres » de la porte Saint-Antoine à la porte Saint-Martin, avec une rue pavée au pied ; rue du Pas-de-la-Mule : partie construite en 1604 avec la place, dite petite rue Royale ; origine du nom par la pente et le pas de la mule.", ...LAZARE("Pas-de-la-Mule (rue du)") },
  { claim: "Rue du Pas-de-la-Mule : origine incertaine, peut-être un passage étroit ; partie construite en 1604, d’abord rue Royale puis petite rue Royale.", ...VOIE("rue du Pas de la Mule") },
  { claim: "Rue Clotilde-de-Vaux : 23 m, communique par un escalier avec la rue Amelot ; Clotilde de Vaux (1815-1846), inspiratrice d’Auguste Comte et de la religion de l’Humanité.", ...VOIE("rue Clotilde de Vaux") },
  { claim: "Buste de Clotilde de Vaux rue Clotilde-de-Vaux (par Décio Villarès).", ...WIKI("Clotilde de Vaux") },
  { claim: "Buste de Clotilde de Vaux, devanture de la boulangerie du 28, temple vu de biais depuis le boulevard, statue de Beaumarchais au coin de la rue des Tournelles, façade de pierre au 12 rue des Minimes, fontaine de Joyeuse entre le 41 et le 39 rue de Turenne : vus par l’autrice.", ...VERIF },
  { claim: "Rue du Chemin-Vert : chemin sinueux de la Bastille à Ménilmontant vers 1650 ; nom tiré des jardins maraîchers qu’il traversait.", ...VOIE("rue du Chemin Vert") },
  { claim: "28 boulevard Beaumarchais : boulangerie-pâtisserie aménagée vers 1900 (atelier Benoist et Fils), céramiques à fleurs des champs (coquelicots, chardons), toiles peintes fixées sous verre ; devanture et décor protégés en 1984.", ...MERIMEE("Boulangerie", "PA00086525") },
  { claim: "Temple du Foyer de l’Âme, 7 bis rue du Pasteur-Wagner, 1906-1907, inscrit en 2022.", ...MERIMEE("Temple du Foyer de l’âme", "PA75110005") },
  { claim: "Foyer de l’Âme : construit en 1907, dernier grand temple édifié dans Paris ; initiative du pasteur Charles Wagner ; Roosevelt a lu « La vie simple », invitation à Washington, tournée dont les fonds paient le temple ; esthétique des grands magasins ; inscription « Ici on enseigne l’humanité ».", reference: "Musée protestant, notice « Temple protestant du Foyer de l’Âme »", url: "https://museeprotestant.org/notice/temple-protestant-du-foyer-de-lame/" },
  { claim: "Du 2 au 20 boulevard Beaumarchais, un seul propriétaire en 1789 ; plus gros propriétaire du faubourg Saint-Antoine ; terrain acheté en 1787, « folie Beaumarchais » ; fête somptueuse au printemps 1789 ; saccage de la folie Titon de Réveillon fin avril ; Beaumarchais vu comme un auteur qui défend la liberté ; propriété détruite pour le canal Saint-Martin.", ...PR("Beaumarchais : la fortune d’un écrivain", "13-beaumarchais-la-fortune-d-un-ecrivain") },
  { claim: "Boulevard Richard-Lenoir : recouvre le canal Saint-Martin, couverture approuvée par décret du 30 avril 1859.", ...VOIE("boulevard Richard Lenoir") },
  { claim: "Colonne de Juillet : monument commémoratif des trois journées de juillet 1830, inauguré en juillet 1840, surmonté du Génie de la Liberté.", ...MERIMEE("Colonne commémorative dite Colonne de Juillet", "PA00086253") },
  { claim: "Place de la Bastille sur l’emplacement de la forteresse construite en 1369, prise le 14 juillet 1789.", ...VOIE("place de la Bastille") },
  { claim: "Bastille : sept prisonniers libérés le 14 juillet 1789 ; Voltaire et le marquis de Sade y ont été enfermés ; emprisonnement sur lettre de cachet sans juge.", ...PR("La Bastille", "1-la-bastille") },
  { claim: "Démolition commencée le soir du 14 juillet ; Beaumarchais, en voisin, parmi les premiers, jette des pierres dans les fossés en se faisant reconnaître ; statue de Louis Causade (1895), bras croisés, défiant les tyrans ; enrichi pendant la Révolution américaine, peu engagé dans la Révolution française.", ...PR("Beaumarchais, un révolutionnaire de papier ?", "11-beaumarchais-un-revolutionnaire-de-papier") },
  { claim: "Rue Saint-Antoine : statue de Beaumarchais au carrefour avec la rue des Tournelles.", ...VOIE("rue Saint-Antoine") },
  { claim: "Brasserie Bofinger, 3 à 7 rue de la Bastille : façades des deux premiers niveaux et décors intérieurs inscrits.", ...MERIMEE("Brasserie Bofinger", "PA00086249") },
  { claim: "Rue des Tournelles : longeait le palais des Tournelles ; rue Jean-Beausire en 1546.", ...VOIE("rue des Tournelles") },
  { claim: "Rue des Tournelles : Ninon de Lenclos y a longtemps habité et y meurt le 17 octobre 1706, à 91 ans ; son souvenir a rendu la rue plus célèbre que le palais.", ...LAZARE("Tournelles (rue des)") },
  { claim: "Théâtre du Marais ou théâtre Beaumarchais, 11 rue de Sévigné : inauguré le 1er septembre 1791, bâti selon la tradition avec des pierres de la Bastille ; « Tout finit par des canons » crié à une représentation du Mariage de Figaro (Annales patriotiques, 24 décembre 1789).", ...PR("Le Théâtre du Marais ou « théâtre Beaumarchais »", "10-le-theatre-du-marais-ou-nbsp-theatre-beaumarchais-nbsp") },
  { claim: "Synagogue, 21 rue des Tournelles, 1867-1876, architecte Marcellin Varcollier ; classée en 1987 avec l’hôtel de Ribault, 14 place des Vosges.", ...MERIMEE("Synagogue", "PA00086478") },
  { claim: "Synagogue consacrée en 1876.", ...WIKI("Synagogue des Tournelles") },
  { claim: "Hôtel Mansart, 28 rue des Tournelles, classé avec son jardin en 1943.", ...MERIMEE("Hôtel Mansart", "PA00086302") },
  { claim: "Palais des Tournelles : hôtel rebâti vers 1390 par le chancelier Pierre d’Orgemont ; vendu en 1402 au duc de Berry, frère de Charles V ; puis au roi Charles VI ; le duc de Bedford, régent pour le roi d’Angleterre, l’agrandit, galerie des Courges (1432) ; retour de Charles VII grâce à Jeanne d’Arc ; douze galeries, deux parcs, sept jardins ; danse macabre devant le duc Charles d’Orléans le 23 août 1451 ; mort de Louis XII le 1er janvier 1515 et crieurs ; Henri II, fêtes et tournois, joute contre le comte de Montgomery, capitaine de la garde écossaise, éclat de lance à travers la visière, mort aux Tournelles en juillet 1559 ; lettres patentes du 28 janvier 1563 (Charles IX, avis de la reine mère) pour la vente du palais, argent destiné au Louvre ; marché aux chevaux ; lettres patentes de juillet 1605 : place bâtie des quatre côtés, manufactures de draps de soie, promenoir, pavillons de pierre et de brique en arcades avec galeries et boutiques, même symétrie, nom de place Royale ; carrousel de 1612 pour la paix avec l’Espagne (Chevaliers du Soleil, du Lys, Nymphes, Romains, machines, géants, éléphants, monstre marin, mille chevaux, quatre-vingt mille spectateurs, course de la bague, feu à deux maisons) ; statue équestre de Louis XIII posée par Richelieu le 27 novembre 1639 ; nom de place des Vosges (département le plus avancé dans ses contributions, lettre de Lucien Bonaparte) ; rétablissement de la statue prescrit en 1816.", ...LAZARE("Royale (place)") },
  { claim: "Date habituelle de la mort d’Henri II : 10 juillet 1559 (Lazare écrit le 15) ; le texte dit seulement « en juillet 1559 ».", ...WIKI("Henri II (roi de France)") },
  { claim: "Place des Vosges : place Royale à l’origine, place des Fédérés (1792), de l’Indivisibilité (1793), des Vosges (an VIII) ; jardin public créé en 1866 ; 140 m de côté ; galeries sous arcades ouvertes au public ; square Louis XIII.", ...VOIE("place des Vosges") },
  { claim: "Statue de Louis XIII renversée par des sans-culottes au lendemain du 10 août 1792 ; nom de place des Vosges en 1800, les Vosgiens premiers à s’acquitter des impôts.", ...PR("Une place royale sous la Révolution", "15-une-place-royale-sous-la-revolution") },
  { claim: "Victor Hugo locataire d’un appartement au deuxième étage de l’hôtel de Rohan-Guéménée, 6 place des Vosges, de 1832 à 1848 ; musée ouvert en 1903 ; musée de la Ville de Paris.", ...WIKI("Maison de Victor Hugo") },
  { claim: "Pavillon du Roi, 1 place des Vosges : façades, toitures, galerie et passage sous le pavillon classés.", ...MERIMEE("Pavillon du Roi", "PA00086473") },
  { claim: "Pavillon de la Reine, 28 place des Vosges : façades, toitures et passage voûté sous le pavillon classés.", ...MERIMEE("Ancien hôtel d’Espinoy et pavillon de la Reine", "PA00086131") },
  { claim: "Ancien hôtel du Cardinal de Richelieu, 21 place des Vosges.", ...MERIMEE("Ancien hôtel du Cardinal de Richelieu", "PA00086123") },
  { claim: "Rue des Francs-Bourgeois : maison d’aumône pour des bourgeois francs d’impôts du fait de leur pauvreté.", ...VOIE("rue des Francs Bourgeois") },
  { claim: "Rue de Béarn : en l’honneur d’Henri IV le Béarnais ; anciens noms : rue du Pavillon du Roi, du Parc des Tournelles, du Parc Royal, de la Chaussée des Minimes, rue des Fédérés en 1792.", ...VOIE("rue de Béarn") },
  { claim: "Caserne des Minimes : couvent puis caserne de gendarmerie de la Révolution à nos jours ; église vendue pendant la Révolution et démolie en 1798 ; 70 logements sociaux, premiers locataires en août 2020 ; crèche, ateliers d’artisans, jardin public ; nom d’Arnaud Beltrame.", reference: "Ville de Paris, « Caserne des Minimes, des logements sociaux au cœur du Marais » (mise à jour le 12/06/2025)", url: "https://www.paris.fr/pages/caserne-des-minimes-des-logements-sociaux-au-coeur-du-marais-8231" },
  { claim: "Allée Arnaud-Beltrame : officier de gendarmerie qui s’est substitué à une otage lors de l’attaque terroriste du 23 mars 2018 à Trèbes, mort de ses blessures.", ...VOIE("allée Arnaud Beltrame") },
  { claim: "Ordre des Minimes fondé en 1436 en Calabre par François de Paule, « les plus petits, les plus humbles des hommes » ; achat d’une partie des jardins des Tournelles le 27 octobre 1609 ; Marie de Médicis fondatrice, rembourse le terrain, première pierre de l’église en son nom ; église dédiée le 29 août 1670 ; portail de François Mansart ; couvent supprimé en 1790 ; caserne achetée par la Ville le 30 octobre 1823.", ...LAZARE("Minimes (caserne des)") },
  { claim: "12 rue des Minimes : façade, vestige de l’ancienne église des Minimes, inscrite en 1925.", ...MERIMEE("Maison", "PA00086222") },
  { claim: "Rue des Minimes ouverte en 1607, nom tiré de l’ancien couvent des Minimes.", ...VOIE("rue des Minimes") },
  { claim: "Fontaine publique dite de Joyeuse, 41 rue de Turenne, XVIIe siècle, inscrite en 1925.", ...MERIMEE("Fontaine publique dite de Joyeuse", "PA00086115") },
  { claim: "Rue de Turenne : maréchal de Turenne (1611-1675), son hôtel dans la rue ; partie ruelle des Égouts (1590), rue de l’Égout-Couvert ; nom de Turenne le 14 vendémiaire an IX.", ...VOIE("rue de Turenne") },
  { claim: "Rue Saint-Gilles : ouverte vers 1640 sur l’emplacement du palais des Tournelles.", ...VOIE("rue Saint-Gilles") },
  { claim: "Rue Neuve-Saint-Gilles percée en 1640 sur l’emplacement du palais des Tournelles ; nom tiré d’une statue de saint Gilles placée à l’une de ses extrémités.", ...LAZARE("Gilles (rue Neuve-Saint-)") },
  { claim: "Rue Villehardouin : Geoffroi de Villehardouin, chroniqueur.", ...VOIE("rue Villehardouin") },
  { claim: "Hôtel Delisle-Mansart, 22 rue Saint-Gilles, 1er quart du XVIIIe siècle : façade du bâtiment au fond de la cour inscrite.", ...MERIMEE("Hôtel Delisle-Mansart", "PA00086128") },
];
