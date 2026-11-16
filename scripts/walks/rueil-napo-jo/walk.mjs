// Balade « Rueil Napo&Jo » : boucle par les rues, de l'hôtel de ville de Rueil-Malmaison
// (13 boulevard du Maréchal-Foch) à la grille du château de Malmaison, et retour.
// Fil rouge : une histoire de famille. Joséphine, Bonaparte, les deux enfants (Eugène, Hortense)
// et le petit-fils qui n'a rien oublié (Napoléon III), de la mairie qu'il a payée à la maison qu'elle a aimée.
// Écrite selon docs/charte-ecriture.md, à partir de fiche-recherche.md (tracé validé par l'autrice le 13/11/2026).
// Sources : musée national de Malmaison, base Mérimée, Ville de Rueil, Fondation Napoléon ; Wikipédia en appoint.
// Sans marche test : vérifications par l'autrice sur Google Street View (voir la fiche).
// Choix de l'autrice : pas de passage par le parc de Bois-Préau (fermé certains jours et le soir).
//
// Boucle (route-aller.json, route-retour.json ; route.json = les deux).
//   aller  1 650 m, 22 min : ancienne mairie, rue Paul-Vaillant-Couturier, place de l'Église,
//          rue Jean-Le-Coz, avenue de l'Impératrice-Joséphine, place Osiris, avenue du Château-de-la-Malmaison
//   arrêts : ancienne mairie, église, grille de Bois-Préau, puis la grille de Malmaison (sur place)
//   retour 1 556 m, 21 min : avenue du Château, place Osiris, avenue Napoléon-Bonaparte,
//          avenue Paul-Doumer, avenue Georges-Clemenceau, boulevard du Maréchal-Foch
// Repères de mise en espace ({@lieu}, {arrêt}, {reprise}, {attendre}, {vérifier}) : scripts/walks/anchors.mjs.

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";

export const walk = {
  slug: "rueil-napo-jo",
  title: "Rueil Napo&Jo : de la mairie de Napoléon III à la maison de Joséphine",
  neighborhood: "Rueil-Malmaison (92)",
  // Aller 22 min + retour 21 min + quatre arrêts (ancienne mairie, église, Bois-Préau, Malmaison).
  durationMinutes: 53,
  distanceMeters: 3210,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons, en particulier au carrefour de la rue Charles-Floquet, sur la place Osiris, et le long de l’avenue Napoléon-Bonaparte et de l’avenue Paul-Doumer, très passantes. Le trajet ne comporte pas d’escalier.",
  thingsToSpot: [
    "L’aigle sculpté sur la façade de l’ancienne mairie",
    "Les armes de Richelieu, tout en haut de la façade de l’église Saint-Pierre-Saint-Paul",
    "La statue de Joséphine, derrière la grille du parc de Bois-Préau",
    "La grille du château de Malmaison",
    "L’ancien pavillon de garde, à l’angle de l’avenue de Bois-Préau",
  ],
  intro: `## Hôtel de ville

{@depart}{arrêt} Vous êtes à Rueil-Malmaison, devant l’hôtel de ville, au numéro 13 du boulevard du Maréchal-Foch. Avant de partir, une question. Connaissez-vous le blason de cette ville ? On y voit trois choses. Un grand N doré, surmonté d’une étoile. Un château. Et une fleur d’hortensia. Le N, c’est celui de Napoléon. Le château, c’est Malmaison. Et l’hortensia, c’est un clin d’œil à une reine : la reine Hortense.

Ce blason, c’est un empereur qui l’a donné à la ville. Pas le premier, celui que tout le monde connaît. Son neveu, Napoléon III. Il disait : « Je considère les habitants de Rueil comme s’ils étaient de ma famille. » Pourquoi ? Parce que sa grand-mère a vécu ici, et qu’elle y repose. Sa grand-mère s’appelait Joséphine.

Cette balade dure un peu moins d’une heure. C’est une boucle, par les rues : elle vous mène jusqu’à la grille du château de Malmaison, et vous ramène ici. En chemin, vous allez suivre une histoire de famille. Une femme née sous les tropiques. Un général pressé. Deux enfants. Et un petit-fils qui n’a rien oublié.

{@vers-mairie}{reprise} Mettez-vous en route vers l’ancienne mairie, toute proche, à moins de deux cents mètres. Elle se trouve de l’autre côté de l’hôtel de ville actuel, sur la place du 11-Novembre. Prenez les passages réservés aux piétons. Vous la reconnaîtrez de loin : de la brique rouge, de la pierre claire, et des toits d’ardoise pointus comme ceux d’un château.

Commençons par elle. Marie-Joseph-Rose de Tascher de la Pagerie naît en 1763, très loin d’ici : en Martinique, dans la plantation de sa famille. Pour tout le monde, c’est Rose. À seize ans, on l’envoie à Paris. Elle y épouse un jeune noble, Alexandre de Beauharnais. Ils ont deux enfants : un garçon, Eugène, et une fille, Hortense. Mais le couple ne s’entend pas, et se sépare.

Puis vient la Révolution, et la Terreur. Rose et son mari sont arrêtés, et enfermés dans une prison de Paris, l’ancien couvent des Carmes. Lui est exécuté. Elle en réchappe : on la libère au bout de trois mois. La voilà veuve, avec deux enfants.

En 1795, dans les salons de Paris, elle croise un jeune général corse. Il est ébloui. Il s’appelle Napoléon Bonaparte. Ils se marient l’année suivante. Un simple mariage civil, et la famille du général est furieuse : on ne lui a pas demandé son avis. C’est lui qui rebaptise sa femme. De son deuxième prénom, Joseph, il fait un prénom nouveau : Joséphine.

## L’ancienne mairie

{@ancienne-mairie}{arrêt} Arrêtez-vous devant la façade de l’ancienne mairie. Levez les yeux. Tout en haut, une horloge. Et au-dessus de la grande fenêtre du balcon, un blason sculpté. Regardez juste en dessous : un aigle, les ailes déployées. C’est l’aigle impérial. ${PAUSE}

Cette mairie est construite en 1869, sur le modèle de celle de Fontainebleau. Et c’est Napoléon III qui la paie. Le jour de l’inauguration, il offre à la ville son blason, celui du N et de l’hortensia. Si vous faites le tour du bâtiment, vous trouverez d’ailleurs, à l’arrière, un N couronné.

Aujourd’hui, c’est un musée, celui de l’histoire de la ville. On y garde la trace d’un document étonnant : l’acte de décès de l’Impératrice. Nous y reviendrons devant l’église.

{@rue-vaillant-couturier}{reprise} Reprenez votre marche. Prenez la rue Paul-Vaillant-Couturier, qui part de la place et mène tout droit à l’église.

Revenons à nos jeunes mariés. Le général part se battre en Italie, puis en Égypte. Sa femme, elle, cherche une maison de campagne près de Paris. Au printemps 1799, elle en trouve une, à Rueil : un petit château du dix-septième siècle, qui porte un drôle de nom, Malmaison. Elle l’achète pour 325 000 francs. Quand son mari rentre d’Égypte, il confirme l’achat. Le voilà propriétaire.

Peu après, il prend le pouvoir. Il devient Premier consul, le chef de l’État. Et pendant deux ans, la France est gouvernée depuis deux endroits : le palais des Tuileries, à Paris, et ce petit château de Rueil. Les ministres font le voyage. On y travaille, on y reçoit, on y donne des concerts et des bals, et l’on joue à des jeux de plein air dans le parc.

En 1804, le Premier consul se fait empereur. Il couronne sa femme impératrice. La petite Rose de la Martinique est sur le trône de France.

{@place-eglise} Vous arrivez sur la place de l’Église. Avancez jusque devant la façade, et arrêtez-vous.

## L’église Saint-Pierre-Saint-Paul

{@eglise}{arrêt} Regardez cette façade. Elle a près de quatre siècles. C’est le cardinal de Richelieu, le puissant ministre du roi Louis XIII, qui la fait achever. Son architecte, Jacques Lemercier, est aussi celui de la chapelle de la Sorbonne, à Paris, et les deux façades se ressemblent beaucoup. Tout en haut, autour de l’horloge, cherchez un blason sculpté : ce sont les armes du cardinal. ${PAUSE}

On dit que deux autres détails se cachent sur cette église. La devise « Liberté, égalité, fraternité », au-dessus de la porte centrale. Et deux lettres, un J et un H, quelque part sur la corniche, le bandeau de pierre qui court en haut des murs. Nous les avons cherchés sur des photographies, sans les trouver. Peut-être aurez-vous plus de chance.

Car c’est ici que l’Impératrice repose. Elle meurt à Malmaison le 29 mai 1814, d’une mauvaise angine, entourée de ses deux enfants. Et sa mort plonge le maire de Rueil dans un grand embarras. Car à cette date, l’Empereur n’est plus rien : il vient d’abdiquer, et il est en exil sur l’île d’Elbe. Alors, comment rédiger l’acte de décès de sa femme, sans écrire son nom à lui ?

Le maire attend. Le décès n’est déclaré que le matin des obsèques. Et l’homme qui tient la plume, un ancien officier, s’en tire par une pirouette. Il écrit : « femme de Napoléon Bonaparte, général en chef de l’armée d’Italie ». Un titre vieux de presque vingt ans. L’Empire est effacé d’un trait de plume.

Les obsèques ont lieu ici même. Le cortège est mené par deux petits garçons, les fils d’Hortense. Derrière eux, des princes étrangers, des maréchaux, des généraux, et les habitants de Rueil. Pourtant, dans les registres du conseil municipal, pas un mot. Le cercueil est déposé dans un caveau provisoire.

Le provisoire dure onze ans. Eugène et Hortense sont partis en exil. Ils veulent un tombeau pour leur mère, et il leur faut la permission du roi. Il l’accorde, avec une seule inscription permise : « À Joséphine, Eugène et Hortense ». Le monument, en marbre blanc, est achevé en 1825. La statue la montre à genoux, en prière : comme dans le grand tableau du Sacre, peint par David. Elle se trouve à l’intérieur, à droite du chœur.

En face, à gauche du chœur, un autre monument : celui d’Hortense. C’est son fils qui le fait élever, le futur Napoléon III. Devenu empereur, il fait restaurer toute l’église, et lui offre un orgue magnifique, venu de Florence.

{@rue-jean-le-coz}{reprise} Reprenez votre marche. Face à l’église, prenez la rue Jean-Le-Coz, et suivez-la jusqu’au bout.

Revenons en arrière, aux belles années. Malmaison n’est pas un palais. C’est une maison de famille, à une demi-heure de Paris. Les palais officiels, ce sont les Tuileries, Saint-Cloud, Fontainebleau. Ici, le maître de la France vient travailler, et se détendre. Sa femme fait venir deux architectes, Percier et Fontaine. Ils transforment la vieille demeure en un décor élégant, que l’on appelle le style consulaire.

Et les deux enfants ? Eugène a seize ans quand il devient l’aide de camp de son beau-père. Il le suit en Égypte, puis sur le champ de bataille de Marengo. Plus tard, l’Empereur l’adopte officiellement, et lui confie l’Italie : le jeune homme en devient le vice-roi. Il épouse la fille du roi de Bavière. Un mariage heureux, celui-là, et six enfants.

Pour Hortense, c’est moins gai. Elle a reçu une belle éducation, dans le pensionnat de Madame Campan : le dessin, la peinture, la musique, le théâtre. Son beau-père lui choisit un mari : son propre frère, Louis Bonaparte. Ni l’un ni l’autre n’en a envie. Le mariage a lieu quand même. Elle le trouve sans allure. Il a un caractère difficile. En cinq ans, ils ne vivent ensemble que quatre mois.

Trois fils naissent pourtant. Et c’est tout l’espoir de leur grand-mère. Car un souci la ronge : elle ne donne pas d’enfant à son mari. Si l’Empereur adoptait l’un de ces petits garçons, il aurait son héritier. En 1806, Louis est nommé roi de Hollande. Voilà Hortense reine, dans un pays qu’elle quitte dès qu’elle le peut.

Mais l’Empereur veut un fils à lui. En 1809, il se résout au divorce. La cérémonie a lieu devant toute la cour, au palais des Tuileries. La séparation leur coûte, à tous les deux. Il lui laisse son rang et son titre d’impératrice. Et il lui donne Malmaison, avec tout ce qu’elle contient.

Alors elle s’installe pour de bon dans sa maison de Rueil. Elle voyage, elle agrandit ses collections, elle s’occupe de ses plantes. Et chaque été, elle accueille ses petits-enfants. Parmi eux, le plus jeune fils d’Hortense : un petit garçon nommé Louis-Napoléon. Il n’oubliera jamais ces étés chez sa grand-mère.

Au printemps 1814, l’Empire s’effondre. Les souverains d’Europe entrent dans Paris en vainqueurs. Le plus puissant d’entre eux, le tsar de Russie, Alexandre, vient en visite à Malmaison. On se promène en calèche dans la forêt, en barque sur le lac. Quelques jours après cette visite, la maîtresse de maison tombe malade.

{@carrefour-floquet} Vous arrivez au bout de la rue, à un grand carrefour. Traversez aux passages piétons, et continuez tout droit, dans l’avenue de l’Impératrice-Joséphine.

## Avenue de l’Impératrice-Joséphine

{@avenue-josephine} Vous marchez maintenant sur un chemin qu’elle connaissait bien. Sous l’Empire, cette avenue n’existe pas. À sa place, une grande allée, qui mène tout droit de l’église au château. Le secrétaire de Bonaparte, un certain Bourrienne, raconte qu’il aimait s’y promener. Et qu’il s’arrêtait brusquement, pour écouter les cloches de l’église de Rueil.

{@bois-preau-entree}{vérifier} Sur votre gauche, une première grille : c’est l’entrée du parc de Bois-Préau. Un parc de dix-sept hectares, en plein centre-ville. Il se visite, à certaines heures. Un autre jour, entrez-y : on peut rejoindre Malmaison par ses allées.

Bois-Préau, c’est une histoire de voisinage. Vers 1700, deux imprimeurs du roi, le père et le fils, font bâtir ici une belle demeure, avec des jardins et des pièces d’eau. Elle passe ensuite à un personnage de roman : un ancien marmiton, Jean Garnier, devenu maître d’hôtel de la reine de France. Il ajoute une maison de bains, et des statues dans le parc.

Quand le Premier consul et sa femme s’installent à côté, la maison appartient à une vieille demoiselle, Mademoiselle Julien. Ils voudraient acheter. Elle refuse. On lui fait des propositions avantageuses. Elle refuse toujours.

{@bois-preau-grille}{arrêt} Arrêtez-vous devant la deuxième grille, celle qui fait face à l’avenue de Bois-Préau. Regardez à travers les barreaux. Vous devriez apercevoir une statue. C’est elle. Joséphine. ${PAUSE}

Ce que vous voyez est une copie. L’original est sculpté en 1865, sous le règne de son petit-fils. Il est resté dehors plus d’un siècle et demi : la pluie et la pollution l’ont usé. En 2021, on l’a mis à l’abri, et remplacé par cette copie, faite de résine et de poudre de marbre.

Et Mademoiselle Julien ? En mars 1808, on la retrouve noyée dans la pièce d’eau de son parc. Un accident. Ses héritiers, eux, veulent bien vendre. L’Impératrice brûle d’envie d’acheter. Son mari, qui est alors à Vienne, lui écrit une lettre agacée : « La maison de la vieille fille ne vaut que 120 000 francs. » Mais il ajoute : fais ce que tu voudras, puisque cela t’amuse. Et il termine par une recommandation : une fois la maison achetée, « ne fais pas démolir pour y faire quelques rochers ». Il connaît sa femme.

{@avenue-josephine-suite}{reprise} Reprenez votre marche, tout droit, dans l’avenue.

La vente est signée en janvier 1810, trois semaines après le divorce. C’est d’ailleurs l’Empereur qui paie : il envoie 200 000 francs. On abat les murs entre les deux propriétés. Désormais, on peut aller de Malmaison jusqu’au village de Rueil sans sortir de chez soi. À Bois-Préau, elle loge son médecin, son intendant. Elle y range aussi le trop-plein de sa bibliothèque : sept mille cinq cents livres.

Car elle voit grand. Quand elle achète Malmaison, le domaine fait soixante hectares. À sa mort, quinze ans plus tard, il en fait sept cent vingt-six. Douze fois plus. Ces rues, ces maisons, ces immeubles que vous longez : tout cela, c’était chez elle.

Et qu’y fait-elle ? Des jardins. C’est sa passion, et ce n’est pas un caprice. Elle correspond avec des botanistes, avec les savants du Muséum d’histoire naturelle. Elle fait venir des graines du monde entier, rapportées par les expéditions maritimes. Elle les acclimate, et elle en fait profiter d’autres passionnés.

Résultat : environ deux cents plantes fleurissent pour la première fois en France dans son jardin. Vous en avez peut-être chez vous. Le camélia. Le dahlia. L’hibiscus. La pivoine en arbre. Le magnolia pourpre.

Pour ses plantes les plus fragiles, elle fait construire une serre immense. Cinquante mètres de long. De grands poêles à charbon la chauffent. On y fait pousser des arbustes de cinq mètres de haut. À côté, des salons, d’où ses invités admirent les plantes, avant de prendre une tasse de thé. La serre a disparu. Mais ses salons existent encore : c’est une maison privée, la Petite Malmaison, à quelques centaines de mètres d’ici.

Et puis il y a les roses. Avant de s’appeler Joséphine, vous vous en souvenez, elle s’appelait Rose. Elle en rassemble plus de deux cent cinquante espèces, venues d’Europe, d’Asie et des Amériques. Elle nomme un peintre de fleurs, Pierre-Joseph Redouté, et l’encourage à leur consacrer un livre. Ce livre le rendra célèbre.

Elle ne s’arrête pas aux plantes. Elle veut aussi des animaux. Des cygnes noirs, venus d’Australie. Des kangourous. Des émeus. Des autruches, des zèbres, des perroquets. Et même des orangs-outans. Imaginez la tête des paysans de Rueil. Mais une ménagerie coûte cher, et il faut des gardiens qui s’y connaissent. Au bout de quelques années, une partie des bêtes part pour le Muséum, à Paris.

Il y a aussi des moutons. Des mérinos. L’idée est sérieuse : produire assez de laine pour habiller les soldats, et donner l’exemple aux autres bergeries de l’Empire. Et des vaches, avec un couple de vachers qu’elle fait venir tout exprès de Suisse.

Pour dessiner tout cela, elle use plusieurs architectes. Le dernier, Berthault, est le bon : il reste à son service jusqu’à la fin. Il compose un paysage. Une rivière sinueuse, qui s’élargit en un petit lac, où l’on peut naviguer. Et des vues ouvertes sur le lointain : l’aqueduc de Marly, le château de Saint-Germain.

Après elle, Bois-Préau a une seconde vie. Au milieu du dix-neuvième siècle, un bienfaiteur de Rueil, Édouard Rodrigues, y reçoit des artistes. Le compositeur Georges Bizet est de la famille. Et la romancière George Sand lui écrit souvent : ensemble, ils choisissent les livres d’une bibliothèque destinée aux pauvres de la ville.

Puis viennent deux Américains, Edward Tuck et sa femme, Julia Stell. Encore des bienfaiteurs. En 1926, ils offrent Bois-Préau à l’État, pour agrandir le musée de Malmaison. Le château est resté fermé trente ans. Il a rouvert en 2022.

À quoi ressemble une journée à Malmaison, du temps du Consulat ? D’abord, un détail qui étonne à l’époque : les deux époux partagent la même chambre. Chez les gens de leur rang, chacun a la sienne.

Vers onze heures ou midi, on sert le grand repas : un potage, des entrées, des viandes chaudes ou froides. L’après-midi, on se promène. On joue au billard, aux cartes. Les hommes partent à la chasse. Les femmes brodent, en écoutant la lecture d’un roman à la mode.

Les livres ne manquent pas : la bibliothèque de la maison compte treize mille ouvrages. On fait aussi de la musique, dans un salon réservé à cela. Et l’on joue de petites pièces de théâtre, entre soi.

À l’entrée, les visiteurs sont accueillis par des chants d’oiseaux. La maîtresse de maison a fait placer des volières dans le vestibule. Des oiseaux exotiques, bien sûr.

Tout le monde n’est pas charmé. La famille Bonaparte forme un clan, fermé à tout élément étranger. Elle n’a jamais vraiment accepté cette belle-fille venue des îles, déjà mère de deux enfants.

Pour acheter la maison, d’ailleurs, elle s’est débrouillée seule. Avant de partir pour l’Égypte, son mari avait chargé l’un de ses frères de chercher une propriété. Elle n’a pas attendu. Et pour payer le premier acompte, elle a emprunté de l’argent au régisseur des vendeurs lui-même.

{@rue-prince-eugene} Vous croisez la rue du Prince-Eugène. C’est lui, le fils. À la mort de sa mère, il hérite de tout : Malmaison, Bois-Préau, les jardins. Il vit alors en Bavière, chez son beau-père. Il fait entretenir le domaine avec soin, de loin. Il meurt dix ans plus tard. Sa veuve vend.

Alors commence le long déclin. Un banquier suédois. Puis une reine d’Espagne. Puis Napoléon III, le petit-fils, qui rachète la maison de ses étés d’enfant. Puis la guerre de 1870 : les combats abîment le château, et l’on y installe une caserne. L’État finit par vendre à un marchand de biens, qui découpe le parc en terrains à bâtir. Des sept cent vingt-six hectares, il en reste six.

Les fleurs, elles, ont disparu bien plus vite. Après la mort de la jardinière, ses plantes rares ne lui survivent pas longtemps, faute de soins.

Le château lui-même n’a jamais été très solide. Quand le général l’achète, il est en très mauvais état. Tout refaire coûterait une somme colossale. Il demande donc à ses architectes d’arranger l’ensemble à moindres frais. Si vous voyez un jour ses façades, regardez les gros piliers qui s’y appuient. Ce n’est pas un décor : ils tiennent les murs. On les a coiffés de statues et de vases, pris dans les jardins royaux de Marly, ou au Louvre.

{@place-osiris} Vous arrivez sur une place. Elle porte un nom curieux : Daniel Iffla, dit Osiris. C’est un riche mécène. En 1896, il achète le château, avec son petit bout de parc. Il le fait restaurer. Puis il l’offre à l’État. Le musée ouvre en 1905. Sans lui, il n’y aurait peut-être plus de Malmaison.

## Avenue du Château-de-la-Malmaison

{@avenue-chateau} Sur la place, tournez à gauche, dans l’avenue du Château-de-la-Malmaison. La grille est au bout, à trois cent cinquante mètres.

Malmaison. Vous êtes-vous demandé d’où venait ce nom ? Du latin : « mala domus ». La mauvaise maison. On pense qu’au temps des invasions normandes, des pillards avaient ici leur repaire, d’où ils lançaient leurs raids sur les environs. Le nom apparaît dans un texte en 1244. Drôle de nom, pour une maison tant aimée.

Écoutez la fin de l’histoire. Un an après la mort de sa première femme, Napoléon revient. Il s’est échappé de son île, il a repris le pouvoir, puis il a tout perdu, à Waterloo. Avant de partir pour l’exil, il passe une dernière fois ici. Hortense est à ses côtés. Et il dit : « Que c’est beau, la Malmaison ! N’est-ce pas, Hortense, qu’il serait heureux d’y pouvoir rester ? » Il ne reviendra jamais.

Hortense paie cher sa fidélité. Après Waterloo, elle doit fuir la France. Elle finit par trouver refuge en Suisse, au château d’Arenenberg. Elle y vit vingt ans, avec son dernier fils. Elle dessine, elle peint, elle fait de la musique. Elle y meurt en 1837. Elle souhaitait reposer près de sa mère : vous l’avez vu, c’est chose faite, dans l’église de Rueil.

Son frère, lui, s’est couvert de gloire pendant la campagne de Russie. Sa devise tient en deux mots : « Honneur et fidélité ». Après la chute de l’Empire, il se retire à Munich. Il reste le confident de sa sœur, et lui rend visite dans son exil.

{@chateau-prince-eugene} Vous recroisez la rue du Prince-Eugène. Et voici le plus étonnant. L’une de ses filles porte le prénom de sa grand-mère. Elle épouse le prince héritier de Suède, et devient reine. Par elle, la petite Rose de la Martinique est l’ancêtre des familles royales de Suède, de Norvège, du Danemark, de Belgique et du Luxembourg. On l’a répudiée parce qu’elle ne donnait pas d’héritier. Elle a aujourd’hui des descendants sur cinq trônes.

Quant au petit Louis-Napoléon, le garçon des étés de Malmaison, il grandit en exil, auprès de sa mère. En 1852, à quarante-quatre ans, il devient empereur à son tour. Et il se souvient. C’est lui, vous le savez maintenant, qui restaure l’église, qui rachète le château, qui paie la mairie, et qui dessine le blason.

Lui aussi a un fils, que l’on appelle le Prince impérial. Un jeune homme qui s’engage dans l’armée anglaise. Il est tué à vingt-trois ans, en Afrique du Sud, par des guerriers zoulous. Son mausolée se trouve tout près d’ici, dans une avenue privée, sur une parcelle de l’ancien domaine.

Un dernier mot avant la grille. Car on travaille, dans cette maison de campagne. Les séjours du Premier consul deviennent si fréquents qu’il lui faut une salle pour réunir ses ministres. On la construit en dix jours. Plus tard, pour ne plus traverser tout le château, il se fait aménager deux petites pièces au-dessus de sa bibliothèque : un salon, et une chambre.

Les murs gardent aussi le souvenir de l’Égypte. Dans une antichambre, six portraits de cheiks, des chefs égyptiens ralliés aux Français. Et dans la salle de billard, des statuettes égyptiennes. Toute l’époque se passionne pour ce pays.

Dans le jardin, enfin, deux obélisques de marbre rouge. Ils viennent d’un château du cardinal de Richelieu, en Poitou. Richelieu, encore lui : l’homme de la façade de l’église.

{@grille-malmaison}{vérifier} Vous arrivez au bout de l’avenue, à l’endroit où elle change de nom, face à un parc de stationnement. Voici la grille du château. Arrêtez-vous.`,
  tour: `## La grille de Malmaison

{@grille-sur-place} De la rue, on ne voit presque rien. Des arbres, une allée, peut-être un coin de toit. Malmaison ne se montre pas. Il faut entrer, ou l’imaginer.

Imaginez, donc. Au bout de l’allée, un château plutôt modeste, bâti au dix-septième siècle. Rien d’un palais. Devant la porte, une entrée en forme de tente militaire : un souvenir des campagnes du général. Derrière, côté jardin, un grand cèdre. On raconte qu’il a été planté en souvenir d’une victoire, celle de Marengo.

Le parc ne fait plus que six hectares. Mais on y replante peu à peu les fleurs qu’elle a connues. Et le château est un musée, ouvert depuis plus d’un siècle.

En 2019, une commission de l’État a reconnu à ce domaine un « lien exceptionnel avec l’histoire de la Nation ». La formule est solennelle. Elle dit une chose simple. Pendant deux ans, ce pays a été gouverné depuis une maison de campagne, achetée par une femme pendant que son mari était en Égypte.

Si vous avez le temps, un autre jour, visitez-le. Pour l’instant, la balade continue : le retour se fait par la grande route, celle de Paris.`,
  anecdotes: `## Avenue du Château-de-la-Malmaison

{@retour-depart}{reprise} Faites demi-tour, et remontez l’avenue par où vous êtes venu, jusqu’à la place.

Remontons aussi le temps. Bien avant l’Empire, cette terre a une longue histoire, très tranquille. En 1390, elle est achetée par un sergent d’armes du roi Charles VI, Guillaume Goudet. Elle reste dans sa descendance pendant près de quatre siècles. Puis elle est louée à de riches financiers, qui y reçoivent la belle société.

En 1771, un banquier l’achète. Sa femme, Madame du Molay, y tient un salon littéraire. Elle y reçoit un poète à la mode, l’abbé Delille. Une peintre célèbre, Élisabeth Vigée-Lebrun, la portraitiste de la reine. Et un romancier, Bernardin de Saint-Pierre. Dans le quartier, des avenues privées portent encore le nom du poète et celui de la peintre.

C’est la Révolution qui pousse ces banquiers à vendre. L’acheteuse, vous la connaissez.

Elle confie d’abord son parc aux deux architectes du château. Ils clôturent le domaine. Ils bâtissent de grandes écuries, des pavillons pour les gardes, et une grille sur la grande route. Mais leurs projets de jardin ne lui plaisent pas. Trop classiques. Elle, ce qu’elle aime, ce sont les jardins à l’anglaise : des courbes, des surprises, une nature qui a l’air libre.

Elle change donc d’architecte. Le suivant a soixante-quinze ans, et un surnom : le patriarche des jardins anglais. Il lui construit un chalet suisse. Et, au bord d’un étang, trois maisons : une vacherie, une laiterie, et le logement des vachers.

Puis vient Berthault, celui qui reste. Dans le parc, il sème des petits monuments. Un temple de l’Amour. Un monument à la Mélancolie. Un bassin, dominé par une statue du dieu Neptune. Et une grotte, faite de rochers que l’on apporte de la forêt de Fontainebleau. Des rochers. Souvenez-vous de la lettre de son mari.

Le temple de l’Amour existe toujours. Il se trouve dans une de ces avenues privées, au bord de la petite rivière de Malmaison. Après la vente du parc en terrains à bâtir, il s’est retrouvé dans le jardin d’une villa.

{@retour-prince-eugene} Vous recroisez une dernière fois la rue du Prince-Eugène.

Dans sa maison, elle rassemble aussi des œuvres d’art. Des tableaux, des sculptures. Et des vases grecs, qu’elle expose dans les salons de la grande serre. Malmaison est un jardin, une ménagerie, et un musée avant l’heure.

Tout cela coûte une fortune. Après le divorce, l’Empereur lui laisse, en plus de cette maison, un palais à Paris, celui de l’Élysée, et un château en Normandie. Elle ne manque de rien. Sauf de lui, peut-être.

Car ce divorce est une affaire d’État, pas une brouille. Lui dit d’elle : « Le souvenir en restera toujours gravé dans mon cœur. » Et elle : « L’Empereur aura toujours en moi sa meilleure amie. » Quelques mois plus tard, il épouse une princesse autrichienne, Marie-Louise. L’année suivante, elle lui donne le fils qu’il attendait.

Leur histoire avait commencé par des lettres. Deux jours après le mariage, le général part prendre la tête de l’armée d’Italie. Ils vivent leur passion par courrier. Une passion jalouse, des deux côtés.

Elle lui a aussi ouvert des portes. Dans ses premiers mois à Paris, c’est elle qui le présente à ses amis, aux financiers, aux hommes politiques. Dont un banquier, qui l’aide à monter très vite dans l’armée.

Et son premier mari ? Alexandre de Beauharnais a joué un grand rôle au début de la Révolution : il a même présidé le club des Jacobins. Cela ne l’a pas sauvé. Il est guillotiné. Sa femme, dénoncée par une lettre anonyme, attend son tour dans la même prison. Elle doit la vie à la chute de Robespierre.

## Avenue Napoléon-Bonaparte

{@retour-osiris} Vous revoici sur la place. Prenez à droite l’avenue Napoléon-Bonaparte, et suivez-la tout droit. C’est une avenue très passante : restez bien sur le trottoir.

Vous êtes sur la grande route. Celle qui menait, en une demi-heure de voiture à cheval, des Tuileries à Malmaison. Le Premier consul la prend sans cesse. Les ministres aussi. Et c’est sur cette route que s’ouvrait la grille d’honneur du domaine.

Un chef d’État, cela se garde. À l’entrée, un piquet de cavalerie veille jour et nuit : des soldats à cheval, prêts à partir. Dans quelques minutes, vous verrez où logeaient leurs chevaux.

À la porte du château, les architectes ajoutent un drôle de petit bâtiment, en forme de tente militaire. Il sert de vestibule aux domestiques. Un huissier y accueille les invités, et les annonce. Dès l’arrivée, on sait chez qui l’on entre : chez un soldat.

Puis vient le grand vestibule. Quatre colonnes lui donnent l’air d’une villa romaine. Elles ont un secret : elles cachent des poteaux de bois, qui soutiennent des poutres abîmées. Et sur les murs, tout est faux. Faux granit, faux marbre, peints à la main.

De chaque côté, des miroirs. Ils coulissent dans le mur. On les pousse, et le vestibule s’ouvre sur la salle à manger et sur la salle de billard : trois pièces n’en font plus qu’une. Le même dallage de marbre noir et blanc court de l’une à l’autre.

Dans la salle à manger, huit danseuses sont peintes sur les murs, comme dans les maisons de Pompéi. L’Antiquité est à la mode.

À l’étage, la chambre de la maîtresse de maison a la forme d’une tente, à seize côtés, éclaircie par de nombreux miroirs. C’est là qu’elle meurt. Son lit de bois doré y est toujours.

Juste au-dessus, une pièce entière sert de penderie : de grands placards de chêne, pour une garde-robe colossale. En une seule année, elle peut commander cent trente-six robes, quatre-vingt-sept chapeaux, cinq cent vingt paires de chaussures. Et près de mille paires de gants. Deux fois par an, elle distribue ce qui ne lui plaît plus aux femmes de son entourage.

Lui, il préfère le jardin. Près de l’entrée, un petit pavillon à huit côtés : il aime s’y installer en été, et il en a fait son cabinet de travail.

Le musée montre aussi un tableau que vous avez sûrement déjà vu : le Premier consul sur un cheval cabré, franchissant les Alpes, peint par David. Et une table de porcelaine, commandée après la victoire d’Austerlitz. Au centre, l’Empereur en costume de sacre. Autour de lui, les portraits de ses maréchaux.

Remontons plus loin encore. La famille de Rose vit en Martinique depuis plus de cinquante ans. Elle y exploite une plantation de canne à sucre. La petite fille est élevée au couvent. Chez elle, on reçoit beaucoup. Elle y prend le goût du monde, et de la société.

Son mariage est un mariage arrangé. Son beau-père a été gouverneur de la Martinique. Elle a tout juste seize ans. Six ans plus tard, le couple se sépare.

Elle retourne alors dans son île, avec la petite Hortense. Elle y reste trois ans. Ce sont les débuts de la Révolution qui la ramènent en France : elle veut retrouver son fils, resté en pension.

Et lui, d’où vient-il ? Napoléon Bonaparte naît à Ajaccio, en 1769, un an après le rattachement de la Corse à la France. Il est élève dans une école militaire, puis officier. À vingt-six ans, il est général, et il commande l’armée de l’Intérieur.

Tout va ensuite très vite. Premier consul. Puis consul à vie, par un vote des Français. Puis empereur. La cérémonie du Sacre a lieu le 2 décembre 1804, à Notre-Dame de Paris.

{@allee-pagerie} Vous croisez l’allée de la Pagerie. La Pagerie, c’est le nom de la plantation où elle est née, en Martinique. Elle n’y est jamais retournée. Mais un homme de sa famille est enterré à Rueil, tout près d’elle, dans l’église : son oncle, qui fut gouverneur de la Martinique.

Revenons à Hortense, car sa vie est un roman. Reine de Hollande à vingt-trois ans, elle s’ennuie à La Haye. Son mari, Louis, prend le parti de ses sujets hollandais contre son propre frère. L’Empereur s’exaspère. En 1810, Louis doit abdiquer, et s’enfuit à l’étranger.

Elle, elle reste. Son beau-père lui laisse son titre : on dit désormais la reine Hortense. Elle a sa propre maison, un hôtel à Paris, un château au nord de la capitale. Elle voyage, elle élève ses fils, elle paraît aux cérémonies de la cour.

Car l’Empereur compte sur elle. Quand il rassemble sa Grande Armée au bord de la Manche, pour envahir l’Angleterre, c’est sa belle-fille qui fait les honneurs. Elle se tient à ses côtés pendant les grandes manœuvres. Plus tard, il la nomme protectrice d’une école, fondée pour les enfants des soldats tombés à la bataille d’Austerlitz.

Puis tout s’écroule. À la chute de l’Empire, elle rejoint sa mère à Malmaison. Le tsar Alexandre l’admire, au point de faire jaser. Il veille sur elle. C’est sous sa pression que le nouveau roi, Louis XVIII, lui accorde un titre de duchesse et une pension.

Mais quand Napoléon revient de l’île d’Elbe, il est furieux. Sa belle-fille s’est arrangée avec ses ennemis. Elle essuie, pour la première fois, sa colère. Il lui pardonne : il a besoin de ses neveux à ses côtés. Vous connaissez la suite : Waterloo, la dernière visite, et l’exil.

{@pavillon-garde}{vérifier} Regardez sur votre droite, juste avant de croiser l’avenue de Bois-Préau. Un bâtiment ancien, surmonté d’un fronton en triangle. Sur la pierre, une guirlande sculptée. Et sur le côté, des chevaux. C’est l’ancien pavillon de garde. ${PAUSE}

Il est élevé par les deux architectes du château, à partir de 1801. Il sert d’écurie au piquet de cavalerie, qui surveille l’entrée du domaine. Vous êtes à l’ancienne porte de Malmaison. Du château jusqu’ici, vous avez marché près d’un kilomètre : et vous n’êtes pas sorti de chez elle.

## Avenue Paul-Doumer

{@avenue-paul-doumer} Traversez l’avenue de Bois-Préau aux passages piétons, et continuez tout droit. La grande route change de nom : elle devient l’avenue Paul-Doumer.

Il reste un personnage à raconter : le petit-fils. Louis-Napoléon a six ans quand sa grand-mère meurt, et sept quand sa famille est chassée de France. Il grandit en Suisse. Il a quarante-quatre ans quand il devient à son tour empereur, sous le nom de Napoléon III.

Une fois au pouvoir, il n’oublie pas Rueil. Il fait restaurer l’église, en payant une partie des travaux. Il lui offre son orgue. Il y fait placer un fauteuil, pour les jours où il vient s’y recueillir. Ce fauteuil est aujourd’hui au musée de la ville.

Il rachète Malmaison, et y installe un premier musée. Il paie la mairie. Il surveille de près le dessin du blason. Le N, le château, l’hortensia : toute sa famille en trois images.

Au musée, on garde aussi un objet touchant. Des couronnes, que l’on avait déposées sur le tombeau de sa mère. Elles sont tressées avec des cordages de bateau. Pas n’importe quel bateau : « La Belle Poule », le navire qui a ramené en France le corps de Napoléon, depuis l’île de Sainte-Hélène.

Puis vient la guerre de 1870, contre la Prusse. C’est la fin du Second Empire. Et l’on se bat à Rueil même : en janvier 1871, c’est la bataille de Buzenval. Le musée de la ville lui consacre une salle.

L’Empire ne reviendra pas. Mais Rueil garde tout. L’église, les tombeaux, la mairie, le blason. Tous les deux ans, la ville organise même une grande fête en costumes, le Jubilé impérial.

Plus loin sur cette avenue, hors de notre chemin, se dresse une grande caserne, bien plus ancienne que l’Empire. Le roi Louis XV la fait bâtir pour ses Gardes suisses, les soldats chargés de sa protection. Elle est classée monument historique. Et souvenez-vous de l’acte de décès, devant l’église. L’homme qui tenait la plume était un ancien officier de ces Gardes suisses.

Au musée, une salle réserve une surprise : mille six cents figurines, toute la Grande Armée en miniature. Et dès l’entrée, une fresque vous accueille. Elle vient de la maison de Bourrienne, le secrétaire qui racontait les promenades de son maître, et les cloches de Rueil.

Il manque une date à cette histoire. Celle de la fin. Après Waterloo, l’Empereur déchu est envoyé à Sainte-Hélène, une île perdue au milieu de l’Atlantique. Il y meurt en mai 1821. Dix-neuf ans plus tard, un navire ramène son corps en France. Ce navire, c’est « La Belle Poule ». Celui des cordages, tressés en couronnes pour le tombeau d’Hortense.

Hortense, justement. Elle a eu quatre fils. Les trois premiers avec son mari. L’aîné meurt enfant. Le deuxième s’appelle Napoléon-Louis. Le troisième, Louis-Napoléon. Avec de tels prénoms, on comprend l’embarras des historiens.

Le quatrième naît en 1811, loin des regards. Son père est un officier, le comte de Flahaut. On l’appellera le duc de Morny.

Le troisième, souvenez-vous, c’est l’un des deux petits garçons qui menaient le cortège, le jour des obsèques. Il avait six ans. Il marchait derrière le cercueil de sa grand-mère, dans les rues que vous venez de parcourir.

Quant à l’oncle Eugène, il finit sa vie en Bavière. Son beau-père, le roi, le fait duc de Leuchtenberg. Il s’occupe de ses terres. Le château de Bois-Préau lui a consacré une grande exposition, pour sa réouverture.

Rueil a eu d’autres bienfaiteurs que cette famille. Les deux Américains qui ont donné Bois-Préau, Edward Tuck et Julia Stell, ont laissé leurs noms à une avenue, à un boulevard, et à un hôpital.

Osiris, lui, avait posé deux conditions à son cadeau. Que l’on fasse de Malmaison un musée consacré à Napoléon. Et que ses propres collections d’art soient exposées à part, dans un pavillon. Il y est toujours, à droite de l’entrée.

Un autre pavillon abrite des voitures à cheval. L’une d’elles est une berline : l’Empereur s’en est servi pendant la campagne de Russie, et jusqu’à la bataille de Waterloo. Une autre est un char funèbre. Celui de son enterrement, à Sainte-Hélène.

Au temps de sa splendeur, le domaine comptait trois châteaux. Malmaison. Bois-Préau. Et un troisième, plus loin sur les hauteurs : Buzenval. Celui-là même qui donnera son nom à la bataille de 1871.

Le couple a eu une autre adresse, à Paris : une maison louée rue Chantereine. Quand le général revient vainqueur de ses campagnes, on rebaptise la rue en son honneur. Elle s’appelle toujours la rue de la Victoire.

Et c’est Joséphine qui lance la carrière d’un jeune peintre, Antoine-Jean Gros. Elle le rencontre en Italie, et le présente à son mari. Le général lui donne un grade dans l’armée. Plus tard, il le charge de choisir les œuvres d’art que la France réclame aux pays vaincus, pour le musée du Louvre.

Quant au tombeau de Napoléon, vous savez où il se trouve : à Paris, sous le dôme des Invalides. Loin de Rueil, et loin d’elle.

## Retour à l’hôtel de ville

{@avenue-clemenceau} Tournez à droite, dans l’avenue Georges-Clemenceau. L’hôtel de ville est au bout, sur le boulevard du Maréchal-Foch.

Récapitulons cette histoire de famille. Une jeune femme de la Martinique, que l’on appelait Rose. Un général, qui l’a rebaptisée, couronnée, puis quittée. Un fils, vice-roi d’Italie, dont les descendants règnent encore en Europe. Une fille, reine malgré elle, enterrée près de sa mère. Et un petit-fils, empereur à son tour, qui a voulu que cette ville n’oublie rien.

Et l’hortensia du blason ? On le cultivait dans la grande serre de Malmaison, parmi les plantes rares rapportées par les naturalistes. Une fleur dont le nom ressemble tant à celui de la reine Hortense. On ne pouvait pas rêver mieux pour un blason.

Si cette histoire vous a plu, il vous reste trois portes à pousser, un autre jour. Celle de l’église, pour voir les deux tombeaux. Celle de l’ancienne mairie, pour le musée de la ville. Et celle du château. Vous pourrez alors y aller par le parc de Bois-Préau, d’une grille à l’autre : comme elle le faisait, sans sortir de chez elle.

La ville garde aussi les noms. Avenue de l’Impératrice-Joséphine. Rue du Prince-Eugène. Allée de la Pagerie. Avenue Napoléon-Bonaparte. Place Osiris. Avenue Tuck-Stell. Vous les avez presque tous croisés. Et vous savez maintenant les lire.

{@boulevard-foch} Vous retrouvez le boulevard du Maréchal-Foch. L’hôtel de ville est à quelques pas.

En une heure, vous avez traversé soixante-dix ans d’histoire. De l’achat d’une maison de campagne, en 1799, à l’inauguration d’une mairie, en 1869. Entre les deux : un empire, un divorce, un exil, et un second empire.

{@fin} Vous voici revenu à votre point de départ. Regardez une dernière fois le blason de Rueil, si vous le croisez sur un mur ou sur un drapeau. Un N. Un château. Un hortensia. Vous savez maintenant ce qu’il raconte. Merci de votre écoute.`,
};

// Repères de mise en espace. Croisements relevés dans OpenStreetMap ; bâtiments géocodés ou situés par l'autrice.
// Contrôle : node scripts/walks/mise-en-espace.mjs rueil-napo-jo
export const anchors = {
  depart: { label: "Hôtel de ville, 13 boulevard du Maréchal-Foch", lat: 48.878068, lng: 2.180262 },
  "vers-mairie": { label: "Hôtel de ville", lat: 48.878068, lng: 2.180262 },
  "ancienne-mairie": { label: "Ancienne mairie, place du 11-Novembre", lat: 48.87785, lng: 2.18141 },
  "rue-vaillant-couturier": { label: "Rue Paul-Vaillant-Couturier", lat: 48.87785, lng: 2.18141 },
  "place-eglise": { label: "Place de l’Église", lat: 48.87645, lng: 2.18134 },
  eglise: { label: "Église Saint-Pierre-Saint-Paul", lat: 48.87645, lng: 2.18134 },
  "rue-jean-le-coz": { label: "Rue Jean-Le-Coz, face à l’église", lat: 48.876182, lng: 2.18059 },
  "carrefour-floquet": { label: "Carrefour de la rue Charles-Floquet", lat: 48.875202, lng: 2.177545 },
  "avenue-josephine": { label: "Avenue de l’Impératrice-Joséphine", lat: 48.875202, lng: 2.177545 },
  "bois-preau-entree": { label: "Entrée du parc de Bois-Préau", lat: 48.87513, lng: 2.1771 },
  "bois-preau-grille": { label: "Grille du parc de Bois-Préau, face à l’avenue de Bois-Préau", lat: 48.874906, lng: 2.175552 },
  "avenue-josephine-suite": { label: "Avenue de l’Impératrice-Joséphine", lat: 48.874906, lng: 2.175552 },
  "rue-prince-eugene": { label: "Croisement de la rue du Prince-Eugène", lat: 48.87434, lng: 2.170105 },
  "place-osiris": { label: "Place Daniel-Iffla-Osiris", lat: 48.874924, lng: 2.168535 },
  "avenue-chateau": { label: "Avenue du Château-de-la-Malmaison", lat: 48.874879, lng: 2.168549 },
  "chateau-prince-eugene": { label: "Avenue du Château, croisement de la rue du Prince-Eugène", lat: 48.87337, lng: 2.168958 },
  "grille-malmaison": { label: "Grille du château de Malmaison", lat: 48.871798, lng: 2.169368 },
  "grille-sur-place": { label: "Grille du château de Malmaison", lat: 48.871798, lng: 2.169368 },
  "retour-depart": { label: "Grille du château de Malmaison", lat: 48.871798, lng: 2.169368 },
  "retour-prince-eugene": { label: "Avenue du Château, croisement de la rue du Prince-Eugène", lat: 48.87337, lng: 2.168958 },
  "retour-osiris": { label: "Place Daniel-Iffla-Osiris", lat: 48.875014, lng: 2.168317 },
  "allee-pagerie": { label: "Croisement de l’allée de la Pagerie", lat: 48.87681, lng: 2.171989 },
  "pavillon-garde": { label: "Ancien pavillon de garde, angle de l’avenue de Bois-Préau", lat: 48.877188, lng: 2.173313 },
  "avenue-paul-doumer": { label: "Avenue Paul-Doumer", lat: 48.877367, lng: 2.173463 },
  "avenue-clemenceau": { label: "Avenue Georges-Clemenceau, au coin de l’avenue Paul-Doumer", lat: 48.879407, lng: 2.179429 },
  "boulevard-foch": { label: "Boulevard du Maréchal-Foch", lat: 48.878409, lng: 2.180672 },
  fin: { label: "Hôtel de ville", lat: 48.878068, lng: 2.180262 },
};

// Lieux numérotés sur la carte, dans l'ordre de passage.
export const places = [
  { name: "Départ et retour : hôtel de ville, 13 boulevard du Maréchal-Foch", lat: 48.878068, lng: 2.180262, position: 1 },
  { name: "L’ancienne mairie de 1869 et son aigle", lat: 48.87785, lng: 2.18141, position: 2 },
  { name: "L’église Saint-Pierre-Saint-Paul : tombeaux de Joséphine et d’Hortense", lat: 48.87645, lng: 2.18134, position: 3 },
  { name: "La grille du parc de Bois-Préau et la statue de Joséphine", lat: 48.874906, lng: 2.175552, position: 4 },
  { name: "La place Daniel-Iffla-Osiris", lat: 48.874924, lng: 2.168535, position: 5 },
  { name: "La grille du château de Malmaison", lat: 48.871798, lng: 2.169368, position: 6 },
  { name: "L’ancien pavillon de garde, à l’angle de l’avenue de Bois-Préau", lat: 48.877188, lng: 2.173313, position: 7 },
];

const MN = (page, chemin) => ({
  reference: `Musée national des châteaux de Malmaison et de Bois-Préau, « ${page} »`,
  url: `https://musees-nationaux-malmaison.fr/chateau-malmaison/${chemin}`,
});
const MERIMEE = (ref, titre) => ({
  reference: `Ministère de la Culture, base Mérimée, notice ${ref} (${titre})`,
  url: `https://pop.culture.gouv.fr/notice/merimee/${ref}`,
  license: "Licence Ouverte",
});
const FN = (page, chemin) => ({
  reference: `Fondation Napoléon, « ${page} »`,
  url: `https://www.napoleon.org/${chemin}`,
});
const WP = (title, path) => ({
  reference: `Wikipédia, « ${title} »`,
  url: `https://fr.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});

export const accessedOn = "2026-11-13";

export const sources = [
  { claim: "Adresse de départ : 13 boulevard du Maréchal-Foch, 92500 Rueil-Malmaison (hôtel de ville).", reference: "Base Adresse Nationale", url: "https://adresse.data.gouv.fr/", license: "Licence Ouverte 2.0" },
  { claim: "Tracé, longueurs, temps de marche, rues suivies et croisées (rue du Prince-Eugène, allée de la Pagerie, place Daniel-Iffla-Osiris, avenues privées Delille, Vigée-Lebrun et Marmontel), absence d’escalier ; statue de Neptune dans le parc.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org/#map=16/48.8750/2.1745", license: "ODbL" },
  { claim: "Armoiries de Rueil données par décret de Napoléon III à l’inauguration de la mairie, le 1er septembre 1869 : N d’or surmonté d’une étoile, château de Malmaison, fleur d’hortensia en souvenir de la reine Hortense. Musée : acte de décès de Joséphine rédigé par Pierre-Louis Busset, ancien officier des Gardes suisses (« femme de Napoléon Bonaparte, général en chef de l’armée d’Italie ») ; couronnes du sarcophage d’Hortense faites avec les cordages de « La Belle Poule » ; fauteuil de Napoléon III dans l’église ; guerre de 1870 et bataille de Buzenval du 19 janvier 1871 ; 1 600 figurines de la Grande Armée.", ...FN("Musée de l’histoire de Rueil-Malmaison", "magazine/lieux/musee-de-lhistoire-de-rueil-malmaison/") },
  { claim: "« Je considère les habitants de Rueil comme s’ils étaient de ma famille » (Napoléon III) ; l’avenue de l’Impératrice-Joséphine était sous l’Empire une grande allée de l’église au château, Bourrienne et les cloches ; pavillon de garde de Percier et Fontaine (à partir de 1801), écurie du piquet de cavalerie, à l’angle de l’avenue de Bois-Préau et de l’avenue Napoléon-Bonaparte ; entrée du château en forme de tente militaire ; cèdre de Marengo ; dernier passage de Napoléon avant l’exil (« Que c’est beau la Malmaison ! ») ; promenades en calèche et en canot, visite du tsar Alexandre en mai 1814 ; Napoléon III proclamé empereur en 1852 ; parc privé de la Malmaison.", ...FN("Itinéraire Rueil-Malmaison (Karine Huguenaud, 1996)", "magazine/itineraires/rueil-malmaison/") },
  { claim: "Hôtel de ville (ancienne mairie) construit en 1869 par les architectes Lebois et Prince sur le modèle de celui de Fontainebleau, aux frais de Napoléon III.", ...MERIMEE("IA00064604", "hôtel de ville") },
  { claim: "Façade de l’ancienne mairie : horloge, blason sculpté et aigle aux ailes déployées au-dessus de la fenêtre du balcon ; N couronné à l’arrière. Statue visible à la grille de Bois-Préau qui fait face à l’avenue de Bois-Préau ; grille de Malmaison à l’endroit où l’avenue Tuck-Stell devient l’avenue du Château, face à un parking, château presque invisible de la rue ; pavillon de garde à fronton triangulaire, guirlande et chevaux sculptés ; horloge et armes de Richelieu en haut de la façade de l’église, devise et lettres J et H non trouvées.", reference: "Photographies et Google Street View, vérification par l’autrice le 13 novembre 2026", url: "https://www.google.com/maps/@48.8750,2.1745,16z" },
  { claim: "Joséphine : née en 1763 aux Trois-Îlets (Martinique), Marie-Joseph-Rose de Tascher de la Pagerie ; envoyée à Paris à 16 ans, mariage avec Alexandre de Beauharnais, deux enfants, séparation ; emprisonnés aux Carmes sous la Terreur, elle seule échappe à l’exécution, libérée après trois mois ; rencontre de Bonaparte en 1795, mariage civil le 9 mars 1796 sans le consentement de la famille Bonaparte, prénom Joséphine donné par Bonaparte ; couronnée impératrice en 1804 ; divorce en 1809 devant la cour aux Tuileries, elle garde son rang, l’Élysée, le château de Navarre et Malmaison ; étés des petits-enfants à Malmaison, souvenir du futur Napoléon III ; morte le 29 mai 1814 d’une angine infectieuse, entourée d’Eugène et d’Hortense.", ...MN("Joséphine et Bonaparte", "josephine-et-bonaparte") },
  { claim: "Malmaison : « mala domus », repaire de Normands, nom attesté en 1244 ; terre achetée en 1390 par Guillaume Goudet, sergent d’armes de Charles VI, restée dans sa descendance jusqu’en 1763 ; louée à des financiers ; Le Couteulx du Molay en 1771, salon de Madame du Molay (abbé Delille, Vigée-Lebrun, Bernardin de Saint-Pierre) ; vendue le 21 avril 1799 à Joséphine pour 325 000 francs, achat confirmé par Bonaparte à son retour d’Égypte ; siège du gouvernement avec les Tuileries de 1800 à 1802 ; Hagerman en 1828, reine Christine d’Espagne en 1842, Napoléon III en 1861 ; dégâts de 1870 et caserne ; vente en 1877 à un marchand de biens qui lotit le parc ; Osiris en 1896, parc réduit à 6 hectares, don à l’État en 1903, musée en 1905.", ...MN("Histoire du château de Malmaison", "histoire-du-chateau-de-malmaison") },
  { claim: "Famille Bonaparte, clan fermé, Joséphine jamais vraiment acceptée ; repères biographiques de Napoléon (né à Ajaccio le 15 août 1769, un an après le rattachement de la Corse, école de Brienne, général en chef de l’armée de l’Intérieur le 26 octobre 1795, consul à vie en 1802, Sacre le 2 décembre 1804 à Notre-Dame, divorce le 15 décembre 1809, mariage avec Marie-Louise d’Autriche en avril 1810, naissance de son fils le 20 mars 1811, mort le 5 mai 1821, retour du corps le 15 décembre 1840) ; famille de Joséphine en Martinique depuis plus de cinquante ans, exploitation sucrière, éducation au couvent, mariage arrangé en 1779 avec le fils d’un ancien gouverneur de la Martinique, séparation en 1785, séjour de trois ans en Martinique avec Hortense à partir de 1788 ; Alexandre de Beauharnais président du club des Jacobins, guillotiné, Rose dénoncée anonymement et sauvée par la chute de Robespierre ; présentation à un banquier, départ pour l’Italie deux jours après le mariage, lettres et jalousie ; Joseph chargé de trouver une propriété, emprunt au régisseur des vendeurs ; citations sur le divorce ; vie quotidienne à Malmaison (chambre commune, repas de 11 heures-midi, promenades, billard, chasse, lecture, bibliothèque de 13 000 ouvrages, musique, théâtre) ; château en très mauvais état, contreforts, statues et vases de Marly et du Louvre, obélisques du château de Richelieu ; tente militaire de 1801, huissier ; vestibule (colonnes de stuc, faux marbre, miroirs coulissants, volières, dallage) ; danseuses pompéiennes ; salle du conseil construite en dix jours ; portraits de cheiks et statuettes égyptiennes ; appartement de 1803 ; chambre en forme de tente à seize pans ; salle des atours (985 paires de gants, 87 chapeaux, 520 paires de chaussures, 136 robes en une année) ; pavillon d’été, pavillon Osiris et conditions du don, pavillon des voitures (berline de Russie et de Waterloo, char funèbre de Sainte-Hélène) ; tableau de David, table d’Austerlitz ; trois châteaux du domaine (Malmaison, Buzenval, Bois-Préau) ; rue Chantereine devenue rue de la Victoire ; le peintre Gros présenté par Joséphine ; tombeau de Napoléon aux Invalides.", reference: "Musée national des châteaux de Malmaison et de Bois-Préau, dossier pédagogique « Napoléon et Joséphine » destiné aux enseignants", url: "https://musees-nationaux-malmaison.fr/chateau-malmaison/sites/malmaison/files/malmaison_-_dossier_enseignants.pdf" },
  { claim: "Malmaison, résidence privée à une demi-heure de Paris, à la différence des Tuileries, de Saint-Cloud et de Fontainebleau ; Percier et Fontaine, style consulaire ; réunions de travail, réceptions, concerts, bals et jeux champêtres.", ...MN("Le domaine", "le-domaine") },
  { claim: "Église Saint-Pierre-Saint-Paul : construite à partir de 1584, façade terminée en 1635 par Jacques Lemercier sur ordre de Richelieu, très proche de celle de la Sorbonne ; classée monument historique en 1941.", ...MERIMEE("IA00064577", "église paroissiale Saint-Pierre, Saint-Paul") },
  { claim: "Mort de Joséphine et embarras du maire Léonard Bertin (Napoléon a abdiqué le 6 avril, exil à l’île d’Elbe) ; décès déclaré le 2 juin, matin des obsèques ; cortège mené par les deux fils d’Hortense, souverains étrangers, maréchaux ; aucun mot dans les documents du conseil municipal ; caveau provisoire ; demande d’Eugène et d’Hortense en 1821, ordonnance de Louis XVIII avec la seule inscription « À Joséphine, Eugène et Hortense » ; monument de marbre blanc, statue en prière comme au Sacre ; translation du corps en septembre 1825 ; monument d’Hortense élevé par son fils, selon son souhait.", reference: "Ville de Rueil-Malmaison, « À la mémoire de Joséphine… depuis 200 ans »", url: "https://www.villederueil.fr/a-la-memoire-de-josephinedepuis-200-ans/" },
  { claim: "Tombeau de Joséphine dans la chapelle à droite du chœur (architecte Berthault, statue de Cartellier dans la pose du Sacre de David) ; tombeau de l’oncle Tascher de la Pagerie, gouverneur de la Martinique ; monument d’Hortense à gauche du chœur ; restauration sur ordre de Napoléon III en 1857 ; buffet d’orgue du sculpteur florentin Baccio d’Agnolo offert par Napoléon III.", ...FN("Église Saint-Pierre-Saint-Paul, Rueil-Malmaison", "magazine/lieux/eglise-saint-pierre-saint-paul-rueil-malmaison") },
  { claim: "Sur la façade de l’église : devise « Liberté, égalité, fraternité » au-dessus du porche central, lettres J et H sur la corniche (non retrouvées sur les photographies) ; Napoléon III finance une partie de la restauration.", ...WP("Église Saint-Pierre-Saint-Paul de Rueil-Malmaison", "%C3%89glise_Saint-Pierre-Saint-Paul_de_Rueil-Malmaison") },
  { claim: "Eugène de Beauharnais (né en 1781) : aide de camp de Bonaparte en 1797, Égypte et Marengo, vice-roi d’Italie, adopté en 1806, mariage avec Auguste-Amélie de Bavière, six enfants, campagne de Russie, devise « Honneur et fidélité », retraite à Munich, visites à Hortense, mort en 1824 ; sa fille Joséphine de Leuchtenberg épouse Oscar Bernadotte, à l’origine des souverains de Suède, Norvège, Danemark, Belgique et Luxembourg. Hortense (née en 1783) : éducation chez Madame Campan, mariage avec Louis Bonaparte, trois fils, reine de Hollande en 1806, abdication de Louis en 1810, titre de reine, hôtel à Paris et château de Saint-Leu, exil à Arenenberg de 1817 à 1837 ; son troisième fils devient Napoléon III.", ...MN("Eugène et Hortense de Beauharnais", "eugene-et-hortense-de-beauharnais") },
  { claim: "Hortense : mariage en janvier 1802 contre la volonté des deux époux, elle trouve son mari sans allure, quatre mois de vie commune de 1802 à 1807 ; naissance de Louis-Napoléon en 1808 ; hôtesse au camp de Boulogne en 1805 ; princesse protectrice de la fondation d’Écouen ; Louis prend le parti des Hollandais ; retour à Malmaison en 1814, admiration du tsar Alexandre, duchesse de Saint-Leu et pension sous sa pression ; colère de Napoléon au retour de l’île d’Elbe, qui a besoin de ses neveux.", ...FN("Hortense de Beauharnais (1783-1837), reine de Hollande", "histoire-des-2-empires/biographies/beauharnais-hortense-de-1783-1837-reine-de-hollande/") },
  { claim: "Bois-Préau : parc de 17 hectares ; demeure bâtie entre 1697 et 1700 pour Frédéric Léonard et son fils, imprimeurs du roi ; Jean Garnier, ancien marmiton, maître d’hôtel de la reine ; Anne-Marie Julien refuse de vendre, retrouvée noyée le 9 mars 1808 ; lettre de Napoléon de septembre 1809 ; 200 000 francs envoyés trois semaines après le divorce, contrat du 29 janvier 1810 ; murs abattus ; médecin, intendant, 7 500 volumes ; Édouard Rodrigues-Henriques en 1853, Bizet, George Sand, bibliothèque pour les pauvres ; don d’Edward Tuck et Julia Stell en 1926 ; réouverture le 9 octobre 2022 après trente ans ; statue de Joséphine par Vital Dubray (1865), remplacée en 2021 par une copie en résine et poudre de marbre.", ...MN("Bois-Préau", "bois-preau") },
  { claim: "Parc de Malmaison : de 60 hectares à 726 hectares en 1814 ; Percier et Fontaine (clôture, écuries, pavillons de garde, piquet de cavalerie, grille sur la grande route), projets jugés trop classiques ; Jean-Marie Morel, « patriarche des jardins anglais », chalet suisse, vacherie, laiterie, vachers suisses ; bergerie de mérinos ; Berthault : temple de l’Amour, monument à la Mélancolie, grotte de rochers de Fontainebleau, bassin de Neptune, rivière et lac navigable, vues sur l’aqueduc de Marly et le château de Saint-Germain ; serre chaude de 50 mètres, poêles à charbon, arbustes de 5 mètres, vases grecs ; botanistes et Muséum, expéditions ; environ 200 plantes fleuries pour la première fois en France (magnolia pourpre, pivoine arbustive, hibiscus, camélia, dahlia) ; plus de 250 espèces de roses ; Redouté peintre de fleurs en 1805 ; cygnes noirs, kangourous, émeus, autruches, zèbres, orangs-outans, animaux transférés au Muséum ; parc actuel de 6 hectares, réintroduction des plantes.", ...MN("Le parc de Malmaison", "le-parc-de-malmaison") },
  { claim: "Jean-Marie Morel (1728-1810), architecte de la Petite Malmaison commandée en 1803 ; serre achevée en 1805 ; salon où Joséphine recevait ses invités pour le thé après la visite des serres ; demeure privée.", ...FN("La Petite Malmaison", "magazine/lieux/la-petite-malmaison") },
  { claim: "Temple de l’Amour, avenue Marmontel, conçu par Berthault en 1807, au bord de la rivière de Malmaison ; Bois-Préau acquis par Joséphine en 1810.", reference: "Ville de Rueil-Malmaison, « Sites et monuments »", url: "https://www.villederueil.fr/sortir-loisirs/les-lieux-culturels-et-patrimoniaux/sites-et-monuments/" },
  { claim: "Mausolée du Prince impérial (1856-1879), fils de Napoléon III, tué par les Zoulous au Natal en combattant dans l’armée anglaise ; monument de 1938 sur une parcelle de l’ancien domaine impérial.", ...MERIMEE("PA00135375", "mausolée du prince impérial") },
  { claim: "Reconnaissance du « lien exceptionnel » du château et du domaine de la Malmaison « avec l’histoire de la Nation ».", reference: "Ministère de la Culture, Commission nationale du patrimoine et de l’architecture, extrait du procès-verbal de la séance du 12 septembre 2019", url: "https://www.culture.gouv.fr/Media/Thematiques/Monuments-historiques-Sites-patrimoniaux-remarquables/Fichiers/Proces-verbaux/CNPA-Proposition-DN-Malmaison" },
  { claim: "Napoléon III rachète le château en 1861 pour y installer un premier musée, offre le buffet d’orgue, surveille la création du blason ; Jubilé impérial tous les deux ans.", reference: "Réseau des Villes impériales, « Rueil-Malmaison »", url: "https://www.ville-imperiale.com/villes/rueil-malmaison/" },
  { claim: "Caserne des Gardes suisses (caserne Guynemer), avenue Paul-Doumer, classée monument historique en 1974.", ...MERIMEE("PA00088135", "caserne des Gardes suisses") },
  { claim: "Caserne construite sur ordre de Louis XV pour les Gardes suisses, chargés de la protection du roi.", ...WP("Musée des Gardes suisses", "Mus%C3%A9e_des_Gardes_suisses") },
];
