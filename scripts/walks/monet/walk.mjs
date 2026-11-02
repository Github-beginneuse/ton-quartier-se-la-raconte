// Balade « Monet » : de Cocoon space (10 rue de Milan, Paris 9e) à la gare Saint-Lazare. Aller simple.
// Fil rouge : en janvier 1877, Claude Monet s'installe au 17 rue Moncey, dans un pied-à-terre prêté
// par Caillebotte, pour peindre la gare Saint-Lazare. On suit son chemin, de chez lui jusqu'à la gare,
// en passant par le pont de l'Europe (Caillebotte) et chez son marchand, Durand-Ruel, rue de Rome.
// Écrite selon docs/charte-ecriture.md, à partir de fiche-recherche.md validée par l'autrice le 30/10/2026.
// Balade test proposée au public, sans marche test (vérifications sur Street View, voir la fiche).
// Des personnes peuvent avoir une valise : tracé sans escalier (controle-trace.md).
//
// Aller simple (route-aller.json = route.json), ~1 825 m, 24 min : rue de Milan, rue de Clichy,
//   rue Moncey, rue Blanche, rue de la Trinité, rue de Clichy, rue d'Athènes, rue de Londres,
//   place de l'Europe, rue de Vienne, rue de Rome
//   sur place ~4 min : à l'arrivée, au coin de la rue de Rome, devant la cour de Rome
//   pas de retour (anecdotes vide)
// Une ligne commençant par "## " devient un intertitre.
// Repères de mise en espace ({@lieu}, {arrêt}, {reprise}, {attendre}, {vérifier}) : scripts/walks/anchors.mjs.

export const walk = {
  slug: "monet",
  title: "Sur les pas de Monet : de la rue de Milan à la gare Saint-Lazare",
  neighborhood: "Saint-Georges et quartier de l’Europe, Paris 9e et 8e",
  // Marche 24 min + arrêt à l'arrivée ~4 min.
  durationMinutes: 30,
  distanceMeters: 1825,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons, en particulier la rue de Clichy, la place de l’Europe et la rue de Rome, très passantes. Le trajet ne comporte pas d’escalier : il convient aussi si vous avez une valise.",
  thingsToSpot: [
    "La plaque de Georges Enesco, devant l’entrée des 26 et 28 rue de Clichy",
    "Le balcon de fer forgé du 17 rue Moncey, où Monet s’installe en 1877",
    "L’église de la Trinité",
    "Le Casino de Paris, au 16 rue de Clichy",
    "La plaque de Maurice Ravel, au 21 rue d’Athènes",
    "Les toits des quais de la gare, depuis la place de l’Europe",
    "« Consigne à vie », les valises empilées d’Arman, dans la cour de Rome",
  ],
  intro: `## Rue de Milan

{@depart}{arrêt} Vous êtes rue de Milan, devant le numéro 10. Une petite rue, longue de cent quatre-vingts mètres à peine. Elle a été ouverte en 1831, quand on a créé ici un quartier tout neuf, le quartier de l’Europe. Ses rues portent des noms de grandes villes du continent : Milan, Londres, Amsterdam, Vienne, Rome. À l’époque, Milan est la capitale d’un royaume, celui de Lombardie-Vénétie.

La rue a aussi sa place au théâtre. Georges Feydeau, le maître du vaudeville, situe un acte de sa pièce « Tailleur pour dames » au 70, rue de Milan. Inutile de chercher ce numéro : il n’existe pas. Feydeau l’a inventé.

Cette balade vous emmène, en une trentaine de minutes, jusqu’à la gare Saint-Lazare. Sur les pas d’un peintre. En janvier 1877, Claude Monet quitte la campagne, au bord de la Seine, et vient s’installer à deux pas d’ici. Il vient pour une raison précise : peindre la gare. Ses quais, ses fumées, sa lumière.

Nous allons suivre son chemin, de chez lui jusqu’à la gare. En route, vous croiserez un ami peintre, un marchand de tableaux, un pont célèbre, et tout un quartier de théâtres et de musiciens. Le trajet ne compte aucun escalier. Si vous avez une valise, vous êtes d’ailleurs au bon endroit : à l’arrivée, d’autres valises vous attendent.

## Rue de Clichy

{@rue-de-clichy}{reprise} Mettez-vous en route vers la rue de Clichy, toute proche, au bout de la rue de Milan. Traversez-la aux passages piétons, et prenez-la à gauche, en montant.

La rue de Clichy est très ancienne. Elle suit presque exactement le tracé d’une voie romaine, celle qui allait de Lutèce, le Paris de l’Antiquité, jusqu’à Harfleur, à l’embouchure de la Seine. On l’appelait la voie de la mer. Bien plus tard, avant qu’on y bâtisse des maisons, ce n’était qu’un chemin : le chemin de Clichy, du nom du village où il menait.

Au dix-huitième siècle, autour de cette rue, la bonne société se fait construire des « folies ». Ce sont des maisons de plaisir, au milieu de grands jardins, où l’on donne des fêtes. Les plus célèbres de ces jardins s’appellent Tivoli, comme ceux d’une ville italienne. On y trouve des montagnes russes et une grande roue. Tout cela a disparu. Mais vous en retrouverez la trace un peu plus loin.

{@enesco} De l’autre côté de la rue, devant l’entrée commune des numéros 26 et 28, regardez la plaque. Elle rappelle qu’un grand musicien a vécu ici : Georges Enesco, le musicien roumain. Il habite cette maison pendant près d’un demi-siècle.

{@rue-de-liege} Vous croisez la rue de Liège. Avant de s’appeler ainsi, elle portait le nom d’une autre ville d’Europe : c’était la rue de Berlin. Continuez tout droit, et tournez à droite dans la rue Moncey.

## Rue Moncey

{@rue-moncey} Vous voici dans la rue qui porte le nom d’un maréchal, Moncey. En 1814, les armées étrangères marchent sur Paris, et le maréchal défend le quartier voisin, les Batignolles. La rue est percée un peu plus tard, en 1841.

{@monet} Au début de la rue, arrêtez-vous devant le numéro 17. Levez les yeux : un long balcon de fer forgé, et au-dessus des fenêtres, des visages sculptés dans la pierre.

C’est ici que tout commence. Depuis plusieurs années, Claude Monet vit à Argenteuil, au bord de la Seine. Il y peint la campagne. En janvier 1877, il quitte Argenteuil et s’installe ici, au numéro 17. Ce pied-à-terre lui est prêté par un ami, un autre peintre : Gustave Caillebotte. Retenez ce nom. Vous allez retrouver Caillebotte sur un pont.

Pourquoi ici ? Parce que la gare Saint-Lazare est toute proche. Après des années à peindre la campagne, Monet veut peindre le progrès technique, un sujet très à la mode. Les quais de la gare, ses abords, le pont de l’Europe : voilà ce qu’il vient chercher. Un peintre des champs qui s’installe en ville pour peindre des locomotives.

Et Caillebotte, qui est-il ? Un jeune peintre, de huit ans plus jeune que Monet, mais d’une tout autre condition. À la mort de son père, il hérite d’une fortune considérable. Il n’a pas besoin de vendre ses tableaux pour vivre. Alors il aide ses amis : il achète leurs toiles, il organise et finance leurs expositions. Celle de 1877, la troisième exposition des impressionnistes, c’est en grande partie lui qui la rend possible. À sa mort, il lègue sa collection à l’État.

{@square-moncey} Le long de la rue, un petit jardin, le square Moncey. À sa place se dressait un hôtel particulier, bâti pour le comte Pillet-Will, l’un des dirigeants de la Banque de France, et propriétaire d’un vignoble célèbre, le Château Margaux. La demeure n’a vécu qu’une trentaine d’années, avant d’être démolie.

{@maupassant} Au bout de la rue, au numéro 2, à l’angle de la rue Blanche, a vécu un jeune homme de lettres : Guy de Maupassant. Pendant quatre ans, avant que Monet n’arrive, il habite ici une chambre de quatre mètres sur trois, au rez-de-chaussée, sur une cour sans lumière. Il y écrit ses premiers textes. Et il y reçoit Gustave Flaubert, qu’il vient de rencontrer.

## Rue Blanche

{@rue-blanche} Tournez à droite dans la rue Blanche, et descendez-la.

Pourquoi « Blanche » ? On n’en est pas sûr. L’explication la plus probable : au dix-septième siècle, des tombereaux chargés de plâtre, venus des carrières de Montmartre, passaient sans cesse par ici. Sur un plan ancien, elle s’appelle aussi la rue de la Croix-Blanche, du nom d’un cabaret. C’était un vieux chemin, qui menait du village des Porcherons aux carrières. Les maisons commencent à s’y bâtir au temps de Louis XIV.

{@berlioz} Au numéro 44, en 1844, Hector Berlioz s’installe avec sa femme, l’actrice Harriet Smithson. Mais c’est elle qui va y vivre, seule.

Leur histoire est un roman. Harriet Smithson est une actrice anglo-irlandaise. En 1827, à Paris, Berlioz la voit jouer Shakespeare. Il en tombe éperdument amoureux. Elle ne veut pas de lui : ses lettres enflammées l’effraient plus qu’elles ne la touchent. Alors il décide de la conquérir par la musique. Il compose une symphonie qui raconte un amour fou : la Symphonie fantastique. Quelques années plus tard, ils se marient. Mais le mariage est un échec, et le couple se sépare. Voilà pourquoi, rue Blanche, elle vit seule.

Gardez le nom de Berlioz en tête : vous allez le retrouver en bas de la rue.

{@christuskirche} Au numéro 25, une église protestante allemande, la Christuskirche. Sa façade date de 1911.

{@choudens} Au numéro 21, un hôtel particulier construit en 1901 par l’architecte Charles Girault, pour un éditeur de musique, Paul de Choudens, sa femme et leurs trois filles. L’hôtel a eu plusieurs vies. Pendant plus d’un demi-siècle, il abrite une école de théâtre, que l’on appelle simplement l’école de la rue Blanche. Puis il est laissé à l’abandon, et squatté. Restauré, il est devenu un club privé.

Au numéro 17, un hôtel particulier construit en 1829 pour un général, Jean Le Marois.

{@theatre-de-paris} Au numéro 15, le théâtre de Paris. Ici s’étendaient les jardins d’une folie, celle du duc de Richelieu. Sur ces terrains, on installe plus tard une grande patinoire, où l’on patine sur des roulettes. Puis la patinoire laisse la place à un théâtre.

Son premier directeur, le comédien Lugné-Poe, y fait découvrir aux Parisiens deux grands auteurs du Nord : le Norvégien Ibsen et le Suédois Strindberg. En 1906, une comédienne célèbre, Réjane, achète le théâtre et lui donne son nom. Quand elle le revend, elle impose par contrat que son nom disparaisse. C’est ainsi qu’en 1919, il devient le théâtre de Paris. Plus tard, la grande comédienne Elvire Popesco le dirige, et crée une deuxième salle sous les toits, à la place des ateliers de costumes. On y joue aussi des opérettes d’Offenbach, comme « La Belle Hélène ».

## La Trinité

{@rue-de-la-trinite} En bas de la rue Blanche, tournez à droite dans la rue de la Trinité.

{@trinite} Sur votre gauche, l’église de la Trinité. Elle n’a pas toujours été ici. Une première église, en bois, a été bâtie un peu plus haut, rue de Clichy. Le baron Haussmann, qui transforme alors Paris, la fait reconstruire ici, au bout de la perspective de la rue de la Chaussée-d’Antin. On la bâtit en hauteur, au-dessus d’un petit square, pour rattraper le début de la pente de Montmartre. Sa façade, très décorée, s’inspire de la Renaissance italienne.

C’est dans cette église que l’on a célébré les obsèques de trois grands compositeurs : Rossini, Bizet, et Berlioz. Le Berlioz de la rue Blanche.

Et il y a quelques années, l’église a livré une surprise. Après l’incendie de Notre-Dame, en 2019, on s’aperçoit que ses horloges ont le même mécanisme que celle de la cathédrale. Elles sortent des mêmes ateliers, et datent de la même année. Celles de la Trinité sont simplement plus petites.

{@rue-de-clichy-bas} Au bout de la rue de la Trinité, tournez à droite dans la rue de Clichy, et remontez-la. Mettez l’audio sur pause, et reprenez l’écoute devant le numéro 16, sur votre droite, juste avant la rue d’Athènes, qui part en face.

{@casino-de-paris}{attendre}{arrêt} Arrêtez-vous devant le numéro 16 : le Casino de Paris. Ne vous y trompez pas : ici, « casino » ne veut pas dire salle de jeux, mais salle de spectacle. C’est à cet endroit que se dressait la première église de la Trinité, celle en bois. Puis viennent une patinoire, baptisée le Pôle Nord, et le music-hall.

Après la Première Guerre mondiale, Mistinguett et Maurice Chevalier y triomphent. En 1931, Joséphine Baker y chante pendant treize mois. C’est là qu’elle interprète l’une de ses chansons les plus célèbres : « J’ai deux amours ». Et bien plus tard, Serge Gainsbourg y enregistre un album en public.

{@hugo} En face, de l’autre côté de la rue, au numéro 21, à l’angle de la rue d’Athènes, a vécu Victor Hugo. Pendant quatre ans, au quatrième étage, il écrit ici un roman, « Quatrevingt-treize ».

## Rue d’Athènes

{@rue-d-athenes}{reprise} Reprenez votre marche : traversez la rue de Clichy aux passages piétons, et prenez la rue d’Athènes, qui part en arrière, sur la gauche.

Cette rue a été ouverte en 1826 par deux hommes qui ont créé tout le quartier, Hagerman et Mignon. Vous ferez leur connaissance à la place de l’Europe. Son premier nom ? La rue de Tivoli, comme les jardins de plaisir qui se trouvaient ici. Vous voyez : il en reste une trace. Ce n’est qu’en 1881 qu’elle prend le nom d’Athènes.

Le 30 janvier 1918, pendant la Première Guerre mondiale, des avions allemands bombardent le quartier. Ici, les numéros 2 et 3 sont touchés. Le même jour, une bombe tombe aussi sur la rue de Clichy. Quelques mois plus tard, ce sera la rue Moncey.

{@sarah-bernhardt} Au numéro 1 bis, un immeuble protégé comme monument historique, tout comme son voisin, le 3 bis. La grande tragédienne Sarah Bernhardt y a vécu.

Au numéro 6, un hôtel particulier a appartenu à Jules Jaluzot, le fondateur des grands magasins du Printemps. Au numéro 8, il y avait une salle de concert, la salle des Agriculteurs. Et au numéro 20 se trouvait le siège d’une compagnie qui a construit trois lignes du métro de Paris : le Nord-Sud. Une entreprise privée, concurrente de la compagnie du métro, qui finira par l’absorber.

{@ravel} Au numéro 21, cherchez la plaque. Elle rend hommage à Maurice Ravel. Elle a été dévoilée en 2019. Il y avait ici un hôtel, l’hôtel d’Athènes, où le compositeur séjourne souvent, pendant une dizaine d’années. Pourquoi ici ? Parce que juste en face, au numéro 22, vivent ses amis, les Godebski. Cipa Godebski et sa femme, Ida, tiennent l’un des salons les plus importants de Paris, pendant plus de vingt ans. On y croise des musiciens, des écrivains, des artistes. Ravel leur dédie une œuvre, sa Sonatine. Et ce sont leurs deux enfants, Jean et Mimi, qui ont inspiré à Ravel l’une de ses œuvres : « Ma mère l’Oye ».

Feydeau, encore lui, a aussi fait passer par ici l’un de ses personnages. Dans sa pièce « Monsieur chasse ! », un acte se déroule au 40, rue d’Athènes. Comme le 70, rue de Milan, ce numéro est inventé.

{@rue-de-londres} Au bout de la rue, traversez la rue d’Amsterdam aux passages piétons, et continuez tout droit : c’est la rue de Londres.

## Rue de Londres

La rue de Londres, elle aussi, est née en 1826, sur les terrains d’Hagerman et de Mignon. Elle devait être large : au moins quinze mètres.

{@debussy} Un peu plus loin, au numéro 42, a vécu un autre compositeur : Claude Debussy. Il habite ici pendant huit ans.

Tout près d’ici, derrière ces immeubles, il y a les voies de la gare. Et c’est le long de cette rue qu’est née la toute première gare de la région parisienne. À l’époque, on ne dit pas une gare, mais un embarcadère. Le quartier vient à peine de sortir de terre : on l’appelle la Petite-Pologne.

Elle est l’œuvre de deux frères, Émile et Isaac Pereire. Ce sont de grands entrepreneurs du dix-neuvième siècle : la banque, l’immobilier, et surtout les chemins de fer. Émile Pereire dirige une compagnie qui construit une ligne de train entre Paris et Saint-Germain-en-Laye. Il rêve d’installer sa gare en plein centre, place de la Madeleine, là où les voitures à cheval auraient assez de place pour attendre les voyageurs.

Mais les riverains protestent. Alors les Pereire se replient ici, en contrebas de la place de l’Europe, le long de la rue de Londres. En attendant mieux, on bâtit dans la tranchée une gare provisoire, une simple construction couverte d’un enduit jaune. Ses bâtiments enjambent les voies, juste à la sortie d’un tunnel qui passe sous la place de l’Europe. Deux rampes, à ciel ouvert, descendent vers les quais.

Le 24 août 1837, le premier train en part. Il va jusqu’au Pecq, au pied de Saint-Germain. Quelques années plus tard, la gare descend un peu plus bas, au coin de la rue d’Amsterdam, que vous venez de traverser, et de la rue Saint-Lazare. C’est cette rue qui lui donne son nom.

Quarante ans après ce premier train, la gare a grandi. Et c’est elle, avec ses trains et ses nuages de vapeur, que Monet vient peindre.

C’est aussi une réponse à la critique. Trois ans plus tôt, en 1874, l’un de ses tableaux a été critiqué : « Impression, soleil levant ». Monet choisit alors de peindre une gare enfumée. Il écrit au directeur de la compagnie des chemins de fer de l’Ouest, pour demander l’autorisation de peindre dans la gare. Il précise qu’il a hésité avec la gare du Nord. Le directeur accepte, et lui offre les meilleures conditions.

## Place de l’Europe

{@place-de-l-europe}{arrêt} Vous arrivez sur la place de l’Europe. Les voitures y tournent de tous côtés : traversez prudemment, aux passages piétons. Puis avancez jusqu’à la grille, et arrêtez-vous pour écouter.

Rappelez-vous les deux hommes de la rue d’Athènes, Hagerman et Mignon. Le premier est un banquier suédois. Le second est serrurier du roi Charles X. En 1826, ils achètent les terrains où se trouvaient les jardins de Tivoli. Ils y dessinent un quartier en étoile, autour d’une grande place, avec un jardin au milieu. Et ils donnent aux rues des noms de grandes villes d’Europe.

Mais le chemin de fer est passé par là. Quand on élargit les voies, la place disparaît, puis elle est refaite au-dessus d’elles. Aujourd’hui, la place est un pont. Regardez en contrebas : les grands toits de métal et de verre qui couvrent les quais de la gare.

Au temps de Monet, il y avait ici un immense viaduc de fer, aux poutres croisées en forme de X. Il venait de remplacer le vieux tunnel. Et la gare elle-même venait de s’agrandir. En 1867, Paris accueille une Exposition universelle, et la gare agrandie est inaugurée par trois empereurs à la fois : Napoléon III, l’empereur d’Autriche François-Joseph, et le tsar de Russie Alexandre II.

Ce pont de fer, deux peintres l’ont rendu célèbre. Monet, bien sûr. Et son ami Caillebotte, celui qui lui prête l’appartement de la rue Moncey. Dans son tableau « Le Pont de l’Europe », on voit un homme élégant en chapeau haut-de-forme, une jeune femme à l’ombrelle, un ouvrier en blouse grise qui regarde vers la gare, et un chien.

La compagne de Caillebotte apparaît d’ailleurs dans ce tableau. Le tableau est aujourd’hui à Genève. Les deux peintres resteront proches : bien des années plus tard, Caillebotte sera le témoin de mariage de Monet.

Le pont que vous voyez n’est plus celui qu’ils ont peint : il a été remplacé en 1931. Mais la vue sur les voies est toujours là. Depuis 2018, la place porte aussi le nom de Simone Veil, la première présidente du Parlement européen élu par tous les citoyens.

Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.

## Rue de Rome

{@rue-de-vienne}{reprise} Reprenez votre marche. Sur la place, prenez à gauche la rue de Vienne. Au bout, traversez la rue de Rome aux passages piétons, et descendez-la à gauche, vers la gare.

Mettez l’audio sur pause, et reprenez l’écoute au croisement de la rue de Stockholm, la première rue sur votre droite.

{@durand-ruel}{attendre} Vous êtes rue de Rome. Juste avant la rue de Stockholm, sur votre droite, au numéro 35, habitait Paul Durand-Ruel, le marchand de tableaux qui a le plus soutenu les impressionnistes.

Durand-Ruel a grandi dans la peinture. La boutique de ses parents vendait des pinceaux, des couleurs, des chevalets, avant que son père ne devienne marchand de tableaux. Dès 1870, Paul est séduit par Monet et par Pissarro. Il fonde même une revue d’art, et en confie la direction à un écrivain, Ernest Feydeau. C’est le père de Georges Feydeau, l’auteur du 70, rue de Milan.

Durand-Ruel croit en ces peintres que l’État et les marchands boudent : Monet, Renoir, Pissarro. Il les expose à Londres d’abord, puis à Paris et à Bruxelles. En 1876, la deuxième exposition des impressionnistes se tient même dans ses propres locaux. Il s’endette lourdement pour les soutenir. Mais les expositions ne se vendent pas, et Monet et Pissarro finissent même par le quitter pour un concurrent.

Son pari réussit pourtant, mais loin d’ici. En 1886, à New York, il expose trois cents toiles, en grande partie impressionnistes. C’est un succès, et la première reconnaissance officielle de ces peintres. Parmi ces toiles, il y en a dix de Caillebotte.

Et dans cet appartement, au numéro 35, Durand-Ruel passe à Monet une commande étonnante : trente-six toiles pour décorer les portes de son grand salon. Des toiles fixées sur des châssis légers, que l’on peut retirer. Monet en livre deux, puis il y travaille avec acharnement. Des portes peintes par Monet, rue de Rome : quelques années plus tôt, il peignait les trains, à quelques pas d’ici.

Continuez à descendre la rue de Rome. Elle longe la tranchée des voies. Au début du vingtième siècle, on élargit cette tranchée, et la rue doit être soutenue au-dessus des voies. Sur votre gauche, derrière la grille, voyez les grandes halles métalliques des quais.

C’est aussi la rue des musiciens : on y trouve plus de luthiers et de magasins de musique que partout ailleurs à Paris.

Les tableaux de la gare, eux, ont marqué un écrivain : Émile Zola. Il les admire. Et une douzaine d’années plus tard, il écrit un roman sur le monde du chemin de fer, « La Bête humaine ». L’histoire se déroule tout au long de la ligne qui part d’ici, de Saint-Lazare au Havre. On dit souvent que le roman a deux héros : le mécanicien Jacques Lantier, et sa locomotive, la Lison, qu’il aime plus qu’une femme.

{@arrivee} Au bout de la rue, vous voici devant la gare. Traversez une dernière fois la rue de Rome, aux passages piétons, et arrêtez-vous au coin, devant la cour de Rome.`,
  tour: `## La gare Saint-Lazare

{@arrivee-sur-place} Regardez dans la cour : une étrange colonne de valises, empilées les unes sur les autres. Elles sont en bronze. C’est une œuvre d’Arman, un artiste célèbre pour ses accumulations d’objets du quotidien. Elle s’appelle « Consigne à vie », et elle est là depuis 1985. Si vous avez une valise, la vôtre, vous pouvez la garder. De l’autre côté du grand bâtiment, dans la cour du Havre, Arman a fait la même chose avec des pendules : « L’Heure de tous ».

Vous êtes au bout du chemin de Monet. Il a demandé l’autorisation de peindre à l’intérieur de la gare, et il l’a obtenue. Il y peint une série de douze tableaux, dont des vues du grand hall. Ce qui l’intéresse, ce n’est pas le détail des machines. C’est la lumière qui change, et les nuages de vapeur.

En avril 1877, il en montre plusieurs à la troisième exposition des impressionnistes. Dans la même exposition, son ami Caillebotte présente son « Pont de l’Europe ». La gare, ses abords, le pont : tout ce que vous venez de traverser était accroché aux mêmes murs. C’est sa première série consacrée à un seul sujet. Plus tard, il y aura les Meules, et les Nymphéas. L’un de ces tableaux de la gare, Monet le vend à Caillebotte. Il est aujourd’hui au musée d’Orsay, grâce au legs de son ami.

La gare, elle, a bien changé depuis le petit bâtiment jaune de la rue de Londres. La façade que vous avez devant vous date d’un grand agrandissement, à la fin des années 1880. C’est aujourd’hui la deuxième gare de France : plus de cent millions de voyageurs y passent chaque année. Ses façades et sa grande salle sont protégées comme monuments historiques.

Le grand bâtiment entre les deux cours, face à la gare, était un hôtel, l’hôtel Terminus. En 1894, un anarchiste, Émile Henry, y lance une bombe dans le café. Aujourd’hui, c’est toujours un hôtel.

La gare a aussi fait du cinéma. Jean Renoir y tourne une partie de « La Bête humaine », d’après le roman d’Émile Zola. Et c’est ici que Claude Lelouch filme la dernière scène d’« Un homme et une femme » : les retrouvailles de ses deux héros.

Votre balade s’arrête ici. Si vous prenez un train, regardez la lumière sous la verrière. Vous la verrez peut-être comme Monet. Bon voyage.`,
  anecdotes: "",
};

// Repères de mise en espace : où se trouve ce dont parle un paragraphe marqué {@identifiant}.
// Rue : point du tracé où on la rencontre (reperes.txt). Bâtiment : son adresse, géocodée
// (Nominatim, OpenStreetMap). Contrôle : node scripts/walks/mise-en-espace.mjs monet
export const anchors = {
  depart: { label: "10 rue de Milan, Cocoon space", lat: 48.878924, lng: 2.328497 },
  "rue-de-clichy": { label: "Rue de Clichy", lat: 48.878986, lng: 2.329243 },
  enesco: { label: "26-28 rue de Clichy", lat: 48.878905, lng: 2.329732 },
  "rue-de-liege": { label: "Rue de Liège", lat: 48.879603, lng: 2.329319 },
  monet: { label: "17 rue Moncey", lat: 48.879882, lng: 2.329571 },
  "rue-moncey": { label: "Rue Moncey", lat: 48.879775, lng: 2.329236 },
  "square-moncey": { label: "Square Moncey", lat: 48.880054, lng: 2.330499 },
  maupassant: { label: "2 rue Moncey", lat: 48.880204, lng: 2.331226 },
  "rue-blanche": { label: "Rue Blanche", lat: 48.880125, lng: 2.331105 },
  berlioz: { label: "44 rue Blanche", lat: 48.879696, lng: 2.331482 },
  christuskirche: { label: "25 rue Blanche, Christuskirche", lat: 48.879455, lng: 2.331083 },
  choudens: { label: "21 rue Blanche, hôtel de Choudens", lat: 48.879201, lng: 2.331235 },
  "theatre-de-paris": { label: "15 rue Blanche, théâtre de Paris", lat: 48.878736, lng: 2.331098 },
  "rue-de-la-trinite": { label: "Rue de la Trinité", lat: 48.87788, lng: 2.33186 },
  trinite: { label: "Église de la Sainte-Trinité", lat: 48.877303, lng: 2.331388 },
  "rue-de-clichy-bas": { label: "Rue de Clichy, en bas", lat: 48.877735, lng: 2.330983 },
  "casino-de-paris": { label: "16 rue de Clichy, Casino de Paris", lat: 48.878448, lng: 2.330507 },
  hugo: { label: "21 rue de Clichy, à l’angle de la rue d’Athènes", lat: 48.878076, lng: 2.330217 },
  "rue-d-athenes": { label: "Rue d’Athènes", lat: 48.878076, lng: 2.330217 },
  "sarah-bernhardt": { label: "1 bis rue d’Athènes", lat: 48.878017, lng: 2.328524 },
  ravel: { label: "21 rue d’Athènes, hôtel ATN", lat: 48.877849, lng: 2.327919 },
  "rue-de-londres": { label: "Rue de Londres", lat: 48.877976, lng: 2.327283 },
  debussy: { label: "42 rue de Londres", lat: 48.878052, lng: 2.326544 },
  "place-de-l-europe": { label: "Place de l’Europe - Simone Veil", lat: 48.878946, lng: 2.32377 },
  "rue-de-vienne": { label: "Rue de Vienne", lat: 48.879102, lng: 2.323263 },
  "durand-ruel": { label: "35 rue de Rome", lat: 48.877326, lng: 2.322863 },
  arrivee: { label: "Coin de la rue de Rome, cour de Rome", lat: 48.87565, lng: 2.3241 },
  "arrivee-sur-place": { label: "Cour de Rome, « Consigne à vie »", lat: 48.875571, lng: 2.324227 },
};

// Lieux numérotés sur la carte, dans l'ordre de passage.
export const places = [
  { name: "Départ : Cocoon space, 10 rue de Milan", lat: 48.878924, lng: 2.328497, position: 1 },
  { name: "17 rue Moncey : Monet s’y installe en janvier 1877", lat: 48.879882, lng: 2.329571, position: 2 },
  { name: "15 rue Blanche : le théâtre de Paris", lat: 48.878736, lng: 2.331098, position: 3 },
  { name: "L’église de la Trinité", lat: 48.877303, lng: 2.331388, position: 4 },
  { name: "16 rue de Clichy : le Casino de Paris", lat: 48.878448, lng: 2.330507, position: 5 },
  { name: "21 rue d’Athènes : la plaque de Maurice Ravel", lat: 48.877849, lng: 2.327919, position: 6 },
  { name: "Place de l’Europe : la vue sur les quais de la gare", lat: 48.878946, lng: 2.32377, position: 7 },
  { name: "35 rue de Rome : chez Paul Durand-Ruel, le marchand des impressionnistes", lat: 48.877326, lng: 2.322863, position: 8 },
  { name: "Arrivée : cour de Rome, devant la gare Saint-Lazare", lat: 48.875571, lng: 2.324227, position: 9 },
];

const WP = (title, path) => ({
  reference: `Wikipédia, « ${title} »`,
  url: `https://fr.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});

export const accessedOn = "2026-10-30";

export const sources = [
  { claim: "Tracé, longueurs, temps de marche, rues suivies, virages et traversées ; absence d’escalier sur le trajet.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org/#map=17/48.8780/2.3270", license: "ODbL" },
  { claim: "Rue de Milan : 180 m entre la rue de Clichy et la rue d’Amsterdam ; ouverte en 1831 lors de la création du quartier de l’Europe ; Milan, capitale du royaume de Lombardie-Vénétie ; le « 70, rue de Milan » fictif de Feydeau dans « Tailleur pour dames ».", ...WP("Rue de Milan", "Rue_de_Milan") },
  { claim: "Rue de Clichy : tracé de la voie romaine de Lutèce à Harfleur, dite « voie de la mer » ; ancien chemin de Clichy ; folies de 1730 à 1842, jardins de Tivoli avec montagnes russes et grande roue ; Georges Enesco au n° 26 de 1908 à 1955 ; première église de la Trinité, patinoire du Pôle Nord puis Casino de Paris aux n° 16-18 ; Victor Hugo au 4e étage du n° 21, à l’angle de la rue d’Athènes, de 1874 à 1878, où il écrit « Quatrevingt-treize ».", ...WP("Rue de Clichy", "Rue_de_Clichy") },
  { claim: "Rue de Liège, ancienne rue de Berlin ; quartier de l’Europe dessiné par Hagerman et Mignon, place prévue avec un jardin, viaduc de 1865-1868 aux entretoises en X, remplacé en 1931, qui inspire Monet et Caillebotte ; nom de Simone Veil donné en 2018.", ...WP("Place de l’Europe - Simone Veil (Paris)", "Place_de_l%27Europe_-_Simone_Veil_(Paris)") },
  { claim: "Quartier de l’Europe : le banquier suédois Jonas-Philip Hagerman et Sylvain Mignon, serrurier du roi Charles X, achètent en 1826 les terrains des jardins de Tivoli, plan en étoile, rues aux noms de villes européennes.", ...WP("Quartier de l’Europe", "Quartier_de_l%27Europe") },
  { claim: "Rue Moncey : maréchal Moncey, défenseur des Batignolles en 1814 ; percée en 1841, nom de 1844 ; hôtel Pillet-Will (1872-1903), régent de la Banque de France et propriétaire du Château Margaux, remplacé par le square Moncey ; Guy de Maupassant au n° 2, à l’angle de la rue Blanche, de 1872 à 1876, chambre de 4 m sur 3 sur cour, premiers écrits, visites de Flaubert ; Claude Monet au n° 17 en janvier 1877, pied-à-terre prêté par Gustave Caillebotte, pour peindre la gare, le pont de l’Europe et les Batignolles.", ...WP("Rue Moncey (Paris)", "Rue_Moncey_(Paris)") },
  { claim: "Rue Blanche : nom probablement dû aux tombereaux de plâtre des carrières de Montmartre ; « rue de la Croix-Blanche » sur un plan de 1672 ; Berlioz au n° 44 en 1844 avec Harriet Smithson, qui y vit seule ; Christuskirche au n° 25, façade de 1911 ; hôtel de Choudens au n° 21 ; théâtre de Paris au n° 15.", ...WP("Rue Blanche", "Rue_Blanche") },
  { claim: "Hôtel de Choudens : construit en 1901 par Charles Girault pour l’éditeur de musique Paul de Choudens, sa femme et leurs trois filles ; école de théâtre de 1943 à 1997 ; abandon et squat, restauration, club privé depuis 2018.", ...WP("Hôtel de Choudens", "H%C3%B4tel_de_Choudens") },
  { claim: "Théâtre de Paris : terrains de la folie Richelieu, patinoire à roulettes, Nouveau-Théâtre de Lugné-Poe qui fait découvrir Ibsen et Strindberg ; racheté par Réjane en 1906 ; théâtre de Paris en 1919, Réjane ayant refusé par contrat que son nom soit gardé.", ...WP("Théâtre de Paris", "Th%C3%A9%C3%A2tre_de_Paris") },
  { claim: "Église de la Sainte-Trinité : première église en bois rue de Clichy, reconstruite sur décision d’Haussmann au bout de la perspective de la Chaussée-d’Antin ; obsèques de Rossini, Berlioz et Bizet ; horloges au mécanisme identique à celle de Notre-Dame, des ateliers Collin-Wagner, 1867, découverte en 2019.", ...WP("Église de la Sainte-Trinité de Paris", "%C3%89glise_de_la_Sainte-Trinit%C3%A9_de_Paris") },
  { claim: "Casino de Paris : « casino » au sens de salle de spectacle ; Mistinguett et Maurice Chevalier après la guerre ; Joséphine Baker en 1931, treize mois, « J’ai deux amours » ; Serge Gainsbourg en 1985 (album « Gainsbourg Live »).", ...WP("Casino de Paris", "Casino_de_Paris") },
  { claim: "Rue d’Athènes : ouverte sur les terrains d’Hagerman et Mignon (1826), ancienne rue de Tivoli, nom actuel en 1881 ; n° 1 bis, monument historique, Sarah Bernhardt ; n° 6, hôtel de Jules Jaluzot, fondateur du Printemps ; n° 8, salle des Agriculteurs ; n° 20, siège du Nord-Sud, absorbé par la compagnie du métro ; n° 21, hôtel d’Athènes où séjourne Ravel de 1921 à 1932, plaque de 2019 ; n° 22, les Godebski, dont les enfants Jean et Mimi inspirent « Ma mère l’Oye » ; le « 40, rue d’Athènes » fictif de Feydeau dans « Monsieur chasse ! ».", ...WP("Rue d’Athènes (Paris)", "Rue_d%27Ath%C3%A8nes_(Paris)") },
  { claim: "Rue de Londres : percée en 1826 sur les terrains d’Hagerman et Mignon, largeur minimale de 15 m ; Claude Debussy au n° 42 de 1884 à 1892.", ...WP("Rue de Londres (Paris)", "Rue_de_Londres_(Paris)") },
  { claim: "Frères Pereire : Émile et Isaac, entrepreneurs (banque, immobilier, chemins de fer).", ...WP("Frères Pereire", "Fr%C3%A8res_Pereire") },
  { claim: "Gare Saint-Lazare : Émile Pereire, directeur de la compagnie de Paris à Saint-Germain, veut sa gare place de la Madeleine ; gare provisoire à enduit jaune dans la tranchée près de la place de l’Europe ; premier convoi le 24 août 1837 vers Le Pecq, première gare d’Île-de-France ; gare d’Alfred Armand et Eugène Flachat à l’angle de la rue d’Amsterdam et de la rue Saint-Lazare ; deuxième gare de France, environ 114 millions de voyageurs en 2024 ; façades, salle des pas perdus et hall protégés ; hôtel Terminus, attentat d’Émile Henry au café le 12 février 1894 ; Monet en 1877, autorisation de peindre dans la gare, série de douze tableaux ; « Consigne à vie » et « L’Heure de tous » d’Arman (1985) ; « La Bête humaine » de Jean Renoir (1938) et la scène finale d’« Un homme et une femme » de Claude Lelouch (1966).", ...WP("Gare de Paris-Saint-Lazare", "Gare_de_Paris-Saint-Lazare") },
  { claim: "Claude Monet : série de la gare Saint-Lazare en 1877, huit tableaux envoyés à la troisième exposition impressionniste ; l’idée des séries s’impose peu à peu avec les gares Saint-Lazare.", ...WP("Claude Monet", "Claude_Monet") },
  { claim: "« Le Pont de l’Europe » de Caillebotte (1876), exposé à la troisième exposition impressionniste en 1877 ; homme au haut-de-forme, jeune femme à l’ombrelle, ouvrier en blouse grise regardant vers la gare, chien ; conservé au Petit Palais de Genève.", ...WP("Le Pont de l’Europe", "Le_Pont_de_l%27Europe") },
  { claim: "Rue de Rome : longe la tranchée de la gare, tranchée élargie en 1909-1910 avec un encorbellement soutenant la rue ; plus grande concentration de luthiers et de magasins de musique de Paris ; n° 35, Paul Durand-Ruel y habite et y meurt.", ...WP("Rue de Rome (Paris)", "Rue_de_Rome_(Paris)") },
  { claim: "Paul Durand-Ruel : marchand et soutien des impressionnistes, galeries à Paris, Londres, Bruxelles ; lourdement endetté ; expositions sans succès, départ de Monet et Pissarro pour Georges Petit ; exposition de 300 toiles à New York en 1886, première reconnaissance officielle ; commande à Monet en 1882 de trente-six toiles amovibles pour les portes de son grand salon, au 35 rue de Rome, deux livrées fin 1882, travail acharné en 1883.", ...WP("Paul Durand-Ruel", "Paul_Durand-Ruel") },
  { claim: "« Consigne à vie » : accumulation de valises en bronze d’Arman, commande publique installée en 1985 dans la cour de Rome.", ...WP("Consigne à vie", "Consigne_%C3%A0_vie") },
  { claim: "Façades et vues vérifiées en images : balcon et décor sculpté du 17 rue Moncey ; plaque d’Enesco aux 26-28 rue de Clichy ; plaque de Ravel au 21 rue d’Athènes ; vue sur les toits des quais depuis la place de l’Europe ; grille et halles des quais rue de Rome ; cour de Rome et « Consigne à vie ».", reference: "Google Street View, vérification par l’autrice et par Claude le 30 octobre 2026", url: "https://www.google.com/maps/@48.8780,2.3270,17z" },
];
