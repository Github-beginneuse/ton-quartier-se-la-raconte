// Balade « Branly » : boucle au départ du 48 rue Branly, à Colombes (92).
// Fil rouge : les plaques de rue racontent le quartier. Des savants (Branly, Pierre Curie, Lavoisier),
// deux fusillés du Mont-Valérien en 1941 (Gabriel Péri, Honoré d'Estienne d'Orves), et un coteau de
// vignes devenu un quartier de pavillons (rues Moslard, de Chatou, de l'Agriculture, des Gros-Grès).
// Écrite selon docs/charte-ecriture.md, à partir de fiche-recherche.md validée par l'autrice le 13/11/2026.
// Sans marche test : vérifications sur images (Panoramax, et Google Street View par l'autrice), voir la fiche.
// Réserve : aucune source ne dit quand ni pourquoi les rues ont reçu des noms de savants ; le texte le dit.
//
// Boucle, aller et retour différents (route-aller.json, route-retour.json ; route.json = les deux).
//   aller  1 301 m, 17 min : rue Branly, rue Pierre-Curie, rue Gabriel-Péri, rue Moslard,
//          rue d'Estienne-d'Orves
//   sur place ~4 min : carrefour de la rue Colbert, mosaïques du n° 42 et porte du n° 40
//   retour 629 m, 8 min : rue Colbert, rue des Gros-Grès, rue Pierre-Curie, rue Branly
// Une ligne commençant par "## " devient un intertitre. Chaque fait est rattaché à une source.
// Repères de mise en espace ({@lieu}, {arrêt}, {reprise}, {attendre}, {vérifier}) : scripts/walks/anchors.mjs.

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";

export const walk = {
  slug: "colombes-branly",
  title: "De la rue Branly à la rue Colbert : ce que racontent les plaques de rue de Colombes",
  neighborhood: "Colombes (92), quartier du Plateau",
  // Aller 17 min + sur place ~4 min + retour 8 min, plus le court arrêt devant l'église.
  durationMinutes: 30,
  distanceMeters: 1930,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons. La rue Gabriel-Péri et la rue d’Estienne-d’Orves sont passantes : vous les longez sans avoir à les traverser. Le trajet ne comporte pas d’escalier.",
  thingsToSpot: [
    "Les plaques des rues : Branly, Pierre-Curie, Lavoisier, Gabriel-Péri, d’Estienne-d’Orves, Colbert",
    "L’église du Sacré-Cœur, rue Gabriel-Péri",
    "Le pavillon du 91 rue Moslard, avec son tilleul",
    "Les mosaïques à fleurs du 42 rue Colbert",
    "La porte en fer forgé et en verre du 40 rue Colbert",
    "L’immeuble de brique du 70 rue Colbert",
  ],
  intro: `## Rue Branly

{@depart}{arrêt} Vous êtes rue Branly, à Colombes, devant le numéro 48. Avant de partir, cherchez des yeux une plaque de rue. Ce nom, vous le connaissez peut-être grâce à un quai et à un musée, à Paris, au bord de la Seine. Mais qui est-ce ?

Édouard Branly est un physicien. C’est aussi un médecin. Il naît à Amiens, au milieu du dix-neuvième siècle, et il enseigne à Paris, à l’Institut catholique. En novembre 1890, dans son laboratoire, il réussit une expérience décisive, avec un petit tube rempli de limaille de métal. Ce tube, on l’appelle le cohéreur. Retenez ce mot : sans lui, pas de radio.

Cette balade dure une trentaine de minutes. C’est une boucle : elle vous ramène ici même. Le principe est simple. Nous allons lire les plaques des rues. Dans ce quartier, elles racontent trois histoires. Une histoire de savants. L’histoire de deux hommes, fusillés la même année. Et l’histoire d’un coteau de vignes, devenu un quartier de pavillons.

{@rue-branly}{reprise} Mettez-vous en route. Suivez la rue Branly dans le sens où les numéros montent, jusqu’à la première rue, toute proche : la rue Pierre-Curie.

Revenons à notre tube de limaille. Neuf ans après l’expérience de Branly, un Italien, Guglielmo Marconi, s’en sert pour réussir les premières liaisons de télégraphie sans fil. Des messages traversent l’air, sans aucun câble. La radio est en train de naître, et Branly est l’un de ses pères. Toute sa vie, pourtant, il doit se battre pour obtenir de bonnes conditions de travail. Il meurt à quatre-vingt-quinze ans. La France lui offre des funérailles nationales, à Notre-Dame de Paris. La messe est célébrée par un cardinal, le cardinal Verdier. Retenez son nom, à lui aussi : vous allez le retrouver dans quelques minutes.

## Rue Pierre-Curie

{@rue-pierre-curie} Au coin, tournez à droite, dans la rue Pierre-Curie. Un deuxième savant. Et ce n’est pas le dernier.

Pierre Curie, on le connaît surtout comme le mari de Marie. C’est un peu injuste. Il a tout juste vingt ans quand, avec son frère aîné, Jacques, il fait une découverte étonnante. Quand on presse certains cristaux, comme le quartz, ils produisent de l’électricité. Cela porte un nom savant : la piézoélectricité. Les deux frères en tirent un instrument de mesure très précis. C’est avec cet instrument que Marie fera, plus tard, ses propres mesures.

Puis vient le travail à deux. Pierre et Marie Curie étudient d’étranges rayonnements. En 1903, ils reçoivent ensemble le prix Nobel de physique, qu’ils partagent avec un troisième savant, Henri Becquerel. Trois ans plus tard, un jour d’avril, à Paris, Pierre Curie veut traverser une rue encombrée. Il court pour éviter un fiacre. Il se heurte au cheval d’un lourd camion, chargé de près de quatre tonnes. Il meurt sur le coup. Il a quarante-six ans.

{@rue-edouard-vaillant} Vous croisez la rue Édouard-Vaillant. Tiens, celui-là n’est pas un savant. Quoique. Édouard Vaillant est ingénieur, et docteur en médecine. Mais c’est la politique qui remplit sa vie. En 1871, pendant la Commune de Paris, il est chargé de l’instruction publique. La Commune est écrasée. Il s’enfuit à Londres, et il est condamné à mort en son absence. Il y reste neuf ans, et il y exerce la chirurgie. Après l’amnistie, il rentre en France. Il devient député, et l’une des grandes voix du socialisme, aux côtés de Jean Jaurès. Il défend la journée de huit heures, et l’assurance contre la maladie et le chômage.

Branly, Curie. Et tout autour de vous, d’autres rues portent des noms de savants : Lavoisier, Laplace, le docteur Roux, Parmentier, Buffon, Arago. Qui les a choisis, et quand ? Les archives de la ville le savent sûrement. Nous, nous ne l’avons pas trouvé.

## Rue Gabriel-Péri

{@eglise}{arrêt} Vous arrivez au bout de la rue. Devant vous, une rue plus large, plus passante : la rue Gabriel-Péri. Arrêtez-vous au coin, sans traverser. De l’autre côté, un peu sur votre gauche : l’église du Sacré-Cœur. Regardez sa façade. Un enduit clair, de la pierre sur les côtés, et pas de grand clocher. Une église discrète.

Une première église est bâtie ici en 1900. Une trentaine d’années plus tard, on décide de l’agrandir. À Paris, un cardinal vient de lancer une grande œuvre, pour bâtir et entretenir des églises dans toute la banlieue. On l’appelle les Chantiers du Cardinal. Ce cardinal, c’est Verdier. Celui-là même qui célébrera les funérailles d’Édouard Branly. Grâce aux Chantiers, deux frères architectes, Robert et André Duthoit, prolongent l’église : ils lui ajoutent un transept et un chœur, en brique. Pendant la guerre, des bombardements alliés l’endommagent. Elle est toujours là.

{@rue-gabriel-peri}{reprise} Reprenez votre marche : tournez à droite, dans la rue Gabriel-Péri, et restez sur ce trottoir.

Cette rue est l’une des plus anciennes de Colombes. Bien avant les maisons, c’était un chemin de campagne, celui qui menait au village voisin, Nanterre. D’ailleurs, jusqu’en 1944, elle s’appelle tout simplement la rue de Nanterre. Vous y verrez peu de bâtiments très anciens. Pendant la guerre de 1870, Paris est assiégé par l’armée prussienne, et Colombes est dévastée.

Ce chemin de campagne a fait carrière. Il est devenu un morceau d’une très longue route, l’ancienne nationale 186, qui fait le tour complet de Paris, par la banlieue.

{@avenue-trasbot} Vous croisez l’avenue Trasbot, et bientôt l’avenue du Plateau. Le Plateau : c’est le nom du quartier. Vous êtes en effet sur une hauteur. Tout en haut de la colline, à quarante-quatre mètres, se dressait autrefois un moulin, le moulin Barbu. Pendant le siège de l’armée prussienne, au dix-neuvième siècle, les soldats français y installent des canons, pour surveiller la Seine et, sur l’autre rive, Argenteuil, où sont les Prussiens.

En 1944, donc, la rue change de nom. Elle prend celui de Gabriel Péri. Un journaliste, responsable de la politique étrangère à « L’Humanité », le quotidien du Parti communiste. C’est aussi un député, élu de l’autre côté de la Seine, à Argenteuil justement. Au printemps 1941, il est arrêté par la police française, puis transféré dans une prison tenue par les Allemands. En décembre, il est fusillé comme otage, avec des dizaines d’autres, au Mont-Valérien, le fort de Suresnes, à quelques kilomètres d’ici. Il a trente-neuf ans.

{@claret}{vérifier} Regardez sur votre gauche, de l’autre côté de la rue, vers le numéro 314. Si vous y voyez un bâtiment de brique rouge, avec un fronton au centre, c’est un ancien atelier. Il est construit en 1926 pour la maison Claret, qui fabrique des équipements industriels. Car ce quartier de pavillons a aussi été un quartier d’ateliers.

{@rue-lavoisier} Juste avant le carrefour, une petite rue part sur la gauche, de l’autre côté : la rue Lavoisier. Encore un savant. Lavoisier, c’est le chimiste qui donne son nom à l’oxygène. Il est aussi fermier général, c’est-à-dire collecteur d’impôts pour le roi. Sous la Révolution, cela lui coûte la vie : il est guillotiné. Sa rue, elle, a une particularité. C’est un morceau de l’ancien chemin de Nanterre, resté là le jour où l’on a redressé la grande rue.

## Rue Moslard

{@rue-moslard} Au carrefour, tournez à droite, dans la rue Moslard. Vous allez la suivre un bon moment : elle file tout droit sur plus de cinq cents mètres.

Moslard. Cette fois, ni savant, ni héros. Alors, qui ? Pour le comprendre, il faut effacer les maisons. Toutes. Imaginez, à la place, un coteau en plein soleil, tourné vers le sud. Et sur ce coteau, des vignes. Oui, des vignes, à Colombes. Sur le cadastre de 1852, ce versant en est couvert. Les parcelles sont de longues bandes étroites : une centaine de mètres de long, pour vingt de large. À chacun sa lanière de vigne.

Des vignes, des vergers, des potagers. Et des cerisiers. La tradition raconte que le chansonnier Jean-Baptiste Clément, qui a habité Colombes, s’est souvenu de ses cerisiers en écrivant « Le Temps des cerises ». Sa famille, d’ailleurs, est du pays : des meuniers. Son père serait né ici, au moulin Barbu, celui de la colline.

À l’époque, les meuniers forment un clan serré, qui règne sur les moulins et sur les vignes. Les Barbu, qui ont donné leur nom au moulin, sont tonneliers et vignerons. Le vin, ici, c’est une affaire de familles. Et la vigne résiste longtemps. Au début du vingtième siècle, il en reste encore plus de quatre hectares dans la commune. Chaque hectare donne un peu plus de deux mille litres de vin.

Puis Paris se rapproche. En 1854, une gare ouvre à Colombes, sur une ligne qui mène à la gare Saint-Lazare. Dans les années 1880, de gros propriétaires achètent les terrains de ce coteau. Ils y tracent un chemin, au milieu des vignes. Ce chemin, vous marchez dessus.

{@moslard-vaillant} Vous recroisez la rue Édouard-Vaillant.

En 1894, les propriétaires cèdent leur chemin à la commune. Quatre ans plus tard, son prolongement, jusqu’à la grande rue que vous venez de quitter, est cédé à son tour. Et en 1900, le tout reçoit un nom : rue Moslard. Pourquoi Moslard ? Ce serait, tout simplement, le nom d’un propriétaire. Il aurait habité un peu plus bas dans la rue, au numéro 119. On ne sait presque rien de lui. Mais son nom est resté, sur les plaques, et jusque dans le nom officiel du quartier.

C’est ainsi que naissent beaucoup de rues de Colombes. Pas par un grand plan, décidé d’en haut. Mais terrain après terrain, chemin après chemin. Regardez autour de vous : aucune maison ne ressemble à sa voisine. De la pierre meulière, de la brique, de l’enduit. Un pavillon, puis un petit immeuble, puis un autre pavillon. Colombes est aujourd’hui la première commune de pavillons de toute la proche banlieue de Paris.

Dans le quartier, vous verrez aussi de drôles de plaques : avenue Marie-Alexandrine, avenue Albertine, avenue Henri-Jeanne. Des prénoms. Ailleurs dans Colombes, on connaît un lotissement dont les dix maisons ont été baptisées de prénoms. Ici, on peut le supposer, sans en être sûr : ce sont les prénoms de ceux qui ont découpé ces terrains, ou de leurs enfants.

{@moslard-gros-gres} Vous croisez la rue des Gros-Grès. Dans cette rue, il y a un siècle, on fabrique des voitures. Un constructeur, Louis Chenard, y produit une petite série d’automobiles soignées. En 1924, il prend le départ des Vingt-Quatre Heures du Mans, avec son frère Émile. Ils s’arrêtent au treizième tour. Huit ans plus tard, c’est la faillite.

En 1921, un avion photographie le quartier. Sur l’image, les cultures et les vergers sont encore là. Mais ils sont partout morcelés par les pavillons. En une génération, la campagne est devenue la banlieue.

Colombes grandit tellement qu’elle se coupe en trois. Deux de ses quartiers deviennent des communes à part entière : Bois-Colombes d’abord, puis La Garenne-Colombes, en 1910. Sans ces deux séparations, la ville compterait aujourd’hui à peu près autant d’habitants qu’Amiens. Amiens, la ville natale d’Édouard Branly.

Vous marchez maintenant dans ce que l’on appelait « les Vas » : un sol aride, plein de cailloux. Mais un versant tourné vers le midi. Une mauvaise terre, et un bon coin pour la vigne.

{@moslard-chatou} Voici le croisement de la rue de Chatou. Elle aussi est née des vignes : les propriétaires la percent en 1891, au beau milieu de leurs parcelles. Pourquoi ce nom ? Aucun document ne l’explique. Mais regardez dans quelle direction elle part, sur votre droite : prolongez-la tout droit sur six kilomètres, et vous arrivez à Chatou.

Ce carrefour a eu son heure de gloire. En 1913, tout près d’ici, au numéro 63 de cette rue, ouvre un cinéma. Il s’appelle le Pierrot blanc, et sa façade porte l’image d’un Pierrot. Imaginez les habitants des pavillons, venant voir ici leurs premiers films. Le cinéma a disparu. Au coin, sur les cartes postales anciennes, on voit aussi une boutique de vins et liqueurs. Après les vignes, le marchand de vin.

Car le quartier n’est pas fait que de pavillons. Vers 1900, de petites industries s’installent, dans des hangars, entre les maisons. Dans une rue voisine, on fabrique même du celluloïd, la matière des premiers films de cinéma. Une matière très dangereuse : l’usine est vendue au bout de trois ans. Cette rue s’appelait alors la rue des Poules. En 1911, une fabrique d’accumulateurs électriques réclame un nom moins paysan. La rue des Poules devient la rue de Bellevue. Les plaques, vous le voyez, sont aussi une affaire d’image.

{@moslard-agriculture} Vous croisez la rue de l’Agriculture. Joli nom, pour une rue de ville. Elle est créée en 1888. Non loin d’ici, il y a aussi une rue de l’Industrie. Peut-être les élus de l’époque ont-ils voulu rendre hommage aux deux.

{@moslard-91} Juste après, cherchez le numéro 91. Un pavillon à un étage : des murs enduits, de la brique rouge autour des fenêtres, une petite marquise au-dessus de la porte. Devant, un arbre taillé court : un tilleul. Sur les cartes postales d’il y a un siècle, ce pavillon est déjà là, avec ses tilleuls. Il n’a presque pas changé.

{@moslard-102}{vérifier} Vous arrivez au bout de la rue Moslard. À l’angle, levez les yeux vers le grand immeuble de brique claire. Il date des années 1930, et il a l’élégance de son époque, celle de l’Art déco. Des fenêtres en avancée, que l’on appelle des bow-windows. De grands arcs, tout en haut. Un long balcon au dernier étage. Après le temps des pavillons, voici celui des immeubles.

## Rue d’Estienne-d’Orves

{@rue-estienne-d-orves} Tournez à droite, dans la rue d’Estienne-d’Orves, et restez sur ce trottoir. C’est la deuxième rue passante de la balade. Et c’est, comme la rue Gabriel-Péri, un très vieux chemin. Celui-ci menait à Versailles, en passant par Nanterre et Rueil.

Comme la rue Gabriel-Péri, aussi, elle porte le nom d’un homme fusillé en 1941. Pourtant, tout semble les opposer. Gabriel Péri est un journaliste communiste. Honoré d’Estienne d’Orves est un officier de marine, ancien élève de l’École polytechnique. Dans sa jeunesse, il est proche de l’Action française, le mouvement royaliste.

Après la défaite de 1940, il choisit la France libre. Quelques jours avant Noël, il traverse la Manche à bord d’un petit chalutier. Il débarque à la pointe de la Bretagne, et s’installe à Nantes. Sa mission : monter un réseau de renseignement. Le réseau s’appelle Nemrod. Avec lui, un jeune radio alsacien, chargé des liaisons.

Ce radio est un traître. Il travaille pour le contre-espionnage allemand. Un mois après le débarquement, d’Estienne d’Orves est arrêté, puis tout son réseau avec lui. À la fin du mois d’août, il est fusillé au Mont-Valérien, avec deux de ses compagnons. Il a quarante ans. Après la guerre, il est fait compagnon de la Libération. Et à l’École polytechnique, le grand hall porte aujourd’hui son nom.

Trois mois et demi après d’Estienne d’Orves, au même endroit, c’est le tour de Gabriel Péri. Le marin venu du royalisme, et le député communiste. Deux hommes que tout séparait, morts la même année, dans le même fort. Colombes a donné leurs noms à deux de ses plus vieux chemins : celui de Nanterre, et celui de Versailles.

De Gabriel Péri, il reste aussi une expression, que vous avez sûrement déjà entendue : « les lendemains qui chantent ». Elle vient de sa dernière lettre, écrite avant de mourir.

La guerre, Colombes l’a connue de près, et plus d’une fois. Le siège de 1870, vous le savez. En mars 1915, c’est un dirigeable allemand, un Zeppelin, qui lâche plusieurs bombes sur la ville. Et pendant la Seconde Guerre mondiale, les bombardements alliés touchent le quartier : l’église du Sacré-Cœur, vous vous en souvenez, en garde la trace.

{@avenue-fernez} De petites voies partent de chaque côté : l’avenue Fernez, l’avenue Roncevaux. On les appelle des avenues. Ce sont de simples allées, entre les pavillons, et certaines sont privées. Roncevaux : c’est là que meurt le chevalier Roland, le neveu de Charlemagne, dans la Chanson de Roland. C’est ce que l’on appelle une chanson de geste : un long poème du Moyen Âge, qui raconte les exploits d’un héros. Et à quelques rues d’ici, il y a aussi une avenue Durandal, du nom de l’épée de ce chevalier. Quelqu’un, dans ce quartier, aimait les chansons de geste.

{@arrivee} Vous arrivez à un carrefour : celui de la rue Colbert. Arrêtez-vous au coin, sans traverser. C’est ici que nous faisons halte.`,
  tour: `## Les mosaïques de la rue Colbert

{@arrivee-sur-place} Regardez les deux grands immeubles de brique, jaune et rouge, de part et d’autre de la rue que vous venez de suivre. Commencez par celui dont le rez-de-chaussée est rayé de bandes noires et blanches. C’est le numéro 42 de la rue Colbert.

Levez les yeux jusqu’au premier étage. Au-dessus de chaque fenêtre, un arc de brique rouge. Et entre les arcs, regardez bien : des fleurs, des feuilles, des tiges, sur un fond doré. Ce n’est pas de la peinture. Ce sont des mosaïques. Il y en a aussi autour de la porte d’entrée. ${PAUSE}

L’immeuble est l’œuvre d’un architecte, Ulrich Moulin. Pour ces mosaïques, il reprend une technique mise au point par un céramiste célèbre, Alexandre Bigot. Bigot est d’abord un chimiste. Il se passionne pour le grès, une céramique très dure, et pour ses émaux. Vers 1900, c’est lui qui travaille avec les architectes les plus audacieux de Paris, ceux de l’Art nouveau. Sa technique est astucieuse. Les tiges, les pétales, les feuilles sont de petites pièces fabriquées à l’avance. Et le fond est comblé avec des éclats de grès cassé. Rien ne se perd.

Regardez aussi tout en haut : aux deux derniers étages, la brique change de couleur et dessine une large frise. L’architecte a soigné chaque détail, comme pour un immeuble de Paris.

{@colbert-40} Tournez-vous maintenant vers l’autre immeuble de brique, le numéro 40. Cherchez sa porte d’entrée. Elle est en fer forgé et en verre, arrondie en haut, et son dessin est tout en courbes. ${PAUSE}

Vous avez fait les deux tiers du chemin. Vous avez croisé des savants, et deux fusillés. Pour le retour, il reste un ministre, et un mystère : celui des Gros-Grès.`,
  anecdotes: `## Rue Colbert

{@rue-colbert-retour}{reprise} Reprenez votre marche. Engagez-vous dans la rue Colbert, en passant devant les mosaïques du numéro 42. La rue d’Estienne-d’Orves reste dans votre dos.

Colbert. Vous connaissez ce nom : c’est le grand ministre du roi Louis XIV. Pendant près de vingt ans, il tient les finances du royaume, et aussi la marine. Il veut développer le commerce et l’industrie. Il crée des fabriques, il accorde des monopoles, il multiplie les règlements. On a même fait un mot de son nom, le colbertisme : quand l’État se mêle de diriger l’économie.

L’industrie, justement. Au début du vingtième siècle, de grandes usines s’installent à Colombes. On y fabrique des pneus, des avions, des téléphones, des moteurs, et même des parfums, ceux de la maison Guerlain. Pour loger les ouvriers, on bâtit, entre les deux guerres, de grands ensembles de logements à bon marché. Et en 1924, le monde entier regarde Colombes : son stade accueille les Jeux olympiques.

Mais cette rue est bien plus vieille que son nom. Regardez-la : elle n’est pas droite, elle tourne doucement. C’est l’un des quatre vieux chemins du quartier, un chemin courbe, qui venait de Paris et menait à la Seine, jusqu’à un bac. Un bac, c’est un bateau plat, qui fait passer les gens d’une rive à l’autre. Celui-là traversait vers Bezons, à cent mètres du pont d’aujourd’hui. Le premier pont, lui, n’est construit qu’en 1811.

Faisons le compte. Rue Gabriel-Péri : le chemin de Nanterre. Rue d’Estienne-d’Orves : le chemin de Versailles. Rue Colbert : le chemin du bac. Les noms ont changé, les chemins sont restés.

En ce temps-là, Colombes est un village. Un livre de 1841 le décrit comme un « joli village », entre Asnières et Argenteuil, peuplé de maisons de campagne, où les riches Parisiens viennent passer les beaux jours. Il compte alors mille sept cents habitants.

Et bien avant, le village a eu une habitante illustre : une reine d’Angleterre. Henriette-Marie, fille du roi Henri IV, veuve du roi Charles Ier. Elle passe les douze dernières années de sa vie au château de Colombes. Son neveu, Louis XIV, vient l’y consulter sur les affaires anglaises. Louis XIV, le roi de Colbert : nous y revoilà. Le château, lui, est rasé pendant la Révolution.

{@colbert-agriculture} Vous recroisez la rue de l’Agriculture. Regardez au coin : une boulangerie. Sur une carte postale de 1910, elle est déjà là. Plus d’un siècle que l’on vient chercher son pain à ce carrefour.

{@colbert-70} Un peu plus loin, guettez le numéro 70. Un immeuble de brique claire. Regardez comme le maçon a joué avec les couleurs : la brique rouge dessine des frises, et souligne les fenêtres. Une partie de la façade s’avance au-dessus du trottoir : c’est un bow-window, posé sur un support sculpté. Et la porte a droit, elle aussi, à son décor. La Ville de Colombes compte cet immeuble parmi ses bâtiments remarquables.

Car la Ville a dressé la liste de ce qu’elle veut protéger. On y trouve de tout : les fermes de l’ancien bourg, des maisons de campagne, de petits pavillons, des immeubles de brique comme celui-ci, des usines. Tout ce qui raconte comment un village est devenu une ville.

{@colbert-chatou} Vous recroisez la rue de Chatou. Souvenez-vous : les vignes, le cinéma, le marchand de vin. Ici aussi, sur les cartes postales anciennes, il y avait un café, qui vendait du tabac, des vins et des liqueurs. La boucle se referme.

Revenons une dernière fois au siège de 1870. Quand les Prussiens approchent, les habitants de Colombes s’enfuient vers Paris. Et à la mi-septembre, on fait sauter les trois ponts sur la Seine, pour barrer la route à l’ennemi. Parmi eux, le pont du chemin de fer d’Argenteuil, qui n’a pas dix ans. Il est vite reconstruit. Et ce pont tout neuf attire bientôt des visiteurs d’un autre genre : des peintres. Claude Monet et Gustave Caillebotte le peignent souvent.

Car les bords de Seine, à Colombes, sont un lieu de plaisir. On y fait du canot, on s’y promène. Les peintres impressionnistes y viennent. Et l’écrivain Guy de Maupassant situe sur une île de Colombes l’une de ses nouvelles, « Deux amis ». Deux camarades partent à la pêche, pendant le siège de Paris, malgré les consignes. Ils finissent fusillés.

## Rue des Gros-Grès

{@rue-gros-gres-retour} Au croisement suivant, tournez à droite, dans la rue des Gros-Grès. Un nom étrange. Le grès, c’est une roche. Sur un plan de 1780, on trouve déjà un « chemin de Gros Grès ». Il mène à des carrières, d’où l’on tire des cailloux et des blocs de roche. On pense que le nom vient de là : de grosses pierres, au bout du chemin.

Et de fait, vers le croisement que vous venez de quitter, une couche de marnes et de cailloux affleure. Un passionné d’histoire locale pense que les habitants y ont creusé de petites carrières, pour empierrer leurs chemins. Ce n’est qu’une hypothèse, il le dit lui-même. Mais elle est belle : les chemins de Colombes, faits avec les pierres de Colombes. Le grès des carrières, après le grès des mosaïques. Dans ce quartier, décidément, tout est affaire de cailloux.

Ces cailloux cachent parfois des trésors. Dans la même couche de terrain, à Nanterre, des ouvriers d’une carrière de sable découvrent en 1899 une tombe gauloise. Le mort y repose avec son char.

## Retour rue Branly

{@rue-pierre-curie-retour} Tournez à gauche : vous retrouvez la rue Pierre-Curie. Après les vignerons et les carriers, revoici les savants. Curie, Lavoisier, Branly : tout un quartier tourné vers la science, posé sur un ancien coteau de vignes. Lavoisier donne son nom à l’oxygène. Pierre Curie mesure des rayonnements que personne ne voit. Branly ouvre la voie à la radio. Remarquez une chose : Pierre Curie a sa rue ici, mais Marie, dans ce quartier, n’a pas la sienne.

{@rue-branly-retour} Dernier virage : tournez à droite, dans la rue Branly. Le numéro 48 est à quelques pas.

Un dernier mot sur Édouard Branly. C’est un catholique convaincu, dans un monde de savants qui ne l’est guère, et on ne lui fait pas de cadeaux. Il enseigne, il cherche, et, passé cinquante ans, il soigne aussi des malades. Il doit attendre 1911 pour entrer à l’Académie des sciences. Son laboratoire existe toujours, à Paris, à l’Institut catholique. On en a fait un musée. On peut y voir d’où est partie la radio : un tube de verre, et un peu de limaille.

{@fin} Vous voici revenu à votre point de départ. En une demi-heure, vous avez lu une dizaine de plaques. Des savants. Deux fusillés. Un ministre. Un propriétaire dont on ne sait presque rien. Et des cailloux. La prochaine fois que vous passerez dans une rue, levez les yeux vers sa plaque. Il y a presque toujours une histoire derrière. Merci de votre écoute.`,
};

// Repères de mise en espace : où se trouve ce dont parle un paragraphe marqué {@identifiant}.
// Rue : croisement relevé dans OpenStreetMap. Bâtiment : son adresse, géocodée (Base Adresse Nationale).
// Contrôle : node scripts/walks/mise-en-espace.mjs colombes-branly
export const anchors = {
  depart: { label: "48 rue Branly", lat: 48.915177, lng: 2.236224 },
  "rue-branly": { label: "Rue Branly", lat: 48.915177, lng: 2.236224 },
  "rue-pierre-curie": { label: "Rue Pierre-Curie, au coin de la rue Branly", lat: 48.914952, lng: 2.235309 },
  "rue-edouard-vaillant": { label: "Croisement de la rue Édouard-Vaillant", lat: 48.915635, lng: 2.234913 },
  eglise: { label: "Coin de la rue Pierre-Curie et de la rue Gabriel-Péri, face à l’église du Sacré-Cœur", lat: 48.916489, lng: 2.234407 },
  "rue-gabriel-peri": { label: "Rue Gabriel-Péri", lat: 48.916489, lng: 2.234407 },
  "avenue-trasbot": { label: "Croisement de l’avenue Trasbot", lat: 48.916821, lng: 2.235227 },
  claret: { label: "314 rue Gabriel-Péri", lat: 48.91717, lng: 2.23601 },
  "rue-lavoisier": { label: "Rue Lavoisier, au débouché sur la rue Gabriel-Péri", lat: 48.917441, lng: 2.236866 },
  "rue-moslard": { label: "Rue Moslard, au coin de la rue Gabriel-Péri", lat: 48.91754, lng: 2.237153 },
  "moslard-vaillant": { label: "Rue Moslard, croisement de la rue Édouard-Vaillant", lat: 48.916704, lng: 2.237795 },
  "moslard-gros-gres": { label: "Rue Moslard, croisement de la rue des Gros-Grès", lat: 48.915177, lng: 2.238273 },
  "moslard-chatou": { label: "Rue Moslard, croisement de la rue de Chatou", lat: 48.914431, lng: 2.238615 },
  "moslard-agriculture": { label: "Rue Moslard, croisement de la rue de l’Agriculture", lat: 48.913192, lng: 2.239175 },
  "moslard-91": { label: "91 rue Moslard", lat: 48.9131, lng: 2.23924 },
  "moslard-102": { label: "102 rue Moslard, à l’angle de la rue d’Estienne-d’Orves", lat: 48.91279, lng: 2.23933 },
  "rue-estienne-d-orves": { label: "Rue d’Estienne-d’Orves, au coin de la rue Moslard", lat: 48.912743, lng: 2.239352 },
  "avenue-fernez": { label: "Croisement de l’avenue Fernez", lat: 48.911566, lng: 2.237235 },
  arrivee: { label: "Carrefour de la rue d’Estienne-d’Orves et de la rue Colbert", lat: 48.911278, lng: 2.236688 },
  "arrivee-sur-place": { label: "42 rue Colbert", lat: 48.91145, lng: 2.23669 },
  "colbert-40": { label: "40 rue Colbert", lat: 48.91121, lng: 2.23679 },
  "rue-colbert-retour": { label: "Rue Colbert, au coin de la rue d’Estienne-d’Orves", lat: 48.911278, lng: 2.236688 },
  "colbert-agriculture": { label: "Rue Colbert, croisement de la rue de l’Agriculture", lat: 48.912752, lng: 2.235664 },
  "colbert-70": { label: "70 rue Colbert", lat: 48.91303, lng: 2.2355 },
  "colbert-chatou": { label: "Rue Colbert, croisement de la rue de Chatou", lat: 48.913578, lng: 2.235022 },
  "rue-gros-gres-retour": { label: "Rue des Gros-Grès, au coin de la rue Colbert", lat: 48.914369, lng: 2.234229 },
  "rue-pierre-curie-retour": { label: "Rue Pierre-Curie, au coin de la rue des Gros-Grès", lat: 48.914503, lng: 2.235555 },
  "rue-branly-retour": { label: "Rue Branly, au coin de la rue Pierre-Curie", lat: 48.914952, lng: 2.235309 },
  fin: { label: "48 rue Branly", lat: 48.915177, lng: 2.236224 },
};

// Lieux numérotés sur la carte, dans l'ordre de passage.
export const places = [
  { name: "Départ et retour : 48 rue Branly", lat: 48.915177, lng: 2.236224, position: 1 },
  { name: "L’église du Sacré-Cœur, rue Gabriel-Péri", lat: 48.91676, lng: 2.23402, position: 2 },
  { name: "Rue Moslard, croisement de la rue de Chatou : les anciennes vignes", lat: 48.914431, lng: 2.238615, position: 3 },
  { name: "91 rue Moslard : le pavillon au tilleul", lat: 48.9131, lng: 2.23924, position: 4 },
  { name: "102 rue Moslard : l’immeuble Art déco", lat: 48.91279, lng: 2.23933, position: 5 },
  { name: "42 et 40 rue Colbert : les mosaïques et la porte en fer forgé", lat: 48.91145, lng: 2.23669, position: 6 },
  { name: "70 rue Colbert : l’immeuble de brique", lat: 48.91303, lng: 2.2355, position: 7 },
  { name: "Rue des Gros-Grès", lat: 48.914436, lng: 2.234858, position: 8 },
];

const WP = (title, path) => ({
  reference: `Wikipédia, « ${title} »`,
  url: `https://fr.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});
const PLU = (pages) => ({
  reference: `Ville de Colombes, plan local d’urbanisme, « Annexe Patrimoine » (2013, mise à jour 2015), ${pages}`,
  url: "https://www.colombes.fr/app/uploads/2024/03/3_annexe_patrimoine_version_mecdu.pdf",
});
const CA = {
  reference: "Colombes ancien, « Quartier du plateau » (site d’un habitant, d’après les cadastres, les plans anciens et les livres de Léon Quénéhen et de Daniel Legros)",
  url: "http://vieux-colombes.bob-the-frog.fr/quartier_plateau.html",
};

export const accessedOn = "2026-11-13";

export const sources = [
  { claim: "Adresse de départ (48 rue Branly, 92700 Colombes), sens de la numérotation, positions des numéros cités.", reference: "Base Adresse Nationale", url: "https://adresse.data.gouv.fr/", license: "Licence Ouverte 2.0" },
  { claim: "Tracé, longueurs, temps de marche, rues suivies et croisées, virages ; noms des rues voisines (Lavoisier, Laplace, Docteur-Roux, Parmentier, Buffon, Arago ; avenues Marie-Alexandrine, Albertine, Henri-Jeanne) ; avenue Fernez, voie privée ; absence d’escalier.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org/#map=17/48.9145/2.2365", license: "ODbL" },
  { claim: "Édouard Branly (1844-1940) : physicien et médecin né à Amiens, professeur à l’Institut catholique de Paris ; expérience du 20 novembre 1890, tube à limaille, cohéreur ; liaisons de Marconi en 1899 ; lutte pour ses conditions de travail ; funérailles nationales à Notre-Dame célébrées par le cardinal Verdier ; musée dans son ancien laboratoire.", ...WP("Édouard Branly", "%C3%89douard_Branly") },
  { claim: "Pierre Curie (1859-1906) : piézoélectricité découverte en 1880 avec son frère Jacques, électromètre utilisé par Marie Curie ; moitié du prix Nobel de physique de 1903 avec Marie Curie, l’autre à Henri Becquerel ; mort le 19 avril 1906 à 46 ans, heurté par le cheval d’un camion chargé de près de quatre tonnes en voulant éviter un fiacre.", ...WP("Pierre Curie", "Pierre_Curie") },
  { claim: "Édouard Vaillant (1840-1915) : ingénieur et docteur en médecine ; délégué à l’Instruction publique de la Commune de Paris en 1871 ; exil à Londres jusqu’à l’amnistie de 1880, condamné à mort par contumace, chirurgien ; député socialiste aux côtés de Jaurès, journée de huit heures, assurances maladie et chômage.", ...WP("Édouard Vaillant", "%C3%89douard_Vaillant") },
  { claim: "Église du Sacré-Cœur : église de 1900, prolongée d’un transept et d’un chœur dans les années 1930 par les Chantiers du Cardinal, sur les plans de Robert et André Duthoit ; chœur en brique ; endommagée par des bombardements alliés.", ...WP("Église du Sacré-Cœur de Colombes", "%C3%89glise_du_Sacr%C3%A9-C%C5%93ur_de_Colombes") },
  { claim: "Chantiers du Cardinal : œuvre créée en 1931 par le cardinal Verdier pour la construction et l’entretien des églises de Paris et de la région parisienne.", ...WP("Œuvre des Chantiers du Cardinal", "%C5%92uvre_des_Chantiers_du_Cardinal") },
  { claim: "Rue Gabriel-Péri : l’une des plus anciennes voies de Colombes ; « rue de Nanterre » jusqu’en 1944 ; peu d’édifices anciens, la commune ayant été dévastée lors du siège de Paris en 1870-1871.", ...WP("Rue Gabriel-Péri (Colombes)", "Rue_Gabriel-P%C3%A9ri_(Colombes)") },
  { claim: "Gabriel Péri (1902-1941) : journaliste, responsable de la politique étrangère de « L’Humanité », député de Seine-et-Oise (circonscription d’Argenteuil) ; arrêté le 18 mai 1941 par la police française, transféré à la prison du Cherche-Midi sous contrôle allemand ; fusillé comme otage le 15 décembre 1941 au Mont-Valérien, parmi 92 otages.", ...WP("Gabriel Péri", "Gabriel_P%C3%A9ri") },
  { claim: "Quartier du Plateau : quatre chemins anciens (vers le bac de Bezons, vers Nanterre, vers Versailles par Nanterre et Rueil, chemin courbe de Paris au bac de Bezons, cent mètres en amont du pont actuel) ; rue Lavoisier, reste de l’ancien chemin de Nanterre ; moulin Barbu au point haut de la colline (44 m), redoute pendant le siège de 1870 ; cultures fruitières et potagères ; vue aérienne de 1921 ; industries apparues vers 1900, usine de celluloïd de 1907 vendue en 1910.", ...CA },
  { claim: "Rue Moslard : vignes sur le cadastre de 1852, parcelles d’environ 100 m sur 20 m ; plus de quatre hectares de vignes à Colombes en 1903 ; terrains acquis par de gros propriétaires dans les années 1880 ; chemin cédé à la commune en 1894, prolongement en 1898, nom de rue Moslard en 1900 ; nom venant peut-être d’un propriétaire du n° 119 (d’après Daniel Legros) ; pavillon du n° 91 et ses tilleuls sur les cartes postales anciennes.", ...CA },
  { claim: "Rue de Chatou : percée par les propriétaires en 1891, cédée en 1894, origine du nom inconnue ; cinéma « Pierrot blanc » ouvert en 1913 au n° 63 ; boutique de vins et liqueurs au coin de la rue Moslard. Rue de l’Agriculture : créée le 19 février 1888 au lieu-dit « les Vas », rue de l’Industrie voisine ; boulangerie du n° 68, au coin de la rue Colbert, déjà visible en 1910.", ...CA },
  { claim: "Rue des Gros-Grès : « chemin de Gros Grès » sur le plan de 1780, menant à des carrières ; couche de marnes et caillasses affleurant vers la rue Colbert ; hypothèse de l’auteur sur de petites carrières. Louis Chenard : automobiles produites aux 31-33 rue des Gros-Grès à partir de 1920, 24 Heures du Mans 1924 avec son frère Émile, arrêt au treizième tour, faillite en 1932.", ...CA },
  { claim: "Colombes : première commune pavillonnaire de la petite couronne ; quartier « Les Grèves – Plateau – Moslard » ; gare de Colombes en 1854 ; pont de Bezons en 1811 ; description de 1841 par Julien de Gaulle (« joli village », maisons de campagne, environ 1 700 habitants) ; Henriette-Marie de France au château de Colombes de 1657 à 1669, visites de Louis XIV, château rasé en 1793 ; Jean-Baptiste Clément et les cerisiers (tradition) ; usines du début du XXe siècle (pneus, avions, téléphones, moteurs, parfums Guerlain), logements à bon marché de l’entre-deux-guerres ; Jeux olympiques de 1924 au stade ; bombes lancées d’un Zeppelin le 21 mars 1915.", ...WP("Colombes", "Colombes") },
  { claim: "Compléments sur Édouard Branly : catholique convaincu, opposition des milieux universitaires anticléricaux ; médecine pratiquée à partir de 1896 ; élu à l’Académie des sciences le 23 janvier 1911.", ...WP("Édouard Branly", "%C3%89douard_Branly") },
  { claim: "La rue Gabriel-Péri suit le tracé de la route nationale 186, qui fait le tour complet de Paris par la banlieue.", ...WP("Route nationale 186", "Route_nationale_186") },
  { claim: "Meuniers de Colombes : clan des meuniers régnant sur les moulins et les vignes aux XVIIIe et XIXe siècles ; famille Barbu, tonneliers et vignerons, qui donne son nom au moulin ; le père de Jean-Baptiste Clément serait né au moulin Barbu ; rendement de 2 100 litres de vin par hectare en 1903 ; lieu-dit « les Vas », propice aux vignes, exposé plein sud ; rue des Poules devenue rue de Bellevue le 30 août 1911 à la demande d’une société d’accumulateurs ; café du 102 rue de Chatou sur les cartes postales ; les habitants fuient vers Paris en 1870, les trois ponts sautent le 13 septembre 1870, pont ferré d’Argenteuil construit en 1863, reconstruit, peint par Monet et Caillebotte ; tombe à char gauloise découverte en 1899 dans les sablières de Nanterre, dans la même couche de terrain.", ...CA },
  { claim: "Colombes cède des terrains à Bois-Colombes en 1896 et à La Garenne-Colombes en 1910 ; sans ces séparations, population équivalente à celle d’Amiens ; ligne vers la gare Saint-Lazare ; canotiers et impressionnistes (Monet, Caillebotte, Sisley) ; île Marante, lieu de canotage et de promenade.", ...WP("Colombes", "Colombes") },
  { claim: "« Deux amis » de Maupassant : deux camarades vont pêcher dans l’île Marante, à Colombes, pendant le siège de Paris de 1870, malgré les consignes, et finissent fusillés.", ...WP("Deux Amis (Maupassant)", "Deux_Amis_(Maupassant)") },
  { claim: "Dernière lettre de Gabriel Péri : « Je vais préparer tout à l’heure des lendemains qui chantent. » Honoré d’Estienne d’Orves : compagnon de la Libération à titre posthume (décret du 30 octobre 1944) ; le grand hall de l’École polytechnique porte son nom.", ...WP("Gabriel Péri", "Gabriel_P%C3%A9ri") },
  { claim: "Durandal : épée du chevalier Roland dans la Chanson de Roland (chanson de geste) ; avenue Durandal et avenue Roncevaux à Colombes (noms relevés dans OpenStreetMap).", ...WP("Durandal", "Durandal") },
  { claim: "Chanson de geste : genre littéraire du Moyen Âge, récits en vers des exploits de héros ; « geste » vient du latin gesta, les exploits.", ...WP("Chanson de geste", "Chanson_de_geste") },
  { claim: "La rue de Chatou est orientée vers Chatou (Yvelines), à environ six kilomètres : écart de cinq degrés entre l’axe de la rue et la direction du centre de Chatou, mesuré sur la carte. Constat, non une explication documentée du nom.", reference: "OpenStreetMap, mesure faite par Claude le 13 novembre 2026", url: "https://www.openstreetmap.org/#map=13/48.9030/2.1970", license: "ODbL" },
  { claim: "Chanson de Roland : poème épique de la fin du XIe siècle ; mort de Roland, neveu de Charlemagne, à la bataille de Roncevaux.", ...WP("Chanson de Roland", "Chanson_de_Roland") },
  { claim: "Catégories de bâtiments recensés par la Ville : bâti du vieux bourg, résidences de villégiature, petit pavillonnaire, immeubles de rapport, bâtiments industriels.", ...PLU("table des matières") },
  { claim: "Antoine Lavoisier (1743-1794) : chimiste, inventeur du nom de l’oxygène, fermier général, guillotiné le 8 mai 1794.", ...WP("Antoine Lavoisier", "Antoine_Lavoisier") },
  { claim: "314 rue Gabriel-Péri : bâtiment en brique de 1926 pour l’entreprise Claret (équipements industriels), avant-corps central et fronton.", ...PLU("p. 63") },
  { claim: "102 rue Moslard / 225 rue d’Estienne-d’Orves : immeuble d’angle des années 1930, Art déco, balcon filant au dernier étage, grands arcs couronnant les bow-windows.", ...PLU("p. 42") },
  { claim: "Honoré d’Estienne d’Orves (1901-1941) : polytechnicien, officier de marine, proche de l’Action française dans sa jeunesse ; mission en France le 21 décembre 1940 à bord d’un chalutier, débarquement à Plogoff, installation à Nantes, réseau Nemrod ; trahi par son radio Alfred Gaessler, agent du contre-espionnage allemand ; arrêté le 22 janvier 1941 ; fusillé au Mont-Valérien le 29 août 1941 avec Maurice Barlier et Jan Doornik.", ...WP("Honoré d’Estienne d’Orves", "Honor%C3%A9_d%27Estienne_d%27Orves") },
  { claim: "42 rue Colbert : immeuble d’angle de l’architecte Ulrich Moulin, brique polychrome et frise aux deux derniers étages, mosaïques à motifs végétaux aux fenêtres du premier étage et autour de la porte, selon une technique d’Alexandre Bigot (éléments figuratifs et fond comblé de casses de grès). 40 rue Colbert : porte cintrée en ferronnerie et verre. Lotissement de dix maisons « baptisées de prénoms », rue du Président-Salvador-Allende.", ...PLU("p. 49, 71 et 73") },
  { claim: "70 rue Colbert (noté « 72 » dans l’annexe ; l’immeuble porte le n° 70) : immeuble de brique, bow-windows de brique rouge sur un mur de brique beige, frises, corniche, encadrement de la porte.", ...PLU("p. 40") },
  { claim: "Alexandre Bigot (1862-1927) : docteur en chimie, céramiste, grès et émaux, collaboration avec les architectes de l’Art nouveau (Guimard, Lavirotte), grand prix à l’Exposition universelle de 1900.", ...WP("Alexandre Bigot (céramiste)", "Alexandre_Bigot_(c%C3%A9ramiste)") },
  { claim: "Jean-Baptiste Colbert (1619-1683) : contrôleur général des finances de 1665 à 1683, secrétaire d’État de la Marine ; développement du commerce et de l’industrie, fabriques, monopoles royaux, règlements ; « colbertisme ».", ...WP("Jean-Baptiste Colbert", "Jean-Baptiste_Colbert") },
  { claim: "Façades vérifiées en images : 42 rue Colbert (mosaïques, frise, rez-de-chaussée à bandes noires et blanches), 70 rue Colbert, boulangerie au coin de la rue de l’Agriculture, immeuble du 102 rue Moslard.", reference: "Panoramax, photos de rue de novembre 2024 et décembre 2023, vues par Claude le 13 novembre 2026", url: "https://panoramax.xyz/", license: "CC BY-SA 4.0 (selon les contributeurs)" },
  { claim: "Église du Sacré-Cœur (façade enduite, pierre sur les côtés, pas de clocher visible), porte du 40 rue Colbert, numéro 70 rue Colbert, pavillon du 91 rue Moslard, carrefour sans travaux en 2025.", reference: "Google Street View, vérification par l’autrice le 13 novembre 2026", url: "https://www.google.com/maps/@48.9145,2.2365,17z" },
];
