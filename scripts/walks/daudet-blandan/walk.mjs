// Balade : de la rue Alphonse-Daudet au parc Blandan, par les noms de rues.
// Version 3 (26 octobre 2026) : ordre revu après la marche test de l’autrice (propositions.md).
// Version 2 : réécrite selon docs/charte-ecriture.md (ton « conteuse », écrit pour l'oreille,
// une ou deux dates par histoire, accroche / récit / sens / transition, calage sur la marche).
//
// Aller et retour par des chemins différents (route-aller.json, route-retour.json ;
// route.json = les deux mis bout à bout pour la carte).
//   aller  ~1,1 km, 15 min : Daudet, Rachais, Grande Rue de la Guillotière, Victorien-Sardou, parc
//   parc   5 à 10 min
//   retour ~1,3 km, 17 min : parc, rue du Repos, rue de la Madeleine, place Saint-Louis, rue de Créqui
//            (texte volontairement plus court que la marche : choix de l’autrice, retour « plus libre »)
// Une ligne commençant par "## " devient un intertitre. Chaque fait est rattaché à une source.

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";

export const walk = {
  slug: "daudet-blandan",
  title: "De la rue Alphonse-Daudet au parc Blandan : qui sont les noms des rues ?",
  neighborhood: "Lyon 7e",
  // Aller 1,1 km (15 min) + parc (~8 min) + retour 1,3 km (17 min).
  durationMinutes: 40,
  distanceMeters: 2400,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons, notamment sur la Grande Rue de la Guillotière et la rue Garibaldi. Dans le parc, les allées sont partagées avec les promeneurs et les enfants.",
  thingsToSpot: [
    "Les plaques de rues : beaucoup portent, sous le nom, une ligne qui dit qui était la personne",
    "La synagogue Neveh Chalom, à l’angle de la rue Rachais et de la rue Duguesclin",
    "L’ancienne usine au toit en dents de scie (enseignes DRD et SLSS), au 120 Grande Rue de la Guillotière",
    "L’école Jean-Pierre-Veyet, au numéro 128",
    "L’école Julie-Victoire-Daubié, près de l’entrée du parc",
    "Le long bâtiment de l’ancienne caserne et le château de la Motte, dans le parc",
    "La plaque du 99e régiment d’infanterie, au retour, près du parc",
    "La façade et les quatre statues de l’église Notre-Dame-Saint-Louis",
  ],
  intro: `## Rue Alphonse-Daudet

{arrêt} Avant de partir, levez les yeux vers la plaque, au coin de la rue. Un nom. Parfois, en dessous, une petite ligne qui dit qui c’était. On passe devant tous les jours sans la voir. Et pourtant, derrière chaque plaque, il y a une histoire : un jour, des gens se sont réunis, ont discuté, et ont décidé qu’on se souviendrait de quelqu’un. Je vous emmène à la rencontre de ces voisins dont on dit le nom sans les connaître. Certains sont célèbres. D’autres, plus personne ne sait qui ils étaient.

{reprise} Mettez-vous en route dans la rue Alphonse-Daudet. Elle est courte : vous aurez juste le temps d’entendre son histoire.

Imaginez un jeune garçon. Nous sommes en 1849, et sa famille s’installe à Lyon. Il est né à Nîmes, neuf ans plus tôt. Il s’appelle Alphonse. Il entre en sixième au lycée Ampère.

Lyon, pour lui, ce ne sera pas une partie de plaisir. Quelques années plus tard, les affaires de son père font faillite. Adieu le baccalauréat : Alphonse doit renoncer à ses études.

Ce garçon deviendra écrivain. Et il n’oubliera pas ces années. Il les raconte dans un roman, « Le Petit Chose ». Le héros, Daniel, quitte le Midi avec sa famille ruinée. Il parle de son « exil à Lyon ». Au collège, un professeur l’appelle « le petit Chose ». Le surnom lui colle à la peau. Il donnera son titre au livre.

Le petit Chose, c’est donc un peu Alphonse Daudet lui-même, enfant, à Lyon. Plus tard viendront les livres qui l’ont rendu célèbre : les « Lettres de mon moulin », « Tartarin de Tarascon ». Alors, quand vous lirez « rue Alphonse-Daudet », pensez au petit Chose et à son « exil à Lyon ».

{@synagogue}{arrêt} Au bout de la rue, arrêtez-vous au croisement. Le bâtiment à l’angle, c’est une synagogue : la synagogue Neveh Chalom. Elle appartient à la communauté juive séfarade. Selon un guide du patrimoine juif européen, cette communauté a été fondée au début du vingtième siècle par des Juifs venus de Grèce et de Turquie. Le bâtiment que vous voyez est plus récent : ses plans datent de la fin des années soixante-dix.

Ce n’est pas un hasard si elle est ici. La Guillotière a toujours été un quartier d’arrivées. Des Italiens au dix-neuvième siècle. Puis des familles venues du Maghreb, de Turquie, d’Asie, d’Afrique. Chaque vague a laissé sa trace dans le paysage.

{@rue-duguesclin} La grande rue qui se termine ici, c’est la rue Duguesclin : près de trois kilomètres, l’une des plus longues de Lyon. Elle porte le nom de Bertrand du Guesclin, un chevalier breton du Moyen Âge, chef des armées du roi pendant la guerre de Cent Ans. Un chroniqueur de l’époque le décrivait enfant comme « l’enfant le plus laid qu’il y eût de Rennes à Dinan ». Cela ne l’a pas empêché de devenir connétable de France.

## Rue Rachais

{@rue-rachais}{reprise} Tournez maintenant à droite, et levez les yeux vers la plaque. Ce nom-là est une énigme : aucune des sources consultées pour cette balade ne dit qui il était. La rue, elle, est ancienne : c’était un chemin qui menait au château de la Buire, et ce bout de rue figure déjà sur un plan de 1700. Une rue peut garder un nom dont plus personne ne connaît l’histoire. Gardez cette idée en tête : elle reviendra.

Avancez jusqu’au bout de la rue. Au croisement, ne tournez pas tout de suite : un grand bâtiment vous attend.

## Grande Rue de la Guillotière

{@usine-drd}{arrêt} Arrêtez-vous devant le grand bâtiment d’angle, au numéro 120. Il occupe tout le pâté de maisons. Sur les portes, des enseignes : DRD, SLSS. Ce sont des entreprises de transport et de sécurité.

Mais levez les yeux vers le toit. Il est en dents de scie. Chaque dent porte une pente vitrée. On appelle ça des « sheds ». C’est la signature d’une usine : la lumière du jour entre dans l’atelier, sans le soleil direct. ${PAUSE}

Ici, en 1920, une maison de commerce des métaux, Descours et Cabaud, construit une usine. Cette maison a une longue histoire. Elle descend d’une entreprise fondée avant la Révolution, en 1782.

La rue qui borde l’usine, de l’autre côté, s’appelle rue Clair-Tisseur. Clair Tisseur était un architecte lyonnais. Il était aussi écrivain. Sous un pseudonyme amusant, Nizier du Puitspelu, il a écrit un dictionnaire du parler lyonnais, « Le Littré de la Grand’Côte ». Un architecte qui collectionnait les mots de sa ville : joli voisin pour une usine.

{@grande-rue}{reprise} Tournez maintenant à gauche dans la Grande Rue. Elle est très ancienne. Elle prend sa forme au seizième siècle, quand un nouveau pont est construit sur le Rhône. Pendant des siècles, c’est la route qui part vers Grenoble.

Mais elle n’a pas toujours porté un seul nom. Elle était découpée en morceaux. Ici, la rue de la Croix. Plus loin, la rue d’Ossaris. Et la route menait à une place, la place de la Croix. Un jour d’été 1854, le conseil municipal décide de tout réunir sous un seul nom : la Grande Rue de la Guillotière. Vous le voyez : les noms de rues ne tombent pas du ciel. On les vote.

{@ecole-veyet}{arrêt} Juste après l’usine, au numéro 128, voici une école. Arrêtez-vous un instant devant sa façade. Un nom y est inscrit : Jean-Pierre Veyet.

Ni ministre, ni écrivain, ni général. Un instituteur. Il naît en Isère, dans un petit village, Bizonnes. À vingt ans, il entre à l’École normale, là où l’on forme les instituteurs. Il a vingt-six ans quand on lui confie la direction de cette école, ici, dans la Grande Rue. Il la dirige pendant des décennies, pour les enfants de ce quartier populaire.

Son travail est remarqué. Il reçoit des médailles, les palmes académiques. Et un jour, la Légion d’honneur. Selon les Archives municipales de Lyon, c’est le seul instituteur lyonnais à l’avoir reçue.

Il meurt pendant l’été 1918. Quelques mois plus tard, le maire de Lyon, Édouard Herriot, propose de donner son nom à l’école. Il dit de lui qu’il représente « l’époque héroïque de l’école républicaine ». Le conseil municipal vote.

Voilà comment un nom arrive sur une façade : quelqu’un propose, une assemblée décide. Et voilà comment il se perd : un siècle plus tard, qui se souvient de Monsieur Veyet ? Vous, maintenant.

{@rue-kergomard}{reprise} Repartez. Tout de suite sur votre droite, voici la rue Pauline-Kergomard. Sur sa plaque, une mention : « pionnière de l’école maternelle en France ». À son époque, les tout-petits sont accueillis dans des « salles d’asile ». Pauline Kergomard est chargée de les inspecter. Quand elles deviennent les écoles maternelles, en 1881, on la nomme inspectrice générale. Elle le restera plus de trente-cinq ans. Un instituteur, une inspectrice des maternelles, côte à côte : décidément, ce bout de quartier parle d’école.

{@rue-andre-philip}{arrêt} Au carrefour suivant, arrêtez-vous un instant. Deux plaques s’y font face, de part et d’autre de la Grande Rue. À gauche : rue André-Philip. André Philip était professeur de droit à Lyon, et député du Rhône. Le 10 juillet 1940, le Parlement vote les pleins pouvoirs au maréchal Pétain. André Philip fait partie de ceux qui refusent. Deux ans plus tard, il rejoint le général de Gaulle à Londres. Après la guerre, il préside la commission qui prépare la Constitution de 1946. Sa rue porte son nom depuis 1980 : les noms de rues continuent de changer, aujourd’hui encore.

{@rue-tourville} À droite : rue Tourville. Changement d’univers : Tourville était un amiral du roi Louis XIV. On raconte qu’il fut présenté à l’ordre de Saint-Jean de Jérusalem à l’âge de quatre ans. Adulte, il remporte en 1690 une grande victoire navale contre les flottes anglaise et hollandaise. Deux ans plus tard, il perd la bataille de la Hougue. Une rue pour un marin, loin de la mer : les noms de rues aiment les héros.

{@place-stalingrad}{reprise} Repartez. Sur votre gauche, de l’autre côté de la Grande Rue, la place Stalingrad. Elle a eu plusieurs vies, et plusieurs noms. D’abord place de la Croix : c’est là que menait la vieille route. Puis place du Marché aux grains et aux fourrages. Puis place Victorien-Sardou. Et enfin, place Stalingrad. Quatre noms pour une seule place.

{@rue-abbe-boisard} Puis vient la rue de l’Abbé-Boisard. Ce nom-là appartient au quartier. Louis Boisard était un prêtre. En 1882, ici, à la Guillotière, il fonde des ateliers d’apprentissage : des lieux où les jeunes du quartier apprennent un métier. Il les dirige jusqu’à sa mort, plus de cinquante ans plus tard. Avant de porter son nom, cette rue s’appelait rue de Crémieu. Un instituteur, une inspectrice des maternelles, un prêtre qui forme des apprentis : et ce n’est pas fini.

{@rue-garibaldi-aller} Attention : vous allez traverser la rue Garibaldi, très passante. Prenez le passage piéton. Garibaldi, c’est le héros de l’unité italienne. Né à Nice, il s’est aussi battu pour la France, en 1870.

## Rue Victorien-Sardou

{@rue-sardou} Un peu plus loin, prenez légèrement à droite la rue Victorien-Sardou. Vous vous souvenez de la place Stalingrad, qui s’est appelée place Victorien-Sardou ? Ce nom, vous le retrouvez ici. Qui était-il ? Un auteur de théâtre, très célèbre en son temps, élu à l’Académie française. Son plus grand succès, vous le connaissez peut-être sans le savoir : « La Tosca ». Le compositeur Giacomo Puccini en a tiré un opéra, « Tosca ». Une pièce oubliée, un opéra resté célèbre.

Victorien Sardou avait aussi une passion étonnante. À la fin des années 1850, il se prend de fièvre pour les tables tournantes. Il fait même participer l’impératrice Eugénie à des séances où l’on cherche à parler aux esprits. Puis il se découvre « médium dessinateur » : il grave des images qui représenteraient, dit-il, les demeures de Mozart… sur la planète Jupiter. L’expérience dure quelques mois. Les esprits, raconte-t-il, lui auraient donné une dernière réponse : « Tu es convaincu. Maintenant, tu as mieux à faire. » Il est retourné au théâtre.

{@rue-domer} Prudence : vous traversez la rue Domer. Qui était Domer ? Là encore, aucune des sources consultées ne le dit. Deuxième énigme de la balade : une plaque, un nom, et pas la moindre trace de son histoire.

{@ruelle-grand-casernement} Un peu plus loin, une petite ruelle croise votre chemin. Elle porte un nom étonnant : la ruelle du Grand-Casernement. Ce nom-là ne désigne pas une personne. Il évoque un bâtiment : le très long casernement que vous verrez tout à l’heure dans le parc. Le parc s’annonce déjà dans les noms des rues : continuez tout droit, vous y êtes presque.

## Esplanade Sardou, vers le parc

{@ecole-daubie} En approchant du parc, cherchez l’école qui porte le nom de Julie-Victoire Daubié : elle fait face à l’entrée du parc. Son histoire se passe en partie à Lyon.

Au milieu du dix-neuvième siècle, aucune femme n’a jamais obtenu le baccalauréat en France. Julie-Victoire Daubié, née dans les Vosges, décide de tenter sa chance. Elle s’inscrit aux épreuves à la faculté des lettres de Lyon. En août 1861, elle réussit. Elle devient la première bachelière de France.

Ce n’est pas tout. Deux ans plus tôt, l’Académie de Lyon avait déjà récompensé un essai qu’elle avait écrit sur la condition des femmes pauvres. Et dix ans plus tard, elle devient la première femme licenciée ès lettres.

Un instituteur, une inspectrice des maternelles, la première bachelière : sur votre chemin, trois noms d’école, trois façons d’ouvrir le savoir à toutes et à tous.

{@entree-parc} Continuez jusqu’à l’école : juste en face, c’est l’entrée du parc Blandan. Entrez, et avancez vers son cœur, sur les hauteurs.

{@rue-docteur-crestin} Tout près de l’entrée, le long du parc, passe la rue du Docteur-Crestin. Melchior Crestin était un médecin lyonnais, et un républicain. Le 4 septembre 1870, la République est proclamée. Ce jour-là, il devient le premier maire de la Guillotière. Gardez cette date en tête : vous la retrouverez dans le parc, au cœur d’une autre histoire.

Ce que vous voyez autour de vous n’a pas été dessiné au hasard. Le parc a été conçu par une agence de paysagistes, l’agence Base. Leur idée : garder la trace de la vie militaire du lieu. Chaque partie du parc correspond à une ancienne fonction.

Les anciens fossés, les douves, avaient été comblés avec le temps. Le projet prévoyait de les recreuser d’un mètre cinquante, pour en faire une grande pelouse. L’ancienne place d’armes, où les soldats se rassemblaient, est devenue une immense place ouverte. Un des paysagistes l’appelait « trois hectares de vide ». Et les remparts ont été gardés : ils découpent le parc en espaces.

Un détail étonnant : pendant les travaux, les paysagistes ont trouvé des grenades cachées dans les casemates, ces abris voûtés creusés dans les fortifications.

Le site reste militaire très longtemps. En 2007, la communauté urbaine, le Grand Lyon, l’achète pour quinze millions d’euros. En attendant le parc, les lieux accueillent des étudiants de l’université, une école de jeux vidéo, des logements du Crous. En 2009, des archéologues fouillent le sol. Et en septembre 2013, pendant les Journées du patrimoine, le parc ouvre, pour un coût de près de soixante-neuf millions d’euros.

Le parc ne s’est pas fait en une fois. Une première partie ouvre en 2013. La partie centrale suit l’année suivante. Le secteur nord, autour de l’ancien fort, ouvre en 2019. Et les travaux sur le vieux fort se poursuivent encore. Le parc compte aujourd’hui dix-sept hectares : c’est le troisième plus grand parc de Lyon, après le parc de la Tête d’Or et le parc Henry-Chabert.

Montez jusqu’à son cœur. Là, on prend le temps de regarder.`,
  tour: `## Au cœur du parc

Vous êtes au cœur d’une ancienne forteresse. Prenez le temps de regarder autour de vous.

Pourquoi un fort ici ? Remontons en 1830. Une révolution vient de chasser les Bourbons du trône. Le nouveau pouvoir craint une guerre. L’Autriche, alliée des Bourbons, n’est pas loin des frontières de l’est. Lyon doit être défendue. On décide de l’entourer d’une ceinture de forts.

Le chantier commence en 1831. Il fait travailler près de vingt mille personnes, des chômeurs pour la plupart. C’est aussi un moyen d’éviter une révolte sociale : on donne du travail à la population. Ce fort-ci, le fort La Motte, est ajouté au projet un an plus tard. Il faudra plus de vingt ans pour l’achever. Comme le fort Montluc, un peu plus au nord, il fait partie de ce qu’on appelle la première ceinture de Lyon.

Cherchez maintenant des yeux le très long bâtiment. Deux cent trente mètres. C’est lui, le « grand casernement » de la ruelle que vous avez croisée. À sa construction, c’était le plus long casernement de France. Une trentaine d’années après les débuts du chantier, la caserne peut loger près de mille deux cents hommes.

Plus tard, une nouvelle ceinture de forts est construite, plus loin de la ville. Celui-ci perd alors son rôle de défense. Il devient une grande caserne, capable d’accueillir plus de deux mille cinq cents soldats. Aujourd’hui, ce bâtiment héberge des étudiants. Là où dormaient des soldats, on révise ses examens.

Une scène, maintenant. Le 4 septembre 1870, pendant les événements que l’on appelle la Commune de Lyon, des gardes nationaux venus des quartiers ouvriers s’emparent du fort. La forteresse construite pour défendre la ville est prise par ses propres habitants.

Tournez-vous à présent vers un bâtiment qui ne ressemble à aucun autre : le château de la Motte. Il est bien plus vieux que le fort. Il domine le quartier depuis le quinzième siècle. Il est bâti en pisé, c’est-à-dire en terre tassée, un matériau traditionnel de la région lyonnaise. Son nom vient de la butte sur laquelle il est construit : une « motte ». Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.

On le trouve mentionné pour la première fois en 1476. Son seigneur s’appelle alors Jean de Villeneuve. Plus tard, le château change de mains. Des religieuses s’y installent. À la Révolution, il est saisi et devient bien national. On raconte que de grands personnages s’y sont arrêtés, comme Marie de Médicis, l’épouse du roi Henri IV. Les sources ne sont pas toutes d’accord sur les détails : prenez cette histoire comme une tradition.

Quand on construit le fort, on ne détruit pas le château. On le garde au centre, et on y loge les officiers. Il est protégé au titre des monuments historiques depuis 1983.

Mais un vieux château en terre est fragile. En 2022, son toit s’est effondré. Un projet de restauration est en cours. Le château doit devenir un lieu de réception, et l’ancien magasin d’armes, construit à côté au dix-neuvième siècle, un hôtel. L’ouverture est annoncée pour 2027.

Et le nom du parc ? En 1942, pour le centenaire de sa mort, le fort prend le nom du sergent Blandan. Jean-Pierre-Hippolyte Blandan est né à Lyon. Engagé à dix-huit ans, il part pour la conquête de l’Algérie. En avril 1842, son petit détachement escorte le courrier entre Boufarik et Béni Méred. Environ trois cents cavaliers les attaquent. Blandan est mortellement blessé. Quand les renforts arrivent, il ne reste que cinq hommes debout.

Ce nom est donc celui d’un soldat de la conquête coloniale, choisi pendant la Seconde Guerre mondiale. Un nom de lieu dit aussi quelque chose de l’époque qui l’a choisi.

Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.

Un château du Moyen Âge finissant, un fort du dix-neuvième siècle, une caserne, des étudiants, des enfants qui jouent sur les anciens remparts : peu d’endroits de Lyon racontent autant d’époques à la fois.`,
  anecdotes: `## Vers la sortie, côté rue du Repos

Pour le retour, on prend un autre chemin. Il sera plus léger que l’aller : entre deux histoires, laissez-vous le temps de regarder le quartier à votre rythme. Dirigez-vous vers la sortie, du côté de la rue du Repos.

Pendant que vous traversez le parc, regardez encore comment il est construit. Son concepteur, Franck Poirier, le résumait ainsi : la moitié du parc en espaces ouverts, l’autre moitié en espaces fermés. Les remparts servent d’écrans entre les différents espaces. Le projet prévoyait même un mur de jeux pour les enfants, baptisé « la Vague des remparts ». Et les esplanades portent, elles aussi, des noms : l’esplanade Blandan, l’esplanade du Repos.

Mettez maintenant l’audio sur pause, et marchez jusqu’à la sortie du parc, côté rue du Repos. Reprenez l’écoute en y arrivant.

{@plaque-99e}{attendre}{arrêt} Près de la sortie, cherchez une plaque, et arrêtez-vous devant. Elle rappelle qu’en août 1914, le 99e régiment d’infanterie, en garnison ici, est parti pour le front. Elle a été posée en 2014, cent ans plus tard. ${PAUSE}

Racontons ce départ. La mobilisation générale commence début août 1914. Le 6 août, les soldats du 99e montent dans des trains, à Lyon et à Vienne. Le lendemain, ils sont à Épinal, dans les Vosges, près de la frontière.

Les premiers combats arrivent très vite. Le 24 août, un des lieutenants-colonels du régiment, Martinet, est tué à Schirmeck. Un mois plus tard, un autre lieutenant-colonel, Arbey, est tué à son tour, à Herleville.

Pendant toute la guerre, le régiment est de toutes les grandes batailles : la Champagne, Verdun, l’Aisne, l’Argonne. La guerre durera plus de quatre ans.

Après la guerre, le régiment revient à Lyon. Son histoire continue, au rythme de celle du pays. Dans les années vingt, il devient un régiment d’infanterie alpine. En 1940, après la défaite, il est dissous. À la fin de 1944, il renaît, formé surtout de résistants de l’Ain et du Jura. Bien plus tard, ses soldats partent en mission au Liban, puis en Bosnie. Le régiment est finalement dissous en 1997. La caserne que vous quittez a vu partir tout un régiment. La plaque est là pour qu’on ne l’oublie pas.

{@rue-camille-roy}{reprise} Sortez du parc. Vous passez près de la rue Camille-Roy. Qui était Camille Roy ? Aucune des sources consultées ne le dit. Troisième énigme. Une balade sur les noms de rues, c’est aussi ça : apprendre que beaucoup de noms ont perdu leur histoire.

{@ruelle-grand-casernement-retour} Puis vous repassez devant la ruelle du Grand-Casernement, que vous avez croisée à l’aller. Maintenant, vous savez à quel bâtiment elle doit son nom.

## Rue du Repos

{@rue-du-repos} Vous voici rue du Repos. Drôle de nom pour une rue. Le « repos », dans les noms de rues, c’est souvent une façon pudique de parler de la mort. Ces rues se trouvent en général près d’un cimetière.

Ici, justement, se trouve tout près l’ancien cimetière de la Guillotière. Il ouvre en 1822. C’est l’un des plus anciens cimetières de Lyon. Son entrée principale était sur cette rue. Aujourd’hui, ce n’est plus qu’une porte secondaire : on entre par le boulevard des Tchécoslovaques.

{@rue-garibaldi} Continuez tout droit. Vous allez traverser la rue Garibaldi : prenez le passage piéton. Garibaldi, le héros de l’unité italienne. Né à Nice, il s’est aussi battu pour la France, en 1870.

Sur la rue Garibaldi, au numéro 339, se trouvait le siège des ateliers d’apprentissage de l’abbé Boisard, dont vous avez croisé la rue à l’aller. Ils s’y installent en 1919, avec des ateliers, des bureaux, des entrepôts et une chapelle. Le bâtiment a disparu depuis.

Et sous vos pieds, ou presque, une autre couche d’histoire. Sous l’immeuble du numéro 360 de la rue Garibaldi, tout près, se trouvait un cimetière encore plus ancien : celui des hôpitaux de Lyon. On y enterre les morts des hôpitaux à partir de 1696, et pendant plus d’un siècle et demi. Il était situé entre le château de la Motte, que vous venez de voir, et une ancienne maladrerie, la Madeleine. Et la rue du Repos le séparait du fort.

Revenons au cimetière de la Guillotière. Qui repose là ? Des familles lyonnaises. Par exemple, la famille Babolat. Ce nom vous dit peut-être quelque chose, si vous jouez au tennis. En 1875, à Lyon, Pierre Babolat fabrique les premiers cordages de raquettes de tennis, en boyau naturel. Avant cela, son entreprise travaillait les boyaux de mouton : pour les saucisses, pour les cordes des instruments de musique, pour les fils des chirurgiens. Une marque connue dans le monde entier est née d’un atelier lyonnais.

Un autre nom, dans ce cimetière, nous ramène à la Seconde Guerre mondiale : le docteur Dugoujon. C’est dans sa maison, à Caluire, que Jean Moulin, le représentant du général de Gaulle, est arrêté avec d’autres résistants, en juin 1943. Il sera ensuite enfermé à la prison de Montluc, non loin d’ici.

Deux cimetières, une rue du Repos : le nom de la rue n’est pas si étrange, finalement.

Mettez l’audio sur pause, et suivez la rue du Repos jusqu’au bout. Reprenez l’écoute en arrivant dans la rue de la Madeleine.

## Rue de la Madeleine

{@rue-madeleine}{attendre} Prenez légèrement à droite : vous voici rue de la Madeleine. Ce nom vient de très loin. Au Moyen Âge, une léproserie portait ce nom : la Madeleine. Une chronologie de l’histoire de Lyon la mentionne dès le douzième siècle.

Une léproserie, qu’on appelait aussi une maladrerie, c’est un lieu où l’on isolait les malades de la lèpre. À cette époque, Lyon compte une douzaine d’hôpitaux et de maladreries, pour environ deux cents lits en tout. Pas plus.

Le plus célèbre de ces hôpitaux naît lui aussi tout près d’ici, au bout du pont sur le Rhône, à la fin du douzième siècle. On l’appelle alors l’aumônerie du Saint-Esprit du Pont-du-Rhône. Des siècles plus tard, il deviendra l’Hôtel-Dieu. Le pont, l’hôpital, la léproserie, le cimetière des hôpitaux : toute une géographie du soin et de la mort s’est dessinée autour de ce passage sur le fleuve.

{@college-saint-louis} Vous croisez la rue du Béguin. Tout près, se trouve le collège Saint-Louis de la Guillotière. C’est un établissement jésuite. Les jésuites, ce sont les membres de la Compagnie de Jésus, un ordre religieux fondé par Ignace de Loyola au seizième siècle. Très vite, l’enseignement devient leur grande affaire : à la fin du seizième siècle, c’est leur activité principale. Chassés de France, puis supprimés par le pape au dix-huitième siècle, ils reviennent au début du dix-neuvième. Aujourd’hui, être une école jésuite, c’est être placée sous la responsabilité de cet ordre et partager une pédagogie inspirée de saint Ignace. Le collège Saint-Louis fait partie d’un réseau de quinze établissements en France.

La Madeleine, elle, se trouvait ici, à la Guillotière : de l’autre côté du Rhône, en dehors de la ville. Car pendant des siècles, la Guillotière n’est pas Lyon. Elle ne sera rattachée à la ville qu’en 1852.

Attention à une confusion. Il existait aussi à Lyon une chapelle de la Madeleine, rattachée à la paroisse d’Ainay, sans aucun rapport avec la maladrerie. Les noms se ressemblent. Les histoires, non.

Pensez-y en marchant : cette rue toute simple garde la mémoire d’un lieu disparu depuis des siècles. Et de malades que l’on tenait à l’écart. La léproserie, puis le cimetière des hôpitaux : ce coin de la Guillotière, en dehors de la ville, a longtemps accueilli les malades et les morts.

Mettez l’audio sur pause, et continuez la rue de la Madeleine jusqu’à l’église, presque au bout, juste avant la Grande Rue. Reprenez l’écoute devant sa façade.

## Place Saint-Louis

{@eglise-saint-louis}{attendre}{arrêt} Vous voici devant l’église Notre-Dame-Saint-Louis. Elle est construite au milieu du dix-neuvième siècle par l’architecte Christophe Crépet. Regardez la façade : deux étages, une porte centrale en arc, encadrée de pilastres, et un fronton triangulaire surmonté d’une croix. Sa seule décoration, ce sont les statues des quatre évangélistes, dans les niches. Le clocher, lui, se dresse sur le côté. ${PAUSE}

Pourquoi ce double nom ? L’église remplace une chapelle devenue trop petite pour un quartier très peuplé : celle des Franciscains, dédiée à saint Louis. Et la paroisse de la Guillotière, elle, remonte au dix-septième siècle, avec une chapelle dédiée à Notre-Dame de Grâce. Notre-Dame et saint Louis : l’église et la place gardent les deux.

## Rue de Créqui

{@rue-crequi}{reprise} Traversez la Grande Rue au passage piéton : en face, c’est la dernière rue, la rue de Créqui. Elle aussi a changé de nom. En 1848, elle s’appelle rue de la Concorde. Sa partie sud, celle où vous êtes, porte quelques années le nom de rue des Martyrs. Puis, en 1878, elle devient la rue de Créqui, en hommage à une famille noble, et en particulier à Charles de Créquy, lieutenant général du Dauphiné au dix-septième siècle. Concorde, Martyrs, Créqui : trois noms, trois époques, trois façons de voir.

{@ecole-nd-saint-joseph} Avant d’arriver, vous passez devant l’école Notre-Dame-Saint-Joseph. Elle est catholique, comme le collège Saint-Louis, mais aucune source consultée ne la rattache aux jésuites. Deux écoles voisines, deux histoires différentes : il faut se méfier des ressemblances.

## Rue Alphonse-Daudet

{@arrivee} Vous voici revenus à votre point de départ. En une quarantaine de minutes, vous avez croisé un écrivain qui a vécu Lyon comme un exil, trois noms dont personne ne connaît l’origine, un chevalier, un amiral, un prêtre qui formait des apprentis, un médecin devenu maire, un instituteur oublié, un député qui a dit non, une pionnière des maternelles, la première bachelière de France, un sergent de la conquête de l’Algérie, des soldats partis en 1914, des malades, des morts, et une famille noble.

Les noms de rues ne sont pas neutres. Ils disent qui une ville a voulu honorer, à quel moment. Et parfois, ce qu’elle a oublié.

La prochaine fois que vous lirez une plaque de rue, demandez-vous : qui était-ce ? Et qui a décidé de s’en souvenir ?`,
};

// Repères de mise en espace : où se trouve ce dont parle un paragraphe marqué {@identifiant}.
// Rue : point du tracé où on la rencontre. Bâtiment : son centre. Sources : OpenStreetMap,
// via scripts/walks/anchors-along-route.mjs. Contrôle : node scripts/walks/mise-en-espace.mjs daudet-blandan
export const anchors = {
  // Aller
  "rue-rachais": { label: "Rue Rachais", lat: 45.751253, lng: 4.850423 },
  "rue-duguesclin": { label: "Rue Duguesclin", lat: 45.751253, lng: 4.850423 },
  synagogue: { label: "Synagogue Neveh Chalom", lat: 45.751516, lng: 4.850884 },
  "usine-drd": { label: "Ancienne usine (DRD, SLSS)", lat: 45.75057, lng: 4.849904 },
  "grande-rue": { label: "Grande Rue de la Guillotière", lat: 45.75057, lng: 4.849904 },
  "rue-kergomard": { label: "Rue Pauline-Kergomard", lat: 45.750082, lng: 4.851271 },
  "ecole-veyet": { label: "École Jean-Pierre-Veyet (n° 128)", lat: 45.750135, lng: 4.850525 },
  "rue-tourville": { label: "Rue Tourville", lat: 45.749754, lng: 4.851934 },
  "rue-andre-philip": { label: "Rue André-Philip", lat: 45.749739, lng: 4.851995 },
  "place-stalingrad": { label: "Place Stalingrad", lat: 45.749719, lng: 4.852119 },
  "rue-abbe-boisard": { label: "Rue de l’Abbé-Boisard", lat: 45.749592, lng: 4.852459 },
  "rue-sardou": { label: "Rue Victorien-Sardou", lat: 45.748511, lng: 4.854507 },
  "rue-domer": { label: "Rue Domer", lat: 45.748465, lng: 4.854618 },
  "ruelle-grand-casernement": { label: "Ruelle du Grand-Casernement", lat: 45.747751, lng: 4.854702 },
  "entree-parc": { label: "Entrée du parc (face à l’école Daubié)", lat: 45.747224, lng: 4.854836 },
  "ecole-daubie": { label: "École Julie-Victoire-Daubié", lat: 45.747275, lng: 4.855301 },
  "rue-docteur-crestin": { label: "Rue du Docteur-Crestin", lat: 45.74681, lng: 4.855273 },
  // Retour
  "esplanade-blandan": { label: "Esplanade Blandan", lat: 45.745574, lng: 4.852311 },
  "plaque-99e": { label: "Plaque du 99e RI", lat: 45.745933, lng: 4.85152 },
  "rue-camille-roy": { label: "Rue Camille-Roy", lat: 45.74592, lng: 4.850854 },
  "rue-du-repos": { label: "Rue du Repos", lat: 45.74592, lng: 4.850854 },
  "ruelle-grand-casernement-retour": { label: "Ruelle du Grand-Casernement", lat: 45.745961, lng: 4.850745 },
  "rue-garibaldi": { label: "Rue Garibaldi", lat: 45.746413, lng: 4.850217 },
  "rue-madeleine": { label: "Rue de la Madeleine", lat: 45.747757, lng: 4.8481 },
  "college-saint-louis": { label: "Collège Saint-Louis", lat: 45.748454, lng: 4.848797 },
  "eglise-saint-louis": { label: "Église Notre-Dame-Saint-Louis", lat: 45.750654, lng: 4.848383 },
  "rue-crequi": { label: "Rue de Créqui", lat: 45.750927, lng: 4.848174 },
  "ecole-nd-saint-joseph": { label: "École Notre-Dame-Saint-Joseph", lat: 45.751765, lng: 4.848135 },
  arrivee: { label: "Arrivée", lat: 45.751722, lng: 4.848997 },
  "rue-garibaldi-aller": { label: "Rue Garibaldi (aller)", lat: 45.749109, lng: 4.853307 },
};

export const places = [
  { name: "Rue Alphonse-Daudet (départ et arrivée)", lat: 45.7517221, lng: 4.848997, position: 1 },
  { name: "Ancienne usine Descours et Cabaud (DRD / SLSS) et école Jean-Pierre-Veyet, Grande Rue de la Guillotière", lat: 45.749939, lng: 4.851265, position: 2 },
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

export const accessedOn = "2026-10-25";

export const sources = [
  { claim: "Tracés aller et retour, longueurs, temps de marche, ordre des rues.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "Alphonse Daudet : naissance à Nîmes, installation de la famille à Lyon en 1849, sixième au lycée Ampère, faillite paternelle et renoncement au baccalauréat, œuvres.", ...WP("Alphonse Daudet", "Alphonse_Daudet") },
  { claim: "« Le Petit Chose » : roman autobiographique, famille ruinée quittant le Midi, « exil à Lyon », origine du surnom.", ...WP("Le Petit Chose", "Le_Petit_Chose") },
  { claim: "Rue Duguesclin : environ 2 800 mètres, du boulevard des Belges à la rue Rachais.", ...WP("Rue Duguesclin", "Rue_Duguesclin", "en") },
  { claim: "Bertrand du Guesclin : chevalier breton, connétable de France, guerre de Cent Ans, « l’enfant le plus laid qu’il y eût de Rennes à Dinan » (chronique de Cuvelier).", ...WP("Bertrand du Guesclin", "Bertrand_du_Guesclin") },
  { claim: "Synagogue Neveh Chalom : rite séfarade, communauté fondée au début du XXe siècle par des Juifs de Grèce et de Turquie.", reference: "JGuide Europe, « Neveh Chalom Synagogue »", url: "https://jguideeurope.org/en/site/neveh-chalom-synagogue/", license: null },
  { claim: "Synagogue, 317 rue Duguesclin à l’angle de la rue Rachais : plans de 1977, architecte Michel Marin.", reference: "Inventaire général du patrimoine culturel, Région Auvergne-Rhône-Alpes", url: "https://patrimoine.auvergnerhonealpes.fr/illustration/pdf/0ce504ef-82f5-4727-960c-8b963fc77a3a/ivr8220116904921nuca.pdf", license: null },
  { claim: "La Guillotière : quartier d’arrivées successives (Italiens au XIXe siècle, puis Maghreb, Turquie, Asie, Afrique subsaharienne), rattachement à Lyon en 1852.", ...WP("La Guillotière", "La_Guilloti%C3%A8re") },
  { claim: "Usine Descours et Cabaud, 120 Grande Rue de la Guillotière : construite en 1920, maison fondée en 1782, commerce des métaux, toit en sheds vitrés, angle de la rue Rachais et de la rue Clair-Tisseur, occupée par DRD-SLTL-SLSS.", reference: "Ministère de la Culture, base Mérimée, notice IA69000082 (Inventaire de Lyon)", url: "https://pop.culture.gouv.fr/notice/merimee/IA69000082", license: "Licence Ouverte Etalab 2.0" },
  { claim: "Clair Tisseur : architecte et écrivain lyonnais, pseudonyme Nizier du Puitspelu, « Le Littré de la Grand’Côte ».", ...WP("Clair Tisseur", "Clair_Tisseur") },
  { claim: "Grande Rue de la Guillotière : née avec le pont du XVIe siècle, route de Grenoble, anciens tronçons (rue de la Croix, rue d’Ossaris), réunion sous un seul nom par le conseil municipal le 4 août 1854, place de la Croix devenue place Stalingrad.", reference: "Bibliothèque municipale de Lyon, Guichet du savoir, question n° 132781", url: "https://www.guichetdusavoir.org/question/voir/132781", license: null },
  { claim: "Origine de la Grande Rue après l’édification du deuxième pont, en 1560.", reference: "Inventaire général du patrimoine culturel, dossier « Grande rue de la Guillotière »", url: "https://patrimoine.auvergnerhonealpes.fr/dossier/grande-rue-de-la-guillotiere/29b4c669-8216-42ff-a2b2-f917bf51dadf", license: null },
  { claim: "Jean-Pierre Veyet : naissance à Bizonnes (Isère), École normale à vingt ans, directeur de l’école de la Grande Rue à vingt-six ans, médailles et palmes, Légion d’honneur, mort en août 1918, proposition d’Herriot et vote du conseil municipal, citation d’Herriot.", reference: "Michel Guironnet, « Jean-Pierre Veyet », Histoire & Généalogie (2006), d’après les Archives du Rhône, les Archives municipales de Lyon et la base Léonore", url: "https://www.histoire-genealogie.com/Jean-Pierre-Veyet", license: null },
  { claim: "Jean-Pierre Veyet, seul instituteur lyonnais décoré de la Légion d’honneur.", reference: "Archives municipales de Lyon, « De la IIIe République aux années 1950 : l’école primaire » (kit pédagogique)", url: "https://www.archives-lyon.fr/sites/aml/files/2021-01/enseignants_publication_ecoles_publiques.pdf", license: null },
  { claim: "Tourville : amiral et maréchal de France sous Louis XIV, présenté à l’ordre de Saint-Jean de Jérusalem à quatre ans, victoire de Béveziers (1690), défaite de la Hougue (1692).", ...WP("Anne Hilarion de Costentin de Tourville", "Anne_Hilarion_de_Costentin_de_Tourville") },
  { claim: "Chanoine Louis Boisard (1851-1938) : fondation des ateliers d’apprentissage de la Guillotière en 1882, dirigés jusqu’à sa mort.", reference: "Bibliothèque municipale de Lyon, Guichet du savoir, nécrologie de Louis Boisard (1938)", url: "https://www.guichetdusavoir.org/upload/mediatheque/document/necrologie-louis-boisard-67dbee13abde5295558534.pdf", license: null },
  { claim: "Ateliers d’apprentissage de l’abbé Boisard au 339 rue Garibaldi de 1919 au milieu du XXe siècle (ateliers, bureaux, entrepôts, chapelle), bâtiment détruit ; rue de l’Abbé-Boisard, anciennement rue de Crémieu.", reference: "Inventaire général du patrimoine culturel, dossier « École professionnelle, atelier »", url: "https://patrimoine.auvergnerhonealpes.fr/dossier/pdf/1864dca7-4c14-48b0-a011-3bd01c311f91/ecole-professionnelle-atelier.pdf", license: null },
  { claim: "Rue Domer, rue Camille-Roy, ruelle du Grand-Casernement, rue du Docteur-Crestin : présence et position le long des trajets.", reference: "OpenStreetMap", url: "https://www.openstreetmap.org", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "André Philip : professeur de droit à Lyon, député du Rhône, refus des pleins pouvoirs le 10 juillet 1940, ralliement à de Gaulle à Londres en 1942, présidence de la commission de la Constitution de 1946, rue nommée en 1980.", ...WP("André Philip", "Andr%C3%A9_Philip") },
  { claim: "Pauline Kergomard : salles d’asile, inspectrice, création des écoles maternelles en 1881, inspectrice générale jusqu’en 1917, plaque lyonnaise « pionnière de l’école maternelle en France ».", ...WP("Pauline Kergomard", "Pauline_Kergomard") },
  { claim: "Place Stalingrad : anciennement place de la Croix, puis du Marché aux grains et aux fourrages, puis Victorien-Sardou.", reference: "Inventaire général du patrimoine culturel, Région Auvergne-Rhône-Alpes (illustration de la place)", url: "https://patrimoine.auvergnerhonealpes.fr/illustration/pdf/5194de5b-11a4-4821-a8ad-59929e57531c/ivr8220046904584nuc.pdf", license: null },
  { claim: "Victorien Sardou : auteur de théâtre, Académie française, « La Tosca » et l’opéra de Puccini.", ...WP("Victorien Sardou", "Victorien_Sardou") },
  { claim: "Julie-Victoire Daubié : première bachelière de France à Lyon en août 1861, prix de l’Académie de Lyon en 1859, première licenciée ès lettres en 1871.", ...WP("Julie-Victoire Daubié", "Julie-Victoire_Daubi%C3%A9") },
  { claim: "Melchior François Crestin (1824-1899) : médecin lyonnais, républicain, premier maire de la Guillotière à la proclamation de la République le 4 septembre 1870.", reference: "Inventaire général du patrimoine culturel, dossier « Ensemble d’HBM de 4 immeubles dit résidence Crestin »", url: "https://patrimoine.auvergnerhonealpes.fr/dossier/pdf/c114f0c8-d03f-4149-b41b-e7f7a4fe2f50/ensemble-d-hbm-de-4-immeubles-dit-residence-crestin.pdf", license: null },
  { claim: "Conception du parc par l’agence Base (Franck Poirier) : moitié espaces ouverts, moitié fermés, sous-lieux liés aux fonctions militaires, douves recreusées d’un mètre cinquante, remparts conservés comme écrans, mur de jeux « la Vague des remparts ».", reference: "Lyon Capitale, « Sergent Blandan : un nouveau parc de natures multiples » (2011)", url: "https://www.lyoncapitale.fr/politique/sergent-blandan-un-nouveau-parc-de-natures-multiples", license: null },
  { claim: "Ouverture du parc en septembre 2013 pendant les Journées du patrimoine, coût de 68,6 millions d’euros, « trois hectares de vide » (Bertrand Vignal), grenades trouvées dans les casemates.", reference: "Lyon Mag, « Parc Sergent Blandan : 17 hectares d’inconnu ouverts aux Lyonnais » (2013)", url: "https://www.lyonmag.com/article/57165/parc-sergent-blandan-17-hectares-d-inconnu-ouverts-aux-lyonnais", license: null },
  { claim: "Ceinture de forts : crainte d’une guerre après la révolution de 1830, menace autrichienne, chantier de 1831 employant près de 20 000 personnes, fort La Motte ajouté en 1832, première ceinture.", ...WP("Ceintures de Lyon", "Ceintures_de_Lyon") },
  { claim: "Fort Lamothe / caserne : construction de 1831 à 1853, casernement de 230 m le plus long de France, 1 193 hommes en 1864, puis 2 596, prise du fort par des gardes nationaux le 4 septembre 1870, nom du sergent Blandan en 1942, achat par le Grand Lyon en 2007 pour 15 millions d’euros, occupations provisoires, fouilles de 2009.", ...WP("Caserne sergent Blandan", "Caserne_sergent_Blandan") },
  { claim: "Parc Blandan : caserne transformée en logements étudiants ; ouverture en 2013, partie centrale en 2014, partie nord le 17 mai 2019, réhabilitation du vieux fort à partir de 2024 ; 17 hectares, troisième parc de Lyon.", ...WP("Parc Blandan", "Parc_Blandan") },
  { claim: "Château de la Motte : mentionné en 1476 (Jean de Villeneuve), couvent jusqu’après la Révolution, bien national, intégré au fort en 1831, monument historique en 1983.", ...WP("Château de La Motte (Lyon)", "Ch%C3%A2teau_de_La_Motte_(Lyon)", "en") },
  { claim: "Château de la Motte : présent depuis le XVe siècle, construit en pisé, magasin d’armes de 1833-1844, projet de restauration (réception, hôtel), ouverture prévue en 2027.", reference: "Métropole de Lyon, « Le château La Motte va reprendre vie au cœur du 7e arrondissement de Lyon »", url: "https://www.grandlyon.com/actualite/le-chateau-la-motte-va-reprendre-vie-au-coeur-du-7e-arrondissement-de-lyon", license: null },
  { claim: "Château de la Motte : passage de Marie de Médicis rapporté par la tradition, effondrement du toit en mai 2022.", reference: "France 3 Auvergne-Rhône-Alpes, « Le château de la Motte, en plein centre de Lyon, fait l’objet d’une sacrée réhabilitation »", url: "https://france3-regions.franceinfo.fr/auvergne-rhone-alpes/rhone/lyon/patrimoine-comprendre-son-histoire-pour-le-mettre-en-valeur-le-chateau-de-la-motte-en-plein-centre-de-lyon-fait-l-objet-d-une-sacree-rehabilitation-2946270.html", license: null },
  { claim: "Sergent Blandan : né à Lyon, engagé à dix-huit ans, combat de Béni Méred en avril 1842, environ 300 cavaliers, cinq hommes debout à l’arrivée des renforts.", ...WP("Sergent Blandan", "Sergent_Blandan", "en") },
  { claim: "99e régiment d’infanterie : garnison à la caserne Sergent-Blandan, départ par le train le 6 août 1914 vers Épinal, lieutenants-colonels Martinet (Schirmeck) et Arbey (Herleville) tués, grandes batailles, retour à Lyon, dissolution en 1997, plaque dans le parc.", ...WP("99e régiment d’infanterie (France)", "99e_r%C3%A9giment_d%27infanterie_(France)") },
  { claim: "Texte de la plaque du 99e régiment d’infanterie (posée le 6 septembre 2014).", reference: "Données OpenStreetMap (texte relevé, à vérifier sur place)", url: "https://www.openstreetmap.org/node/6367017834", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "« Rue du Repos » : nom généralement donné près d’un cimetière.", ...WP("Rue du Repos", "Rue_du_Repos") },
  { claim: "Ancien cimetière de la Guillotière : ouvert en 1822, entrée d’origine rue du Repos, sépultures (famille Babolat, docteur Dugoujon), entrée actuelle boulevard des Tchécoslovaques.", reference: "Ville de Lyon, « Cimetière de la Guillotière ancien »", url: "https://www.lyon.fr/lieu/cimetieres/cimetiere-de-la-guillotiere-ancien", license: null },
  { claim: "Babolat : fondée à Lyon en 1875 par Pierre Babolat, premiers cordages de tennis en boyau naturel, travail antérieur des boyaux de mouton (saucisses, cordes d’instruments, ligatures chirurgicales).", ...WP("Babolat", "Babolat") },
  { claim: "Arrestation de Jean Moulin chez le docteur Dugoujon à Caluire le 21 juin 1943, puis Montluc.", ...WP("Jean Moulin", "Jean_Moulin") },
  { claim: "Garibaldi : né à Nice, armée des Vosges pour la France en 1870-1871.", ...WP("Giuseppe Garibaldi", "Giuseppe_Garibaldi") },
  { claim: "Cimetière des hôpitaux (1696-1866) sous le 360 rue Garibaldi, entre le château de la Motte et l’ancienne maladrerie de la Madeleine, séparé du fort par la rue du Repos.", reference: "Bibliothèque municipale de Lyon, Guichet du savoir, question n° 137703", url: "https://www.guichetdusavoir.org/question/voir/137703", license: null },
  { claim: "Léproserie de la Madeleine mentionnée en 1146 ; au XIIe siècle, Lyon compte 12 hôpitaux et maladreries pour environ 200 lits.", reference: "Métropole de Lyon, Millénaire 3, chronologie de l’histoire de Lyon", url: "https://millenaire3.grandlyon.com/content/download/3458/59598", license: null },
  { claim: "Aumônerie du Saint-Esprit du Pont-du-Rhône, née avec le pont (1184), devenue plus tard l’Hôtel-Dieu.", reference: "Métropole de Lyon, Millénaire 3, chronologie de l’histoire de Lyon", url: "https://millenaire3.grandlyon.com/content/download/3458/59598", license: null },
  { claim: "Chapelle de la Madeleine (XIVe siècle, succursale de Saint-Michel d’Ainay), sans rapport avec la maladrerie.", reference: "Bibliothèque municipale de Lyon, Guichet du savoir, question n° 137703", url: "https://www.guichetdusavoir.org/question/voir/137703", license: null },
  { claim: "Église Notre-Dame-Saint-Louis : construite de 1842 à 1847 par Christophe Crépet, façade, statues des évangélistes, chapelle des Franciscains, paroisse du XVIIe siècle, chapelle Notre-Dame de Grâce.", ...WP("Église Notre-Dame Saint-Louis de Lyon", "%C3%89glise_Notre-Dame_Saint-Louis_de_Lyon") },
  { claim: "Rue de Créqui : rue de la Concorde (1848), rue des Martyrs pour la partie sud, nom actuel en 1878 en hommage à la famille de Créquy et à Charles Ier de Créquy, lieutenant général du Dauphiné.", ...WP("Rue de Créqui", "Rue_de_Cr%C3%A9qui") },
  { claim: "Centre scolaire Saint-Marc sous tutelle de la Compagnie de Jésus, collège Saint-Louis parmi ses établissements, réseau de 15 établissements en France, pédagogie inspirée de saint Ignace.", reference: "Centre scolaire Saint-Marc, « Le réseau jésuite »", url: "https://www.centresaintmarc.org/reseau-jesuite", license: null },
  { claim: "Collège privé Saint-Louis de la Guillotière, 10 rue du Béguin, rattaché au Centre scolaire Saint-Marc.", reference: "Fiche « Centre scolaire privé Saint-Marc, collège privé Saint-Louis de la Guillotière »", url: "https://www.enseignement-prive.info/fiche/centre-scolaire-prive-saint-marc-college-prive-saint-louis-de-la-guillotiere-lyon-07/ET069-98", license: null },
  { claim: "Compagnie de Jésus : fondation par Ignace de Loyola, vocation enseignante, expulsion de France (1764), suppression par le pape (1773), rétablissement (1814).", ...WP("Compagnie de Jésus", "Compagnie_de_J%C3%A9sus") },
  {claim: "Rue Rachais : ancien chemin vers le château de la Buire, figurant sur le plan de 1700 pour la partie nord de la Grande Rue ; partie sud postérieure à 1877.", reference: "Inventaire général du patrimoine culturel, Région Auvergne-Rhône-Alpes, dossier « Rue Rachais »", url: "https://patrimoine.auvergnerhonealpes.fr/dossier/pdf/874e6317-a518-4b1e-b2d6-dc9b08fb94b4/rue-rachais.pdf", license: null},
  {claim: "Victorien Sardou et le spiritisme : tables tournantes à la fin des années 1850, séances avec l’impératrice Eugénie, médium dessinateur (1857), eaux-fortes représentant les demeures célestes de Mozart sur Jupiter, expérience de quelques mois, dernière réponse des esprits : « Tu es convaincu. Maintenant, tu as mieux à faire. »", reference: "Wikipédia, « Victorien Sardou »", url: "https://fr.wikipedia.org/wiki/Victorien_Sardou", license: "CC BY-SA 4.0"},
];
