// Balade « Sèvres » : boucle au départ de la Grande Rue, devant le n° 110, Sèvres (Hauts-de-Seine).
// Demande n° 7 du formulaire (02/11/2026). Décision de l'autrice : on ne cite pas le numéro de la
// demande ; le départ se dit « devant le n° 110 ».
// Fil rouge : ce que Sèvres cache. Le ru sous la vallée, le château fort enterré, les caves du vin
// du roi, les enfants cachés par Yvonne et Roger Hagnauer ; au retour, l'eau et les blanchisseuses,
// puis Jean-Pierre Vernant, résistant sous un autre nom.
// Écrite selon docs/charte-ecriture.md, à partir de fiche-recherche.md (version 4, validée par
// l'autrice le 21/11/2026). Sans marche test : vérifications de l'autrice sur Google le 20/11/2026
// (voir la fiche). Un détail visuel qu'elle n'a pas vu est dit d'après la source, sans « regardez ».
//
// Boucle, aller et retour différents (route-aller.json, route-retour.json ; route.json = les deux).
//   aller  880 m, 11 min 44 : Grande Rue, place du 11-Novembre, place du Colombier, rue de l'Église,
//          rue des Caves du Roi, ruelle de la Pointe, rue de Ville-d'Avray, escalier et rue de la Croix-Bosset
//   arrêt sur la place du Colombier, devant l'église (environ 1 min 30)
//   sur place ~1 min : devant la plaque Hagnauer, 14 rue de la Croix-Bosset (arrêt court, validé par l'autrice)
//   retour 1 113 m, 14 min 50 : rue de la Croix-Bosset, rue des Châtres-Sacs, escalier Raymond-Gigot,
//          Grande Rue côté des numéros pairs, sans la traverser
// Une ligne commençant par "## " devient un intertitre. Chaque fait est rattaché à une source.
// Repères de mise en espace ({@lieu}, {arrêt}, {reprise}, {attendre}, {vérifier}) : scripts/walks/anchors.mjs.

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";

export const walk = {
  slug: "sevres",
  title: "Sèvres : ce que cachent la Grande Rue et le coteau",
  neighborhood: "Sèvres, centre ancien et coteau de la Croix-Bosset",
  // Aller 13 min 30 d'écoute (arrêts au départ et à l'église compris) + sur place ~1 min 30 + retour 15 min.
  durationMinutes: 30,
  distanceMeters: 1993,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons. À l’aller, vous traversez deux fois la Grande Rue, près de l’église, puis la rue de Ville-d’Avray. Au retour, vous restez sur le même trottoir de la Grande Rue jusqu’à l’arrivée. La balade emprunte deux escaliers : celui de la Croix-Bosset, à la montée, et celui de Raymond-Gigot, à la descente. Elle n’est pas accessible en fauteuil ni avec une poussette.",
  thingsToSpot: [
    "La statue de saint Romain au-dessus de la porte de l’église, place du Colombier",
    "La rue des Caves du Roi, au-dessus des anciennes galeries",
    "La plaque d’Yvonne et Roger Hagnauer, au 14 rue de la Croix-Bosset",
    "Le portail et la cour pavée de l’hôtel Montespan, au 164 Grande Rue",
    "La plaque de Jean-Pierre Vernant, au 112 Grande Rue",
  ],
  intro: `## Grande Rue

{@depart}{arrêt} Vous êtes à Sèvres, sur la Grande Rue, devant le numéro 110. Avant de partir, un mot sur cette balade. Elle dure une demi-heure, et elle fait une boucle. Elle monte sur le coteau par un escalier, et redescend par un autre. Son sujet : ce que Sèvres cache. Sous ses rues coule un ruisseau. Dans son coteau, on a creusé des caves pour le vin du roi. Et derrière un mur, pendant la guerre, on a caché des enfants.

La maison devant vous date de la seconde moitié du dix-huitième siècle. Elle figure déjà sur le plan du cadastre de 1816.

La Grande Rue, c’est le vieux chemin qui traverse le village. Quand Louis XIV fait bâtir son château de Versailles, les bois précieux, les marbres et les statues arrivent par la Seine, au port de Sèvres. Puis ils montent vers Versailles par ce chemin, un mauvais chemin, dit la Ville. En 1739, Louis XV fait rénover le bourg : on aligne les maisons, on refait la chaussée.

{@grande-rue}{reprise} Mettez-vous en route. Suivez la Grande Rue vers les petits numéros, en direction de l’église.

Vous marchez au fond d’une vallée. Un ruisseau y coulait, le ru de Marivel. Il descend des environs de Versailles, et se jette dans la Seine, ici, à Sèvres. Aujourd’hui, vous ne le verrez pas : il coule sous terre, dans les égouts.

{@odic} De l’autre côté de la rue, sur votre droite, un jardin porte le nom du docteur Charles Odic. Il a été maire de Sèvres. Pendant la guerre, il avait été déporté au camp de Buchenwald, en Allemagne. C’est pourtant lui qui noue, à la fin des années 1950, les premiers liens avec une ville allemande, Wolfenbüttel. Les deux villes sont jumelées depuis 1973.

{@fontaine-amour} Au numéro 89 se trouvait l’hôtel de la Fontaine d’Amour. Une source y coulait, réputée pour guérir. En 1792, en pleine Révolution, la propriété est achetée par un certain Charpentier. C’est le beau-père de Danton, l’un des grands orateurs de la Révolution. Le jardinier logeait dans une petite maison qu’on appelait Château-Gaillard. Il n’en reste rien : tout a été détruit avant 1970. Mais la fontaine d’Amour servait d’abreuvoir pour les bêtes, et de lavoir pour les blanchisseuses. Son nom est resté à un escalier du quartier.

## Place du 11-Novembre

{@onze-novembre} Traversez la Grande Rue au passage piéton, sur votre droite, et descendez sur la place du 11-Novembre. Autrefois, c’était le carrefour de la Forge. Ici débouchait un autre ruisseau, le ru de Ville-d’Avray, qui se jetait dans le ru de Marivel.

{@passage} Au bas de la place, prenez à gauche le passage qui mène à l’église.

{@chateau} En contrebas, sur votre droite, passe l’avenue de l’Europe. Là, entre deux bras du ruisseau, se dressait le château fort de Sèvres. On ne sait pas exactement quand il a été bâti : au milieu du treizième siècle, selon un historien, au quinzième ou au seizième, selon un autre. En 1589, il est assiégé par Jacques de Longueil. Les Longueil étaient seigneurs à Sèvres : ils se partageaient le territoire avec des moines, les Célestins.

Plus tard, le château devient une tannerie, où l’on prépare les peaux, puis un pensionnat. En 1932, des travaux mettent au jour ses caves et ses murs, puis les détruisent. On a retrouvé le dallage de sa cour, rue Lecocq, à sept mètres sous terre. L’eau de ses fossés, détournée, servira aux blanchisseurs de Sèvres.

En 1580, le bourg s’entoure d’un mur, avec deux portes, la porte de Paris et la porte de Gallardon. Un siècle plus tard, les portes sont détruites.

## Place du Colombier

{@colombier}{arrêt} Le passage vous mène sur la place du Colombier, devant la porte de l’église Saint-Romain. Arrêtez-vous là un instant, face à la porte. Levez les yeux : au-dessus de l’entrée, la statue de saint Romain. Elle est posée en 1901.

Saint Romain est le protecteur des mariniers, ceux qui conduisent les bateaux sur les rivières. L’église lui est dédiée depuis 1504. Avant, elle était dédiée à saint Jean-Baptiste.

Sur le clocher, une inscription fait remonter la fondation de l’église à 675. C’est faux. Cette date a été inscrite en 1893, pendant des travaux, par le curé de l’époque, Ambroise Brazillier. Il était persuadé que l’église avait été fondée par un roi très pieux, Dagobert II. Une commission de spécialistes parle aussitôt d’« hérésie archéologique ». Il y avait sans doute une petite chapelle à Sèvres à cette époque, mais pas ici. L’église que vous voyez a été reconstruite aux douzième et treizième siècles, après la destruction du village par les Normands. La base du clocher date de ce temps-là.

À l’intérieur, un tableau de 1901, du peintre Paul Hippolyte Flandrin, montre Jeanne d’Arc priant dans cette église. Il illustre une légende : Jeanne serait passée par Sèvres avant d’entrer dans Paris. Les historiens disent qu’elle n’y est jamais venue. Le tableau a quand même reçu une médaille d’argent.

Sur cette place, au numéro 2, se trouve le local de la Société d’archéologie et d’histoire de Sèvres. C’est elle qui fait visiter les caves du Roi, où vous passerez dans quelques minutes.

{@eglise-rue}{reprise} Repartez : longez l’église par la rue de l’Église, en la gardant sur votre droite.

Les trois cloches du clocher ont des prénoms : Annette, Albertine et Pierrette. Annette est la plus ancienne. Elle est bénite en 1760.

Le chœur, la partie où se trouve l’autel, a été ajouté au dix-huitième siècle, aux frais de Louis XV. Il n’est pas tout à fait dans l’axe : il penche légèrement vers la gauche. Sans doute pour rappeler la tête du Christ, inclinée sur la croix au moment de sa mort.

Dans l’église, une chapelle était dédiée à sainte Véronique, la patronne des blanchisseurs, qui étaient nombreux à Sèvres.

{@chevet} Derrière l’église, du côté de l’avenue de l’Europe, coulait la fontaine Saint-Germain. Un escalier, disparu aujourd’hui, y descendait. Les Sévriens venaient y chercher de l’eau claire, et laver leur linge au lavoir. Quand on a construit la passerelle au-dessus de l’avenue, la source a été bouchée. On l’a retrouvée en 2008, sous le parking du marché : quarante-cinq mètres cubes d’eau par heure, toujours à douze ou treize degrés. Depuis 2011, cette eau chauffe le collège en hiver, et le rafraîchit en été.

{@caves-entree} Au bout de la rue de l’Église, vous retrouvez la Grande Rue. Prenez-la à gauche, en revenant presque sur vos pas. Traversez-la au passage piéton, et engagez-vous en face dans la rue des Caves du Roi.

## Rue des Caves du Roi

{@caves} Cette rue étroite était autrefois la route de Paris à Ville-d’Avray. Elle était si raide que les marchandises, et les voyageurs, avaient bien du mal à la monter.

Son nom dit ce qu’elle cache. Dans le coteau, sous les maisons, s’étendent des galeries, creusées sans doute dès le seizième siècle, d’après la Ville. On y entrait par de larges ouvertures à flanc de coteau, ou directement par les maisons.

Au dix-huitième siècle, les marchands de vin privilégiés du roi s’y installent. Ce sont ses fournisseurs attitrés : ils approvisionnent le roi et sa cour, à Versailles. Le premier, Louis Darboulin, rachète une à une les maisons voisines qui ont des caves. Il y ouvre un « magasin de vin pour Sa Majesté et les Maisons royales ». Autour d’une cour carrée, il y a la maison du maître, des logements, une écurie, un atelier de tonnelier pour les tonneaux, et au fond, des potagers. Les caves comptent bientôt trente galeries. L’une d’elles s’appelle la galerie royale. La Révolution met fin à ce commerce.

{@brasserie} En 1851, un brasseur venu de Metz, Jean-Baptiste Reinert, rachète le tout. Il installe des cuves, des chaudières, une machine à vapeur. Pour faire de la bière, il faut de l’eau : elle vient en partie des étangs de Ville-d’Avray. La bière des Caves du Roi se boit dans les cafés de Paris. C’est aussi Reinert qui fait construire le premier hôpital de Sèvres, en 1858.

Une vingtaine d’années plus tard, il vend l’affaire à une société qui y fabrique de la bière viennoise. Un grand incendie l’affaiblit en 1880. Dix ans plus tard, elle est rachetée par les Brasseries de la Meuse, fondées par Adolphe Kreiss, qui possède déjà une brasserie à Bar-le-Duc. On y ajoute une malterie, et même un atelier de jus de fruits. Plus de trois cents personnes y travaillent. On fabrique de la bière ici jusqu’en 1950. Vingt ans plus tard, on commence à démolir les bâtiments. Les galeries, elles, sont toujours là, dans le coteau.

## Ruelle de la Pointe

{@pointe} Au bout de la rue, continuez dans la ruelle de la Pointe, qui descend sur la gauche. C’est à cet angle que s’ouvrait l’entrée d’une grande propriété, celle de Louis-François Gravant.

Gravant est un maître faïencier. Il a percé un secret : celui d’une pâte à porcelaine, mise au point par deux frères, les Dubois, ouvriers de la manufacture de Chantilly. Il vend ce secret à la manufacture de porcelaine de Vincennes, pour vingt-quatre mille livres et une forte rente chaque année. En 1756, la manufacture quitte Vincennes pour Sèvres, à la demande de Madame de Pompadour, la favorite de Louis XV. Gravant la suit. Il travaille à l’écart, à l’abri des curieux. Et avec sa fortune, il achète cette propriété.

Avant lui, le terrain avait appartenu à des moines, les Célestins. Puis à Jean Gosselin, l’un des vingt-cinq marchands de vin autorisés par Louis XV.

## Rue de Ville-d’Avray

{@ville-davray} En bas de la ruelle, tournez à droite, sur quelques pas, dans la rue de Ville-d’Avray. D’après la Ville, la maison de Gravant se dresse au numéro 14, presque cachée derrière la médiathèque. Elle est inscrite aux monuments historiques en 1977.

{@escalier-cb} Traversez-la au passage piéton, sur votre gauche, et prenez l’escalier de la Croix-Bosset, entre les immeubles. Montez à votre rythme.

La rue que vous venez de traverser n’existait pas du temps de Gravant. Pour monter vers le village voisin, on prenait la rue des Caves, trop raide. En 1776, Marc-Antoine Thierry, premier valet de chambre du roi et seigneur de ce village, demande qu’on adoucisse la pente. Les discussions durent plus de dix ans. Finalement, en 1786, on perce une rue neuve, à travers la propriété de Madame Gravant. C’est elle.

{@escalier} Sèvres est née dans une vallée étroite, puis elle s’est étendue sur ses deux coteaux. Pour y monter, la ville compte plus de trois mille marches d’escaliers et de sentes. Le plus long, l’escalier Ernest-Chaplet, en a cent soixante-sept. Près de l’hôtel de ville, l’escalier du Parc s’appelait au dix-neuvième siècle « les 144 marches ». Il n’en compte plus que 140. Celui-ci, la Ville le décrit « enserré entre des bâtiments ». Le jardin de Gravant montait jusqu’ici : un jardin à la française, avec une allée qui menait à un bassin, sur le coteau de la Croix-Bosset.

## Rue de la Croix-Bosset

{@croix-bosset} En haut de l’escalier, tournez à gauche dans la rue de la Croix-Bosset. Vous êtes sur le coteau.

Au milieu du dix-neuvième siècle, des religieux occupent un grand terrain de cette rue, un peu plus loin sur votre droite. D’abord un noviciat, où l’on forme les futurs religieux : celui des pères assomptionnistes. Puis un couvent de jeunes religieuses, les Oblates missionnaires de l’Assomption. La propriété est vendue plusieurs fois. En 1940, elle appartient à un certain Monsieur Allienne, qui la met en location.

Au début de 1941, on y organise des stages, pour former des éducateurs à une pédagogie nouvelle, qu’on appelle la pédagogie active : les enfants y apprennent en faisant, plutôt qu’en écoutant. L’été, il accueille des colonies de vacances du Secours national, un organisme d’entraide relancé par le maréchal Pétain. À la fin de l’été, des enfants restent. Personne n’est venu les chercher.

{@plaque}{arrêt} Un peu plus loin, sur votre droite, près de l’école maternelle, une plaque est fixée au mur. Arrêtez-vous devant elle. Puis lancez l’enregistrement « sur place ».`,
  tour: `## Rue de la Croix-Bosset, devant la plaque

{@plaque}{arrêt} Prenez le temps de lire cette plaque. Mettez l’audio sur pause pendant votre lecture, puis reprenez l’écoute.

La Ville l’a posée en 2005. Derrière, les écoles occupent le terrain d’une maison d’enfants, ouverte en octobre 1941 dans l’ancien couvent. Ceux qui la dirigeaient, ce sont les deux noms de la plaque : Yvonne et Roger Hagnauer. Les enfants les appelaient autrement : Goéland et Pingouin.

Leur histoire, vous allez l’entendre en marchant. Quand vous êtes prêt, lancez l’enregistrement du retour.`,
  anecdotes: `## Rue de la Croix-Bosset

{@depart-retour}{reprise} Continuez la rue de la Croix-Bosset dans le même sens. Elle longe le coteau pendant cinq minutes.

Octobre 1941. La France est occupée depuis plus d’un an. Ici, dans l’ancien couvent, une maison d’enfants ouvre ses portes. Elle dépend du Secours national. Elle doit accueillir des enfants victimes de la guerre, et de l’exode, la fuite sur les routes devant l’armée allemande.

À sa tête, une enseignante, Yvonne Hagnauer. Son mari, Roger, la rejoint ; il restera jusqu’en 1943. Tous deux sont syndicalistes, pacifistes, libertaires. Tous deux ont été chassés de l’enseignement public par les lois du régime de Vichy. Et tous deux croient à une autre école, qu’on appelle l’Éducation nouvelle : une école qui part de chaque enfant, de ses goûts, de ses talents.

Les premiers pensionnaires, ce sont les enfants que personne n’est venu chercher à la fin de l’été. Leurs parents ont disparu pendant l’exode. Ou ils sont partis en Allemagne. Ou ils les ont abandonnés.

Puis, à partir de 1942, arrivent d’autres enfants. Des enfants juifs, français et étrangers, contraints de se cacher. Des enfants de résistants. La maison compte une centaine d’enfants, et les enfants juifs en forment jusqu’aux deux tiers. D’après Yad Vashem, le mémorial de la Shoah, à Jérusalem, une soixantaine d’enfants juifs sont cachés ici de 1942 à 1944, pendant que leurs parents sont déportés.

{@glatigny} Sur votre gauche, un escalier descend vers la Grande Rue : l’escalier Albert-Glatigny. Glatigny était un poète du dix-neuvième siècle. Il est mort à Sèvres en 1873, à trente-trois ans. Jusqu’en 1938, cet escalier s’appelait la sente Avril, du nom des habitants d’une cour que l’on surnommait alors la cour des miracles. Continuez tout droit.

Comment cache-t-on soixante enfants ? D’abord, avec des papiers. À Sèvres, des complices fabriquent de faux papiers. Ensuite, avec des noms. Dans la maison, chacun, enfant ou adulte, porte un surnom, qu’on appelle un totem. Ainsi, pendant les visites officielles, personne ne révèle son identité. Yvonne Hagnauer, c’est Goéland. Roger, c’est Pingouin. Ils le resteront pour tous.

La maison se donne même un nom : la Petite République. Et une devise : « La liberté ou la mort ». Elle est affichée en bas de l’escalier. Bien en vue. Justement pour que les officiels en visite la voient.

Parmi les adultes aussi, il y a des cachés. Des opposants que le régime de Vichy pourchasse. Des jeunes gens qui refusent d’aller travailler de force en Allemagne. Et un jeune comédien, résistant, Marcel Mangel. Après la guerre, il deviendra célèbre dans le monde entier, sous un autre nom : le mime Marceau.

La vie de la maison suit l’Éducation nouvelle. On y fait de la céramique, de l’imprimerie, du dessin, de la danse, des marionnettes, du chant, de la musique, du jardinage. La chapelle des religieuses devient la salle commune. Des baraques servent d’ateliers. Les enfants apprennent à vivre ensemble, à partager, à prendre leurs responsabilités. Yvonne Hagnauer, elle, se démène pour trouver à manger, et pour soigner tout ce monde.

La guerre finit. Beaucoup d’enfants ne retrouvent pas leurs parents. Ils restent dans la maison. Beaucoup n’en partiront qu’adultes, au moment de se marier. En 1958, la maison s’installe à Meudon, dans une demeure plus grande, le château de Bussière. Mais elle garde son nom : la Maison d’enfants de Sèvres. Les Hagnauer la dirigent jusqu’à leur retraite, en 1971.

Ici, la ville achète le terrain en 1957. Elle y construit les écoles de la Croix-Bosset, qui ouvrent à la rentrée 1961.

Sèvres n’a pas oublié les Hagnauer. En 1974, Yvonne est reconnue Juste parmi les nations : c’est le titre que l’État d’Israël donne à ceux qui ont risqué leur vie pour sauver des Juifs. Elle est faite chevalier de la Légion d’honneur. Elle meurt onze ans plus tard.

Depuis, la Ville multiplie les hommages. Elle a inscrit le nom d’Yvonne dans l’escalier d’honneur de la mairie, avec ceux des trois autres Justes de Sèvres. Plus de six cents écoliers ont reçu une bande dessinée sur un enfant caché dans la maison. Le visage de Goéland a été peint sur la grande fresque du collège. Et en 2022, le conseil municipal vote, à l’unanimité, pour donner à l’école maternelle le nom de Goéland et Pingouin.

## Rue des Châtres-Sacs

{@chatres} Au bout de la rue, tournez à gauche dans la rue des Châtres-Sacs. Un drôle de nom. D’après la Ville, il rappellerait qu’autrefois, dans ce coin, on risquait de se faire voler sa bourse.

Laissons les Hagnauer, et revenons à l’eau. Autour de Paris, le blanchissage du linge fait vivre des villes entières. En 1900, on compte quatre cents blanchisseurs à Boulogne-Billancourt, cent à Rueil, soixante à Chaville. Chaville, c’est la ville voisine, en remontant la vallée. Son vieux quartier du Doisu, au bord du ru de Marivel, a été pendant cent cinquante ans le quartier des blanchisseurs, malgré les épidémies et les inondations. Dès 1686, on y trouve le blanchisseur de Madame la Dauphine, la belle-fille de Louis XIV.

{@coteau} Autrefois, sur ces coteaux, on faisait sécher le linge au vent. Le linge de qui ? Celui des riches maisons des coteaux et de Saint-Cloud, sur la route de Paris à Versailles. Mais aussi celui des barbiers, des bouchers, des restaurants, des hôpitaux. Sèvres était une ville de blanchisseurs. Avec l’arrivée du train, vers 1840, on cesse de faire sécher en plein air : on sèche dans des greniers fermés de claires-voies, des parois à lattes qui laissent passer l’air, et chauffés par une cheminée.

## Escalier Raymond-Gigot

{@gigot} Sur votre gauche, prenez l’escalier Raymond-Gigot, qui descend vers la Grande Rue. Prenez votre temps.

Raymond Gigot était un Sévrien, un « champion pédestre », écrit la Ville : un champion de course à pied. Il a aussi joué une fois en équipe de France de football, à dix-neuf ans. Sa famille s’était installée à Sèvres quand il était petit. Son père est maître d’armes : il enseigne l’escrime. Raymond meurt pour la France pendant la Première Guerre mondiale, le 25 septembre 1915. Son corps n’a jamais été retrouvé : sa mort n’est inscrite à Sèvres que trois ans plus tard. Son nom est gravé dans l’escalier d’honneur de la mairie, parmi ceux des Sévriens morts pour la France. Le même escalier où figure aujourd’hui le nom d’Yvonne Hagnauer.

En descendant l’escalier, vous descendez vers l’eau. Sèvres avait les deux choses qu’il faut à un blanchisseur : des clients, et de l’eau. L’eau des puits. L’eau du ru de Marivel. Et même l’eau des fossés de l’ancien château.

## Grande Rue

{@grande-rue-bas} En bas, tournez à gauche dans la Grande Rue. Restez sur ce trottoir jusqu’à la fin de la balade : vous n’aurez plus à traverser.

Au début du dix-neuvième siècle, personne n’a l’eau courante, ni de machine à laver. On donne son linge à une blanchisserie. À Sèvres, ce sont de petites entreprises, de dix à trente ouvriers. On trie le linge : le linge de lit d’un côté, le linge de corps de l’autre. Puis les laveuses le portent au lavoir. D’après les Archives de la ville, les chants et les invectives y rythment leurs journées. Le lavoir, c’est un lieu de travail, mais aussi un lieu où l’on se retrouve, où l’on parle, où l’on se dispute. Les laveuses n’y lavent pas seulement pour les blanchisseries : elles travaillent aussi pour des repasseuses, et les ménagères y viennent avec leur propre linge.

{@montespan} Bientôt, sur votre gauche, au numéro 164, un portail ouvre sur une cour pavée. C’est l’hôtel Montespan, construit vers 1650. Son nom complet : l’hôtel des Enfants de Madame de Montespan, la favorite de Louis XIV, qui lui a donné plusieurs enfants. Une tradition, que nous n’avons pas pu vérifier, veut qu’ils aient été élevés ici, par leur gouvernante, Madame de Maintenon. Au dix-neuvième siècle, la maison change de vie : elle devient un couvent, puis une fabrique de vermicelles. On surélève alors ses ailes. Le décor de sa chapelle a été démonté et transporté à Louveciennes. Les façades, le portail et le pavé de la cour sont protégés depuis 1974.

Revenons au lavoir. Le linge y trempe, on le savonne, on le brosse, on le bat au battoir. Puis on le met dans de grandes cuves, sous d’épais draps, avec de la cendre et une eau très chaude, chauffée au bois ou au charbon. Enfin, on le rince, toujours à la main.

Les hommes sont « chauffeurs » : ils surveillent les chaudières. Les femmes sont laveuses, ou repasseuses. Dans les années 1860, on invente à Sèvres une machine, la « dégueuleuse » : une grande caisse à huit côtés, posée en légère pente. Le linge la parcourt d’un bout à l’autre, et ressort par une ouverture. À la même époque, une quinzaine de blanchisseries s’équipent de machines à vapeur.

Le personnel est spécialisé, les gestes sont d’une grande précision. Le travail est pénible, mais le salaire reste correct : un franc par jour en 1850, nourriture comprise. Quatre francs en 1910.

À la fin du dix-neuvième siècle, Sèvres compte jusqu’à quatre-vingts blanchisseurs. En 1899, d’après l’Inventaire du patrimoine, un habitant sur dix travaille dans le blanchissage. Les blanchisseries se regroupent en trois endroits. En bas de Sèvres, près de la Seine, où l’on lave aussi sur des bateaux-lavoirs, amarrés au bord du fleuve. Au centre, autour de l’église. Et ici, à Gallardon, où vous arrivez. Partout, il y a des fontaines et des sources, et près des fontaines, des lavoirs communaux.

{@lorin} Un peu plus loin, aux numéros 156 et 154, là où se dressent aujourd’hui deux immeubles blancs, se trouvait la blanchisserie Lorin. Après la Première Guerre mondiale, le métier décline : il ne reste que 51 blanchisseries à Sèvres en 1918. Les ouvriers coûtent de plus en plus cher. Les riches clients parisiens se tournent vers Boulogne, Suresnes ou Puteaux, qui s’adaptent mieux aux nouvelles machines. L’eau courante arrive dans les maisons. Puis la machine à laver, et les laveries automatiques. La blanchisserie Lorin a été l’une des deux dernières de Sèvres, avec la blanchisserie Gervais, rue des Bois. Elles ont tenu jusqu’au début des années 2000.

{@gallardon} De l’autre côté de la rue, au numéro 123, il y avait la blanchisserie Drouard. Elle profitait du trop-plein d’une source, la source des Anettes. Aujourd’hui, sous la résidence, une eau claire coule toujours.

Juste à côté s’ouvre la rue de la Garenne. C’était le carrefour de Gallardon, le quartier des blanchisseurs : en 1899, plus de la moitié des 84 blanchisseries de Sèvres se trouvaient ici. Il y avait aussi un lavoir, le lavoir Gallardon. Tout près, rue Ernest-Morlet, du nom d’un maître blanchisseur, une blanchisserie industrielle avait son séchoir en bois et sa cheminée, sur un ancien pré qui servait d’étendoir au début du dix-neuvième siècle. Le métier avait même son journal : au début du vingtième siècle, une revue mensuelle, « Le Phare de la blanchisseuse », était publiée à Sèvres. Et quand on a refait le carrefour, les travaux ont éventré l’aqueduc souterrain du ru de Marivel.

{@peri} Sur votre droite s’ouvre la place Gabriel-Péri. Gabriel Péri était journaliste au quotidien L’Humanité, où il suivait la politique étrangère, et député de Seine-et-Oise. Résistant, il est arrêté par la police française, puis fusillé comme otage par les Allemands au Mont-Valérien, le 15 décembre 1941. Le Mont-Valérien est une colline à l’ouest de Paris, avec un fort. Entre 1941 et 1944, plus de mille résistants, opposants, otages et juifs y ont été fusillés.

{@pompe} Un peu plus loin, au numéro 118, sur votre gauche, une pompe subsiste dans la cour, d’après un dépliant de la Ville sur le ru de Marivel. Toute la Grande Rue est bâtie sur une couche de sable gorgée d’eau. Chaque maison avait son puits. Le ru de Marivel, lui, a d’abord traversé plusieurs blanchisseries. Puis on l’a recouvert, et il est devenu l’égout où l’on rejette les eaux usées.

{@vernant} Juste après, au numéro 112, sur votre gauche, une plaque. Jean-Pierre Vernant a vécu ici pendant cinquante-sept ans, jusqu’à sa mort, en 2007. Son père, directeur d’un journal, a été tué au front la même année que Raymond Gigot. Lui est reçu premier à l’agrégation de philosophie, à vingt-trois ans.

En juillet 1940, ce jeune professeur entre en résistance : avec son frère, il colle la nuit des tracts sur les murs de Narbonne. Puis il prend la tête des combattants de la Résistance en Haute-Garonne, sous un faux nom : le colonel Berthier. Le 19 août 1944, il entre dans Toulouse à la tête de ses hommes. Après la guerre, il devient l’un des grands spécialistes de la Grèce antique, professeur au Collège de France. Il est enterré à Sèvres. Le lycée de la ville porte son nom.

{@fin} Vous êtes revenu devant le numéro 110. Sous vos pas, l’eau du ru et des sources. Dans le coteau, les caves du vin du roi. Derrière un mur, des enfants cachés sous des noms d’oiseaux. Et sur cette façade, un homme qui a résisté sous le nom d’un colonel. Merci d’avoir marché avec moi.`,
};

// Coordonnées prises sur le tracé contrôlé (route-aller.json, route-retour.json) : adresses de la
// Base Adresse Nationale et voies OpenStreetMap projetées sur le tracé (scripts/walks/sevres/_anchors.mjs).
// Contrôle : node scripts/walks/mise-en-espace.mjs sevres
export const anchors = {
  "depart": { label: "Grande Rue, devant le n° 110", lat: 48.823058, lng: 2.207747 },
  "grande-rue": { label: "Grande Rue, vers l’église", lat: 48.823078, lng: 2.207775 },
  "odic": { label: "Grande Rue, face au square du Docteur-Odic", lat: 48.823224, lng: 2.207977 },
  "fontaine-amour": { label: "89 Grande Rue, ancienne fontaine d’Amour", lat: 48.823524, lng: 2.208389 },
  "onze-novembre": { label: "Traversée de la Grande Rue, place du 11-Novembre", lat: 48.82374, lng: 2.20873 },
  "passage": { label: "Bas de la place du 11-Novembre, passage vers l’église", lat: 48.823351, lng: 2.209091 },
  "chateau": { label: "Passage vers l’église, au-dessus de l’avenue de l’Europe", lat: 48.823426, lng: 2.209261 },
  "colombier": { label: "Place du Colombier, devant la porte de l’église Saint-Romain", lat: 48.823768, lng: 2.210015 },
  "eglise-rue": { label: "Rue de l’Église, le long de l’église", lat: 48.823813, lng: 2.210148 },
  "chevet": { label: "Rue de l’Église, derrière l’église", lat: 48.824104, lng: 2.210637 },
  "caves-entree": { label: "Grande Rue, traversée vers la rue des Caves du Roi", lat: 48.824221, lng: 2.210868 },
  "caves": { label: "Rue des Caves du Roi", lat: 48.824243, lng: 2.210514 },
  "brasserie": { label: "Rue des Caves du Roi, vers le milieu", lat: 48.824209, lng: 2.209515 },
  "pointe": { label: "Angle de la rue des Caves du Roi et de la ruelle de la Pointe", lat: 48.824585, lng: 2.2086 },
  "ville-davray": { label: "Rue de Ville-d’Avray", lat: 48.824408, lng: 2.20783 },
  "escalier-cb": { label: "Traversée de la rue de Ville-d’Avray, escalier de la Croix-Bosset", lat: 48.824479, lng: 2.207685 },
  "escalier": { label: "Escalier de la Croix-Bosset", lat: 48.824035, lng: 2.207895 },
  "croix-bosset": { label: "Haut de l’escalier, rue de la Croix-Bosset", lat: 48.823782, lng: 2.207908 },
  "plaque": { label: "14 rue de la Croix-Bosset, plaque d’Yvonne et Roger Hagnauer", lat: 48.823422, lng: 2.206465 },
  "depart-retour": { label: "14 rue de la Croix-Bosset", lat: 48.823415, lng: 2.206435 },
  "glatigny": { label: "Haut de l’escalier Albert-Glatigny", lat: 48.823023, lng: 2.20452 },
  "chatres": { label: "Coin de la rue de la Croix-Bosset et de la rue des Châtres-Sacs", lat: 48.822577, lng: 2.201527 },
  "coteau": { label: "Rue des Châtres-Sacs, sur le coteau", lat: 48.822098, lng: 2.20145 },
  "gigot": { label: "Haut de l’escalier Raymond-Gigot", lat: 48.821651, lng: 2.201272 },
  "grande-rue-bas": { label: "Bas de l’escalier, Grande Rue", lat: 48.821079, lng: 2.202038 },
  "montespan": { label: "164 Grande Rue, hôtel Montespan", lat: 48.821325, lng: 2.202796 },
  "lorin": { label: "154-156 Grande Rue, ancienne blanchisserie Lorin", lat: 48.821726, lng: 2.204782 },
  "gallardon": { label: "Face au 123 Grande Rue et à la rue de la Garenne, ancien carrefour de Gallardon", lat: 48.821829, lng: 2.205475 },
  "peri": { label: "Place Gabriel-Péri", lat: 48.822055, lng: 2.206263 },
  "pompe": { label: "118 Grande Rue", lat: 48.822375, lng: 2.206801 },
  "vernant": { label: "112 Grande Rue, plaque de Jean-Pierre Vernant", lat: 48.822601, lng: 2.207114 },
  "fin": { label: "Grande Rue, devant le n° 110", lat: 48.82304, lng: 2.207722 },
};

export const places = [
  {name: "Départ et arrivée : Grande Rue, devant le n° 110",lat: 48.823058,lng: 2.207747,position: 1},
  {name: "Église Saint-Romain, place du Colombier",lat: 48.823768,lng: 2.210015,position: 2},
  {name: "Rue des Caves du Roi",lat: 48.824243,lng: 2.210514,position: 3},
  {name: "Ancienne propriété Gravant",lat: 48.824585,lng: 2.2086,position: 4},
  {name: "Plaque d’Yvonne et Roger Hagnauer",lat: 48.823422,lng: 2.206465,position: 5},
  {name: "Hôtel Montespan",lat: 48.821325,lng: 2.202796,position: 6},
  {name: "Plaque de Jean-Pierre Vernant",lat: 48.822601,lng: 2.207114,position: 7},
];

const MERIMEE = (nom, ref) => ({
  reference: `Ministère de la Culture, base Mérimée, notice « ${nom} » (${ref})`,
  url: `https://pop.culture.gouv.fr/notice/merimee/${ref}`,
});
const VILLE = (titre, page) => ({
  reference: `Ville de Sèvres, « ${titre} »`,
  url: `https://www.sevres.fr/${page}/`,
});
const RU = {
  reference: "Association Espaces, avec la Société d’archéologie et d’histoire de Sèvres, dépliant « Sur les traces du ru de Marivel » (mai 2012), publié par la Ville de Sèvres",
  url: "https://www.sevres.fr/app/uploads/2021/01/depliant-ru-de-marivel.pdf",
};
const SEVRIEN_BLANCH = {
  reference: "Ville de Sèvres et Archives de la ville, « L’époque des blanchisseries à Sèvres », Le Sévrien n° 265, octobre 2023",
  url: "https://www.sevres.fr/app/uploads/2023/10/le-sevrien-265_octobre-2023_version-ok.pdf",
};
const SEVRIEN_2025 = {
  reference: "Ville de Sèvres, « Les enfants cachés et la Maison de Sèvres », Le Sévrien n° 282, mai 2025",
  url: "https://www.sevres.fr/app/uploads/2025/05/le-sevrien-mai-2025-web.pdf",
};
const SEVRIEN_2022 = {
  reference: "Ville de Sèvres, Le Sévrien n° 253, juin 2022 (plaque de Jean-Pierre Vernant ; mémoire des Hagnauer)",
  url: "https://www.sevres.fr/app/uploads/2022/05/253_le-sevrien_juin2022-web.pdf",
};
const RUES = {
  reference: "« Les rues de Sèvres », site d’un particulier (d’après Wikipédia, Henri Moreau, « Sèvres, rues et lieux-dits », 1989, et le service culturel de la mairie)",
  url: "http://sevres-92310.fr/pages/rues.html",
};
const WIKI = (titre) => ({
  reference: `Wikipédia, « ${titre} » (seule source trouvée)`,
  url: `https://fr.wikipedia.org/wiki/${encodeURIComponent(titre.replace(/ /g, "_"))}`,
  license: "CC BY-SA 4.0",
});

export const accessedOn = "2026-11-20";

export const sources = [
  { claim: "Tracé, longueurs, temps de marche, rues suivies, escaliers et traversées.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org/", license: "ODbL" },
  { claim: "Adresses le long du trajet et côté de la rue.", reference: "Base Adresse Nationale", url: "https://adresse.data.gouv.fr/", license: "Licence Ouverte 2.0" },
  { claim: "110 Grande Rue : maison de la seconde moitié du XVIIIe siècle, existant sur le cadastre de 1816.", ...MERIMEE("Maison, 110 Grande Rue", "IA00048526") },
  { claim: "Port de Sèvres et chemin pour la construction de Versailles ; rénovation du bourg en 1739 (alignement des maisons, réfection du vieux chemin) ; manufacture installée en 1756 à l’instigation de Madame de Pompadour.", ...VILLE("Histoire de Sèvres", "histoire-de-sevres") },
  { claim: "Ru de Marivel : de Versailles à la Seine à Sèvres, aujourd’hui dans le réseau d’égout ; place du 11-Novembre, ancien carrefour de la Forge, débouché du ru de Ville-d’Avray ; 89 Grande Rue, emplacement de l’ancienne fontaine d’Amour ; source Saint-Germain retrouvée en 2008, 45 m³/h, 12 à 13 °C, chauffage et rafraîchissement du collège depuis novembre 2011 ; pompe dans la cour du 118 Grande Rue, puits de toutes les maisons dans la couche de sables aquifères ; blanchisserie Drouard au 123 Grande Rue, source des Anettes, eau claire sous la résidence ; aqueduc éventré au carrefour Gallardon, débouché de la rue de la Garenne.", ...RU },
  { claim: "Charles Odic, maire de Sèvres, ancien déporté de Buchenwald ; premiers contacts avec Wolfenbüttel en 1958 ; jumelage en 1973.", ...RUES },
  { claim: "Hôtel de la Fontaine d’Amour : acheté en 1792 par Charpentier, beau-père de Danton ; source curative ; maison du jardinier dite Château-Gaillard ; détruit avant 1970.", ...MERIMEE("Hôtel de la Fontaine d’Amour et maison de Danton", "IA00048515") },
  { claim: "Danton, l’un des grands orateurs de la Révolution.", ...WIKI("Georges Jacques Danton") },
  { claim: "Fontaine d’Amour : abreuvoir pour les bêtes et lavoir pour les blanchisseuses, nom donné à l’escalier de la Fontaine d’Amour ; escaliers et sentes : plus de 3 000 marches, escalier Ernest-Chaplet (167 marches), escalier Croix-Bosset « enserré entre des bâtiments » ; escalier Albert-Glatigny, ancienne sente Avril jusqu’en 1938, « cour des miracles » ; nom des Châtre-Sacs ; escalier Raymond-Gigot, « champion pédestre sévrien mort pour la France en 1915 » ; fontaine Saint-Germain à l’est de l’église.", ...VILLE("Les escaliers et les sentes", "les-escaliers-et-les-sentes") },
  { claim: "Château fort : en contrebas de l’église entre deux bras du ru ; vers 1250 d’après A. Guilbert, XVe ou XVIe siècle d’après Lebeuf ; assiégé en 1589 ; tannerie en 1866 puis pensionnat ; caves et murs découverts et détruits en 1932 ; dallage de la cour au 19 rue Lecocq à 7 m de profondeur ; 1 à 7 avenue de l’Europe.", ...MERIMEE("Château fort", "IA00048508") },
  { claim: "Enceinte de 1580, portes de Paris et de Gallardon, détruites en 1683.", ...MERIMEE("Fortification d’agglomération", "IA00048556") },
  { claim: "Église Saint-Romain : date de 675 inscrite en 1893 par le curé Ambroise Brazillier, « hérésie archéologique » ; reconstruite entre 1150 et 1250 après la destruction par les Normands, base romane du clocher ; dédiée à saint Romain, protecteur des mariniers, dès 1504, d’abord à saint Jean-Baptiste ; chœur du XVIIIe légèrement dévié à gauche ; statue de saint Romain installée en 1901 au-dessus de la façade ; chapelle autrefois dédiée à sainte Véronique, patronne des blanchisseurs ; cloches Annette (1760), Albertine et Pierrette ; tableau de Paul Hippolyte Flandrin (1901), Jeanne d’Arc priant dans l’église de Sèvres, légende démentie, médaille d’argent au Salon de 1901.", ...VILLE("L’église Saint-Romain", "leglise-saint-romain") },
  { claim: "Chœur reçu en 1765 aux frais de Louis XV.", ...MERIMEE("Église paroissiale Saint-Romain-de-Blaye", "IA00048602") },
  { claim: "Statue au-dessus de la porte d’entrée, face à la place du Colombier ; date du clocher mal lisible sur image : vu par l’autrice sur Google le 20/11/2026.", reference: "Vérification de l’autrice sur images Google", url: "https://www.google.com/maps" },
  { claim: "Local de la Société d’archéologie et d’histoire de Sèvres : 2 place du Colombier.", reference: "Société d’archéologie et d’histoire de Sèvres, « Nos publications »", url: "https://sevres-associatif.fr/sahs/publications/" },
  { claim: "Caves du Roi : carrières du XVIe siècle, marchands de vin privilégiés du roi, Louis Darboulin et son « magasin de vin pour Sa Majesté et les Maisons Royales », fin à la Révolution ; 1851, Jean-Baptiste Reinert, brasseur de Metz, eau des étangs de Ville-d’Avray, cafés parisiens ; incendie de 1880 ; Brasseries de la Meuse (Adolphe Kreiss, Bar-le-Duc) en 1890, plus de 300 employés ; fin de la bière en 1950 ; bâtiments détruits entre 1970 et 1988 ; visites par la SAHS.", ...VILLE("Les Caves du Roi", "les-caves-du-roi") },
  { claim: "Caves du Roi : 30 galeries, dont une galerie royale (1740).", ...MERIMEE("Carrière, brasserie dite Caves du Roy, puis Brasserie de la Meuse", "IA00048557") },
  { claim: "Hôpital Saint-Jean fondé en 1858 grâce au don de Jean Reinert, brasseur.", ...MERIMEE("Hôpital Saint-Jean, hospice Brézin, orphelinat", "IA00048496") },
  { claim: "Maison Gravant : couvent des Célestins ; Jean Gosselin, marchand de vin parmi les vingt-cinq autorisés par Louis XV (1748) ; Louis-François Gravant, maître faïencier, secret de la pâte des frères Dubois (Chantilly), vendu à Vincennes pour 24 000 livres et une rente ; installé à Sèvres avec la manufacture ; entrée de la propriété à l’angle de la ruelle de la Pointe et de la rue des Caves ; jardin à la française jusqu’au coteau Croix-Bosset ; rue des Caves, ancienne route de Paris à Ville-d’Avray, étroite et escarpée ; demande de Marc-Antoine Thierry, baron de Ville-d’Avray, en 1776 ; rue percée en 1786-1787 dans la propriété de la Dame Gravant ; maison inscrite en 1977 ; au 14 rue de Ville-d’Avray, derrière la médiathèque.", ...VILLE("La Maison Gravant", "la-maison-gravant") },
  { claim: "Pas de large portail visible à l’angle de la ruelle de la Pointe : vérification de l’autrice sur Google le 20/11/2026 (d’où le passé).", reference: "Vérification de l’autrice sur images Google", url: "https://www.google.com/maps" },
  { claim: "Terrain du 14 rue de la Croix-Bosset : noviciat des pères assomptionnistes puis couvent des Oblates missionnaires de l’Assomption ; propriété de M. Allienne en 1940, mise en location ; école Croix-Bosset construite à cet endroit ; renommée « Goéland et Pingouin ».", reference: "Ville de Sèvres, « Histoire de nos écoles : école Goéland et Pingouin », février 2024", url: "https://www.sevres.fr/app/uploads/2024/03/histoire-goeland-et-pingouin_fevrier-2024_bd.pdf" },
  { claim: "Maison d’enfants de Sèvres : stages de pédagogie active et colonies du Secours national en 1941 ; octobre 1941, Yvonne Hagnauer, rejointe par Roger jusqu’en 1943 ; radiés par les lois de Vichy ; syndicalistes, pacifistes, libertaires, Éducation nouvelle ; premiers pensionnaires laissés à la fin de l’été ; enfants juifs à partir de 1942, une centaine d’enfants ; totems, Goéland et Pingouin ; proscrits de Vichy, réfractaires au STO, Marcel Mangel (le mime Marceau) ; arts, vie en communauté ; ravitaillement et soins ; 1958, château de Bussière à Meudon ; retraite en 1971 ; mort d’Yvonne Hagnauer en 1985, Légion d’honneur, médaille des Justes ; achat par la ville en 1957, écoles ouvertes en 1961.", ...VILLE("L’école Croix-Bosset", "lecole-croix-bosset") },
  { claim: "Maison d’enfants : ancien couvent désaffecté, maison du « Secours national Entr’aide d’hiver du Maréchal » ; jusqu’à deux tiers d’enfants juifs ; complicités à Sèvres pour les faux papiers ; totems pendant les visites officielles ; « Petite République », devise « La liberté ou la mort » affichée en bas de l’escalier ; après la guerre, enfants restés jusqu’à leur mariage ; à Meudon, la maison garde le nom de Maison d’enfants de Sèvres.", ...SEVRIEN_2025 },
  { claim: "Yvonne Hagnauer, Juste parmi les nations (1974) ; environ soixante enfants juifs cachés de 1942 à 1944.", reference: "Yad Vashem, base des Justes parmi les nations", url: "https://collections.yadvashem.org/en/righteous/4015183" },
  { claim: "Plaque Hagnauer posée en 2005 près de l’école maternelle ; nom d’Yvonne Hagnauer inscrit en 2015 dans l’escalier d’honneur de la mairie, avec les quatre Justes sévriens ; bande dessinée remise à plus de 600 écoliers en 2018 et 2019 ; visage de Goéland sur la fresque du collège en 2021 ; vœu unanime du conseil municipal du 19 mai 2022 pour le nom « Goéland et Pingouin » ; escalier Gigot reliant la Grande Rue au coteau Croix-Bosset ; plaque de Jean-Pierre Vernant posée le 14 mai 2022 au 112 Grande Rue, où il vécut de 1954 à 2007.", ...SEVRIEN_2022 },
  { claim: "Plaque Hagnauer présente, plaque Vernant présente, portail et cour pavée de l’hôtel Montespan, deux immeubles blancs aux 154-156 Grande Rue : vus par l’autrice sur Google le 20/11/2026.", reference: "Vérification de l’autrice sur images Google", url: "https://www.google.com/maps" },
  { claim: "Albert Glatigny, poète, mort à Sèvres le 16 avril 1873, à 33 ans.", reference: "Encyclopædia Britannica, « Albert-Alexandre Glatigny »", url: "https://www.britannica.com/biography/Albert-Alexandre-Glatigny" },
  { claim: "Raymond Gigot : une sélection en équipe de France de football (1905) ; mort le 25 septembre 1915, corps jamais retrouvé ; nom gravé dans l’escalier d’honneur de la mairie.", ...WIKI("Raymond Gigot") },
  { claim: "Blanchisseries : pas d’eau courante ni de machine à laver au début du XIXe siècle ; eau des puits, du ru de Marivel et des fossés de l’ancien château ; clientèle des coteaux, de Saint-Cloud, barbiers, bouchers, restaurants, hôpitaux ; entreprises de 10 à 30 ouvriers ; tri du linge ; lavoir, « chants et invectives » ; lavoirs de la fontaine Saint-Germain, de la fontaine d’Amour et de Gallardon ; essangeage, battoir, encuvage sous des « charniers », cendres, eau chauffée au bois ou au charbon, rinçage à la main ; séchage sur les coteaux, puis greniers à claires-voies et cheminées après l’arrivée du chemin de fer vers 1840 ; « dégueuleuse » créée à Sèvres dans les années 1860 ; machines à vapeur dans une quinzaine de blanchisseries entre 1856 et 1864 ; hommes chauffeurs, femmes laveuses ou repasseuses ; 1 franc par jour en 1850, nourriture incluse, 4 francs en 1910 ; 51 blanchisseries en 1918 ; eau courante, machine à laver, laveries ; deux survivantes jusqu’au début des années 2000 : Gervais, rue des Bois, et Lorin, 154-156 Grande Rue.", ...SEVRIEN_BLANCH },
  { claim: "84 blanchisseries à Sèvres en 1899, dont plus de la moitié dans le quartier de Gallardon.", ...MERIMEE("Usine de blanchiment", "IA00048554") },
  { claim: "Étendoirs sur les coteaux, blanchisseries en bas de vallée près d’une prise d’eau.", ...RU },
  { claim: "Hôtel Montespan, 164 Grande Rue : campagne de construction de 1650 ; inscription de 1974 (façades et toitures, clôture sur rue et portail, sol pavé de la cour) ; décor de la chapelle transféré à Louveciennes.", ...MERIMEE("Hôtel Montespan (ancien)", "PA00088151") },
  { claim: "Hôtel des Enfants de Madame de Montespan : couvent et fabrique de vermicelles au XIXe siècle, ailes surélevées ; décor de la chapelle classé en 1979 et transféré à Louveciennes.", ...MERIMEE("Hôtel des Enfants de Madame de Montespan", "IA00048512") },
  { claim: "Tradition selon laquelle Madame de Maintenon aurait élevé ici les enfants de Madame de Montespan.", reference: "Musée du patrimoine, « Hôtel Montespan (ancien) » (site non officiel ; dit comme une tradition)", url: "https://museedupatrimoine.fr/hotel-montespan-(ancien)-hauts-de-seine/57987.html" },
  { claim: "Madame de Montespan, favorite de Louis XIV, mère de plusieurs de ses enfants ; Madame de Maintenon, leur gouvernante.", ...WIKI("Madame de Montespan") },
  { claim: "Gabriel Péri : journaliste, député de Seine-et-Oise, fusillé comme otage au Mont-Valérien le 15 décembre 1941.", ...RUES },
  { claim: "Gabriel Péri parmi les fusillés du Mont-Valérien.", ...SEVRIEN_2025 },
  { claim: "Jean-Pierre Vernant : agrégé de philosophie, professeur à Toulouse ; résistance dès juillet 1940, tracts collés la nuit à Narbonne avec son frère ; chef départemental des FFI de Haute-Garonne, alias Berthier ; entrée dans Toulouse le 19 août 1944 à la tête de ses hommes ; spécialiste de la Grèce antique, professeur au Collège de France (1975) ; mort le 9 janvier 2007 à Sèvres, où il est inhumé ; compagnon de la Libération.", reference: "Musée de l’Ordre de la Libération, « Jean-Pierre Vernant »", url: "https://www.ordredelaliberation.fr/fr/compagnons/jean-pierre-vernant" },
  { claim: "Lycée Jean-Pierre Vernant, à Sèvres.", reference: "OpenStreetMap", url: "https://www.openstreetmap.org/", license: "ODbL" },
  { claim: "Caves du Roi : accès par de larges ouvertures à flanc de coteau ou par les maisons ; propriété organisée autour d’une cour carrée (maison de maître, logements, écurie, tonnellerie, potagers) ; revente par Reinert en 1873 à une société de bière viennoise ; affaiblissement par l’incendie de 1880 ; vente en 1890 aux Brasseries de la Meuse d’Adolphe Kreiss, déjà à la tête d’une brasserie à Bar-le-Duc ; malterie et atelier de jus de fruits (Vivor).", ...VILLE("Les Caves du Roi", "les-caves-du-roi") },
  { claim: "Célestins propriétaires de terres à Sèvres, partageant le territoire avec les seigneurs de Longueuil.", ...VILLE("La Maison Gravant", "la-maison-gravant") },
  { claim: "Château fort assiégé en 1589 par Jacques de Longueil.", ...MERIMEE("Château fort", "IA00048508") },
  { claim: "Escalier du Parc, près de l’hôtel de ville : « les 144 marches » au XIXe siècle, 140 aujourd’hui.", ...VILLE("Les escaliers et les sentes", "les-escaliers-et-les-sentes") },
  { claim: "Pédagogie active : « centres d’entraînement aux méthodes de Pédagogie active » (stages de 1941). L’explication « apprendre en faisant » est une définition générale du terme, ajoutée pour l’oreille.", ...VILLE("L’école Croix-Bosset", "lecole-croix-bosset") },
  { claim: "Blanchisseurs en 1900 : 400 à Boulogne-Billancourt, 100 à Rueil, 60 à Chaville, 55 à Sèvres ; 80 à Sèvres entre 1870 et 1890 ; trois zones (bas de Sèvres et bateaux-lavoirs, centre, place de Gallardon) ; fontaines, sources et lavoirs communaux ; laveuses travaillant aussi pour des repasseuses, ménagères au lavoir ; personnel spécialisé, gestes précis ; travail pénible, salaire convenable ; déclin : main-d’œuvre plus chère, clientèle bourgeoise parisienne vers Boulogne, Suresnes, Puteaux.", ...SEVRIEN_BLANCH },
  { claim: "Le Doisu, à Chaville : quartier des blanchisseurs (une centaine) pendant 150 ans malgré épidémies et inondations ; en 1686, J. Vaultier, blanchisseur de Madame la Dauphine ; ru de Marivel traversant plusieurs blanchisseries avant d’être comblé et de recevoir les eaux usées (Sévrien) ; Le Phare de la blanchisseuse, revue mensuelle éditée à Sèvres au début du XXe siècle.", ...RU },
  { claim: "Ru de Marivel d’abord traversant plusieurs blanchisseries, puis comblé et devenu le rassemblement des eaux usées.", ...SEVRIEN_BLANCH },
  { claim: "Un habitant sur dix blanchisseur à Sèvres en 1899.", ...MERIMEE("Fontaine de dévotion Saint-Germain, lavoir", "IA00048555") },
  { claim: "Rue Ernest-Morlet : Ernest-Joseph Morlet, maître blanchisseur à Sèvres.", ...RUES },
  { claim: "9 rue Ernest-Morlet : blanchisserie industrielle avec séchoir en bois et cheminée, à l’emplacement d’un pré servant d’étendoir en 1810, quartier de Gallardon.", ...MERIMEE("Usine de blanchiment", "IA00048554") },
  { claim: "Raymond Gigot : famille installée à Sèvres en 1889, père maître d’armes ; sélection le 7 mai 1905 (né le 11 mai 1885) ; décès enregistré à Sèvres en octobre 1918 ; nom gravé parmi les Sévriens morts pour la France.", ...WIKI("Raymond Gigot") },
  { claim: "Gabriel Péri : responsable de la politique étrangère de L’Humanité, arrêté par la police française.", ...RUES },
  { claim: "Mont-Valérien : colline de l’ouest parisien avec un fort ; 1 009 résistants, opposants, otages et juifs fusillés de 1941 à 1944.", ...SEVRIEN_2025 },
  { claim: "Jean-Pierre Vernant : né le 4 janvier 1914 ; père, directeur du journal Le Briard, tué au front en 1915 ; reçu premier à l’agrégation de philosophie en 1937.", reference: "Musée de l’Ordre de la Libération, « Jean-Pierre Vernant »", url: "https://www.ordredelaliberation.fr/fr/compagnons/jean-pierre-vernant" },
  { claim: "Jean-Pierre Vernant a vécu 57 ans au 112 Grande Rue, de 1954 à 2007.", ...SEVRIEN_2022 },
];
