// Balade : de la place Sainte-Claire à la place Saint-André (Grenoble).
// Fil rouge : « Grenoble, la ville qui a dit non » (Journée des Tuiles, 7 juin 1788) et Stendhal.
// Écrite selon docs/charte-ecriture.md (ton conteuse, écrit pour l'oreille, pauses d'observation).
//
// Boucle, aller et retour différents (route-aller.json, route-retour.json ; route.json = les deux).
//   aller  ~970 m, 13 min : place Sainte-Claire, rue du Président-Carnot, place Notre-Dame,
//          rue Frédéric-Taulier, place de Lavalette, parvis du musée, tour de l'Isle, quai Jongkind,
//          rue Abel-Servien, quai Stéphane-Jay, place de Bérulle, rue Cujas, rue du Palais
//          (tracé corrigé le 2026-10-26 : par le parvis du musée et non à travers le bâtiment)
//   sur place ~7 min : place Saint-André
//   retour ~690 m, 9 min : rue d'Agier, place de Gordes, Jardin de Ville, place Grenette,
//          Grande Rue, rue Jean-Jacques-Rousseau (du numéro 20 au numéro 2)
// Une ligne commençant par "## " devient un intertitre. Chaque fait est rattaché à une source.
// Repères de mise en espace ({@lieu}, {arrêt}, {reprise}) : voir scripts/walks/anchors.mjs.

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";

export const walk = {
  slug: "grenoble-sainte-claire",
  title: "De la place Sainte-Claire à la place Saint-André : Grenoble, la ville qui a dit non",
  neighborhood: "Grenoble, centre historique",
  // Aller 13 min + sur place ~7 min + retour 9 min, plus les arrêts et les pauses.
  durationMinutes: 35,
  distanceMeters: 1650,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons, en particulier au carrefour du pont de la Citadelle, sur les quais de l’Isère et aux voies du tramway, place Notre-Dame. Le tramway est silencieux : regardez des deux côtés avant de traverser.",
  thingsToSpot: [
    "La halle Sainte-Claire, sa charpente de fonte et sa fontaine",
    "La fontaine des Trois Ordres, place Notre-Dame",
    "Les deux sculptures géantes du parvis du musée, de Calder et de Di Suvero",
    "La tour de l’Isle, accolée au musée de Grenoble, au bord de l’Isère",
    "La passerelle Saint-Laurent, longtemps le seul pont de la ville",
    "Les sillons laissés par les amarres des bateaux, à l’angle de la place de Bérulle et de la rue Madeleine",
    "La façade à deux couleurs du Palais du Parlement, place Saint-André",
    "La fontaine du berger, place de Gordes, et l’Hercule du Jardin de Ville",
    "La fontaine aux dauphins, place Grenette",
    "La plaque de la maison natale de Stendhal, au 14 rue Jean-Jacques-Rousseau",
  ],
  intro: `## Place Sainte-Claire

{arrêt} Imaginez. Nous sommes le samedi 7 juin 1788, ici, à Grenoble. C’est jour de marché. Les herbières, les marchandes de légumes, ont installé leurs paniers. Vers midi, les cloches se mettent à sonner. Pas pour la messe : c’est le tocsin, le signal d’alarme. Et ce sont des femmes qui tirent sur les cordes. Bientôt, des habitants montent sur les toits et lancent des tuiles sur les soldats du roi.

Ce jour-là, Grenoble a dit non. On l’appellera la Journée des Tuiles, et beaucoup y verront un prélude à la Révolution française. Je vous emmène jusqu’au lieu où tout s’est joué. En chemin, les rues, les quais et les places vont nous raconter qui a fait cette ville.

{@halle} Commençons par ce que vous avez sous les yeux : la halle Sainte-Claire. Le marché couvert est construit à la fin du dix-neuvième siècle par un architecte grenoblois, Hector Riondel. Il s’est inspiré des célèbres halles Baltard, à Paris. Le toit repose sur des piliers de fonte. Les murs de brique, eux, ne portent rien : ils ferment simplement l’espace.

Avant la halle, il y avait ici un couvent, le couvent Sainte-Claire. C’est lui qui a donné son nom à la place. Au début du dix-neuvième siècle, la ville achète le terrain pour en faire une place publique.

Regardez la façade : des têtes de lion aux angles, des mascarons, et, au pied du pignon, une fontaine sculptée. Elle montre un poisson entouré de rayons de soleil. Au sommet, trois roses. Ces trois roses représentaient les pouvoirs de la ville au Moyen Âge. On les retrouve encore aujourd’hui sur le blason de Grenoble. La fontaine est taillée dans la pierre de Villebois, en 1874. Et sur le toit, une lanterne garnie de volets de bois laisse entrer l’air et la lumière. Depuis 2007, la halle est inscrite aux monuments historiques. ${PAUSE}

## Rue du Président-Carnot

{@rue-carnot}{reprise} Mettez-vous en route : suivez les rails du tramway, en direction de la place Notre-Dame. La rue que vous prenez porte le nom d’un président de la République, Sadi Carnot. En juin 1894, il vient en visite officielle à Lyon. Un anarchiste italien de vingt ans, Caserio, le poignarde. Le président meurt dans la nuit. Après des funérailles nationales à Notre-Dame de Paris, il est inhumé au Panthéon. Son grand-père, Lazare Carnot, avait déjà été une grande figure de la Révolution. Une famille de républicains, sur le chemin d’une balade qui parle de révolution.

{@rue-hache} Sur votre droite part la rue Jean-François-Hache. Les Hache, c’est une dynastie d’ébénistes grenoblois. Pendant plus d’un siècle, de père en fils, ils fabriquent des meubles ornés de marqueterie, ces décors faits de petits morceaux de bois de couleurs différentes. Jean-François est le plus célèbre de la famille. En 1787, il réalise les parquets d’un salon de l’hôtel de Lesdiguières, que vous longerez au retour. Et l’un de ses frères, curé, siégera l’été suivant à l’assemblée de Vizille. Retenez ce nom, Vizille : vous allez le retrouver.

## Place Notre-Dame

{@place-notre-dame} Vous arrivez place Notre-Dame. Le tramway la traverse : prudence en traversant.

{@fontaine-trois-ordres} Sur votre gauche, au milieu de la place, une fontaine : la fontaine des Trois Ordres. La ville la fait construire en 1888, pour remplacer une petite fontaine. Elle est inaugurée quelques années plus tard par le président Félix Faure, en visite à Grenoble. Son nom évoque les trois ordres de l’Ancien Régime : la noblesse, le clergé et le tiers état. Les trois ordres du Dauphiné, justement, se réuniront ensemble au château de Vizille, près de Grenoble, quelques semaines après la Journée des Tuiles. ${PAUSE}

{@cathedrale} Sur votre droite, la cathédrale Notre-Dame. Elle a pris la suite d’une église plus ancienne, construite contre le rempart romain. Le 7 juin 1788, ses cloches sont parmi celles que les femmes ont fait sonner pour donner l’alarme.

{@ancien-eveche} Cette place est très ancienne. À la fin du troisième siècle, les Romains entourent la ville d’un rempart. L’une des deux portes de ce rempart se trouvait ici, au nord de la place. Elle a été démolie au début du dix-neuvième siècle. Une partie des vestiges est conservée sous vos pieds : le musée de l’Ancien Évêché, dont le niveau bas s’étend en partie sous la place, montre un baptistère et des restes du rempart romain.

## Rue Frédéric-Taulier

{@rue-taulier} Continuez le long des rails : vous voici rue Frédéric-Taulier. Frédéric Taulier est un Grenoblois, avocat, professeur de droit, et deux fois maire de la ville, au milieu du dix-neuvième siècle. Pendant son premier mandat, la ville crée un musée archéologique, et l’on achève les fortifications de la Bastille, cette colline que vous verrez tout à l’heure. On lui doit aussi une idée originale : en 1851, il ouvre une association alimentaire, une sorte de restaurant coopératif pour les ouvriers les plus pauvres. Il en tirera un livre, « Le Vrai Livre du Peuple ». Un maire qui s’occupait de nourrir les plus modestes : un nom de rue qui raconte une politique. Gardez-le en tête : vous le retrouverez au retour.

## Place de Lavalette

{@place-lavalette} Vous débouchez sur la place de Lavalette. Elle porte le nom d’un ancien maire de Grenoble, Charles Planelli, marquis de Lavalette. Retenez-le, lui aussi : son nom vous attend au retour, sur une fontaine. Avant lui, on appelait cet endroit la place du Bœuf : il menait à l’abattoir de la ville. Tournez à gauche et avancez sur le grand parvis du musée.

La grande avenue qui part de cette place porte le nom d’un autre enfant du pays : l’avenue du Maréchal-Randon. Jacques Randon est né à Grenoble, à la fin du dix-huitième siècle. Il fait carrière dans l’armée. Il devient gouverneur général de l’Algérie, puis ministre de la Guerre sous Napoléon III. Le nom d’un militaire de la colonisation, donné à la principale avenue d’un quartier : là encore, un nom de rue dit ce qu’une époque a voulu honorer.

## Le parvis du musée

{@monsieur-loyal} Sur le parvis, deux géants d’acier. Le premier s’appelle « Monsieur Loyal », d’Alexander Calder : neuf mètres de haut. Le second, un peu plus loin, c’est « Étoile polaire », de Mark di Suvero : vingt-trois mètres de haut, dix-huit d’envergure. Ils appartiennent au parc de sculptures du musée : une quinzaine d’œuvres monumentales, installées depuis 1988. ${PAUSE}

{@musee-grenoble} Le grand bâtiment, c’est le musée de Grenoble. Il est créé en 1798, par un professeur de dessin, Louis-Joseph Jay, bien avant la plupart des autres musées de province. Le bâtiment actuel est récent : il a pris la place d’une ancienne caserne, la caserne Vinoy. Quand on la démolit, on fait de l’endroit un grand parking ; pendant les Jeux olympiques d’hiver de 1968, on y dresse même un chapiteau où se produisent les vedettes de la chanson. Le musée a une fierté : en 1921, il est le premier musée public français à faire entrer dans ses collections un tableau de Picasso, « Femme lisant ». Il possède aussi l’un des tableaux les plus connus de Matisse, « Intérieur aux aubergines ».

Derrière ces tableaux, il y a un homme : Andry-Farcy, conservateur du musée pendant trente ans, à partir de 1919. Il obtient des œuvres de Matisse, de Picasso, de Monet, en leur promettant de les accrocher à côté des grands maîtres. Le scandale est énorme. Un membre de l’Institut parle d’une « honte nationale » ; ses adversaires surnomment sa salle d’art moderne le « rigolarium ». Farcy tient bon. Pendant la guerre, il cache dans les réserves des œuvres appartenant à des personnalités juives. Son goût pour un art que les nazis disent « dégénéré » lui vaut d’être arrêté par la Gestapo : il reste interné près d’un an. Puis il reprend sa place. Lui aussi a dit non.

## Quai Jongkind

{@tour-isle} Avancez jusqu’au bord de l’Isère, au pied de la vieille tour : c’est la tour de l’Isle. Elle est achevée en 1401. Elle sert à défendre la ville, et les consuls en font leur première « maison de ville », l’ancêtre de la mairie. Une passerelle de verre et d’acier la relie aujourd’hui au musée. Une tour du Moyen Âge et un musée moderne, main dans la main.

{@quai-jongkind} Longez maintenant la rivière vers la gauche : vous êtes sur le quai Jongkind. Johan Barthold Jongkind est un peintre néerlandais, l’un des précurseurs de l’impressionnisme. Claude Monet disait lui devoir l’éducation définitive de son œil. Jongkind découvre le Dauphiné et s’y installe, à La Côte-Saint-André. Il a peint les bords de l’Isère. Regardez la rivière : c’est un peu son atelier que vous longez. Et de l’autre côté de l’eau, voici la colline de la Bastille.

{@jeune-fille-debout} Le long du chemin, une statue de bronze : « Jeune fille debout », de Marcel Gimond. Le vieux mur derrière elle est un morceau de l’enceinte que Lesdiguières fait construire à la fin du seizième siècle, quand il s’empare de la ville. Et au carrefour, levez les yeux : à l’angle du mur, une échauguette, une petite tourelle de guet, protégée comme monument historique.

## Rue Abel-Servien

{@rue-abel-servien} Au carrefour du pont de la Citadelle, traversez au passage piéton, puis continuez, légèrement sur la droite, dans la rue piétonne : la rue Abel-Servien. Elle aussi s’appelait autrefois rue du Bœuf : elle conduisait à l’abattoir.

Abel Servien naît en 1593, selon la tradition au château de Biviers, tout près de Grenoble. Son père est consul de la ville. Lui devient diplomate. Pendant des années, il négocie à Münster, en Allemagne, la paix qui doit mettre fin à une guerre terrible, la guerre de Trente Ans. En octobre 1648, c’est lui qui signe, au nom de la France, les traités de Westphalie. La guerre de Trente Ans est finie.

Sur votre droite, derrière les voitures, c’est le quai Claude-Brosse. Qui était Claude Brosse ? Aucune des sources consultées pour cette balade ne le dit. Une énigme. Les plaques de rues gardent parfois des noms dont l’histoire s’est perdue.

{@rue-de-lionne} Au bout de la rue, une autre plaque porte le nom de son neveu : la rue de Lionne. Hugues de Lionne naît à Grenoble en 1611. Il sera le ministre des Affaires étrangères de Louis XIV. L’oncle a signé la paix de Westphalie ; le neveu a mené la diplomatie du Roi-Soleil. Deux Dauphinois au cœur de l’Europe.

## Quai Stéphane-Jay

{@passerelle-saint-laurent} Vous retrouvez la rivière. Sur votre droite, une passerelle enjambe l’Isère : la passerelle Saint-Laurent. Pendant des siècles, ce fut le seul pont de Grenoble. Ici, la rivière se resserre : avant le pont, on la passait à gué. Au Moyen Âge, l’évêque Hugues fait construire un pont de pierre ; une crue terrible l’emporte. D’autres ponts suivent, et d’autres crues. En 1651, la tour qui surmontait le pont s’effondre dans l’eau, emportant l’horloger et toute sa famille. La passerelle que vous voyez, un pont suspendu, date du dix-neuvième siècle.

Vous longez maintenant le quai Stéphane-Jay. Stéphane Jay est un industriel grenoblois, maire de la ville à la fin du dix-neuvième siècle et au tout début du vingtième. Plus loin sur ce quai part le téléphérique de la Bastille : nous le retrouverons au retour.

## Place de Bérulle

{@place-berulle}{arrêt} Sur votre gauche s’ouvre une petite place : la place de Bérulle. Arrêtez-vous un instant. Au Moyen Âge, il y avait ici un port, le port de la Madeleine. Les bateaux y accostaient pour décharger leurs marchandises. Le port a été comblé, mais il a laissé une trace. À l’angle de la place et de la rue Madeleine, regardez le coin de l’immeuble ancien, presque au ras du sol : de profonds sillons sont creusés dans la pierre. Ce sont les cordes et les chaînes des bateaux amarrés qui l’ont usée. ${PAUSE}

## Rue Cujas, rue du Palais

{@rue-cujas}{reprise} Repartez par la rue Cujas, droit devant vous. Et le nom de la place que vous quittez ? C’est celui d’Albert de Bérulle, premier président du Parlement du Dauphiné. Le matin du 7 juin 1788, c’est vers sa maison que se dirige une partie de la foule, pour empêcher les magistrats de partir. Quelques mois plus tard, à son retour d’exil, Grenoble le porte en triomphe. Six ans après la Journée des Tuiles, en pleine Révolution, il sera condamné à mort à Paris.

Jacques Cujas, lui, est un grand juriste du seizième siècle, spécialiste du droit romain. Il enseigne à Valence, dont la faculté est alors réunie à celle de Grenoble. Et il est conseiller honoraire au Parlement de Grenoble. Gardez ce mot en tête : Parlement. Au bout de la rue, tournez à droite : la rue du Palais vous mène là où siégeait ce Parlement.

{@place-saint-andre} Vous arrivez place Saint-André.`,
  tour: `## Place Saint-André

Vous êtes sur la place Saint-André. Prenez le temps de regarder autour de vous : c’est le cœur de notre histoire.

Le grand bâtiment, c’est le Palais du Parlement du Dauphiné. En 1453, le futur roi Louis XI transforme le conseil des dauphins en Parlement. C’est le troisième parlement créé en France. Attention au mot : à cette époque, un parlement n’est pas une assemblée d’élus, c’est une cour de justice souveraine.

Regardez la façade. Elle a deux couleurs. La partie la plus ancienne, d’un blanc crème, est commencée vers 1500. C’est du gothique flamboyant. La partie de droite, d’un gris bleuté, est ajoutée plus tard, au seizième siècle, sous François Ier puis sous Charles IX. Deux pierres, deux époques. Cherchez les blasons et les animaux sculptés. ${PAUSE}

Revenons maintenant au 7 juin 1788. Le roi impose une réforme de la justice. Le Parlement du Dauphiné résiste. Le roi décide alors d’exiler ses magistrats. Ce jour-là, c’est jour de marché. Les habitants tentent de fermer les portes de la ville pour empêcher les magistrats de partir. Les soldats interviennent. Depuis les toits, on leur lance des tuiles et des pierres. Les soldats tirent : trois morts, une vingtaine de blessés. Le gouverneur, le duc de Clermont-Tonnerre, s’enfuit, et son hôtel est en grande partie pillé. Devant la maison d’Albert de Bérulle, le premier président du Parlement, la foule détache les chevaux de la voiture : les magistrats ne partiront pas.

Et le soir, vers six heures, une foule d’environ dix mille personnes ramène les magistrats ici, dans ce palais. La ville a dit non.

Un détail étonnant : parmi les soldats blessés ce jour-là, il y a un jeune sergent, Jean-Baptiste Bernadotte. Un botaniste, Dominique Villars, lui sauve la vie. Le sergent fera une carrière inattendue : il deviendra roi de Suède.

Quelques semaines plus tard, le 21 juillet 1788, les représentants des trois ordres du Dauphiné se réunissent au château de Vizille. Ils sont environ cinq cent quarante. Ils demandent que l’on vote par tête, et non plus par ordre. Une idée qui annonce les États généraux de 1789, à Versailles.

Le Parlement, lui, disparaît avec la Révolution. Le palais devient un palais de justice. On y rendra la justice jusqu’en 2002. Aujourd’hui, il appartient au département de l’Isère, qui y organise des expositions. Une grande rénovation est prévue, avec l’arrivée du musée de la Résistance et de la Déportation de l’Isère.

Tournez-vous vers l’église : c’est la collégiale Saint-André, qui a donné son nom à la place. Elle est construite au treizième siècle, à la demande d’un dauphin, Guigues de Viennois.

Au centre de la place, une statue : celle du chevalier Bayard, Pierre Terrail de Bayard.

Enfin, regardez le café, sur la place : le café de la Table Ronde. On le dit le plus ancien café de Grenoble, et l’un des plus anciens de France. Pendant la Seconde Guerre mondiale, c’est un lieu de rendez-vous de la Résistance. Le 26 novembre 1943, le journaliste Jean Pain y est arrêté. Il est exécuté le lendemain. Une place où l’on a dit non, deux fois. ${PAUSE}`,
  anecdotes: `## Vers la place de Gordes

Pour le retour, on prend un autre chemin, plus court. Il passe par les lieux où vivait un petit garçon qui a vu la Journée des Tuiles de ses yeux. Quittez la place Saint-André par la petite rue d’Agier, jusqu’à la place de Gordes.

{@place-gordes} Vous voici place de Gordes. Les Grenoblois l’ont longtemps surnommée la « place aux œufs » : on y vendait les volailles et les œufs. Son nom, elle le doit à un homme du seizième siècle, le baron de Gordes, lieutenant général en Dauphiné. En 1572, après la Saint-Barthélemy à Paris, des massacres de protestants gagnent les villes de province. Le baron de Gordes, lui, essaie de les empêcher en Dauphiné. Encore quelqu’un qui a dit non.

{@fontaine-gordes} Sur le côté de la place qui borde le jardin, regardez la fontaine : un jeune berger de marbre pleure, une chevrette blessée dans les bras. C’est Cyparisse, l’ami du dieu Apollon, qui a tué son animal préféré par erreur.

## Jardin de Ville

{@jardin-de-ville} Entrez dans le Jardin de Ville. C’est le plus ancien jardin public de Grenoble. Au début, c’était un pré, où se tenaient les foires trop grandes pour la place Grenette. Puis il est devenu le jardin de l’hôtel de Lesdiguières, le grand bâtiment qui le borde. Une grande partie de son tracé remonte à cette époque.

En 1719, la ville achète les lieux. L’hôtel de Lesdiguières devient l’hôtel de ville de Grenoble, et le jardin, le jardin de la ville. La mairie y restera jusque dans les années soixante. Une semaine après la Journée des Tuiles, c’est dans cet hôtel de ville que se réunissent une centaine de représentants des trois ordres, malgré l’interdiction du gouverneur. Ils préparent Vizille. Et depuis 2024, une plaque sur son mur rappelle le rôle des femmes dans la Journée des Tuiles.

Sur votre droite, au bout du jardin, côté Isère, se trouve la gare du téléphérique de la Bastille. Il est inauguré en 1934, l’un des premiers construits dans une grande ville. Les fameuses cabines rondes, les « bulles », arrivent en 1976. Elles grimpent de plus de deux cent cinquante mètres jusqu’à la Bastille. Levez les yeux : vous les verrez peut-être passer.

{@hercule} Dans la partie boisée du jardin, cherchez un Hercule. La statue a été apportée du parc du château de Vizille, au dix-huitième siècle. Brisée en 1990, elle est aujourd’hui au musée de Grenoble : celle que vous voyez est une copie.

{@kiosque} Avancez jusqu’au kiosque à musique. Il est installé en 1870 ; à la fin du dix-neuvième siècle, les musiques militaires y jouent le jeudi et le dimanche. Au kiosque, tournez franchement à gauche, vers la place Grenette.

En 1809, un hôte inattendu loge dans l’hôtel : le pape Pie VII, enlevé de Rome après l’annexion des États du pape par Napoléon. Chaque soir, à six heures, il paraît sur les terrasses du jardin, et les Grenoblois viennent se faire bénir sous ses fenêtres. Un demi-siècle plus tard, le maire Frédéric Taulier, celui de la rue de l’aller, racontera cette visite dans son livre.

{@passage-jardin} Stendhal aussi a aimé ce jardin. Adolescent, il tombe amoureux d’une jeune comédienne, Virginie Cubly, et c’est ici qu’il l’aperçoit. Le jour où il aurait pu la rencontrer, il fit tout pour l’éviter. Le long de la terrasse, côté rue Montorge, un médaillon à son effigie marque l’endroit où il l’aperçut. Et en sortant vers la place Grenette, levez les yeux : la terrasse qui domine le jardin est celle de l’appartement de son grand-père.

## Place Grenette

{@place-grenette} Sortez du jardin par le passage : vous débouchez sur la place Grenette. Son nom raconte ce qu’on y faisait : au Moyen Âge, on y tenait le marché aux grains. On l’a appelée champ du Breuil, place du Breuil, place de la Granaterie, puis place Grenette. Sous la Révolution, on la rebaptise même place de la Liberté. Le nouveau nom ne tient pas : on revient vite à Grenette.

Cette place a une histoire agitée. On y a pendu un homme accusé de sorcellerie, au début du dix-septième siècle. En 1753, un certain Louis Mandrin, condamné avec un complice, réussit à s’enfuir : il deviendra le contrebandier le plus célèbre de France. Et pendant la Seconde Guerre mondiale, un résistant y fabrique un journal clandestin : Henri Grouès, le futur abbé Pierre.

{@chateau-eau-lavalette}{arrêt} Traversez la place jusqu’à la fontaine : quatre anges chevauchent des dauphins de bronze. C’est le château d’eau Lavalette, mis en service en 1827. Lavalette : le maire de la place que vous avez traversée à l’aller. Arrêtez-vous près de la fontaine. ${PAUSE}

C’est ici, le 7 juin 1788, que tout commence. Près du couvent des Dominicains, l’émeute éclate. Une patrouille de quatre soldats ouvre le feu. Un manifestant est tué. Un garçon de douze ans est blessé : il mourra le soir même.

{@maison-gagnon} Et quelqu’un regarde. Levez les yeux vers l’immeuble à l’angle de la Grande Rue. Sur un balcon donnant sur la place, un petit garçon de cinq ans et demi observe la scène, chez son grand-père. Il s’appelle Henri Beyle. Le monde le connaîtra sous un autre nom : Stendhal. Bien des années plus tard, il racontera ce souvenir dans un livre, « Vie de Henry Brulard ». Après cette journée, il se dira « républicain enragé ».

Son grand-père, le docteur Henri Gagnon, vit ici, avec cette terrasse ensoleillée que vous avez vue depuis le jardin. L’enfant aime s’y réfugier. Le grand-père est un homme des Lumières, qui l’initie à la littérature.

La place Grenette a aussi inspiré son roman le plus célèbre. En 1828, un jeune homme, Antoine Berthet, y est exécuté. Son histoire inspire à Stendhal « Le Rouge et le Noir », publié deux ans plus tard.

## Rue Jean-Jacques-Rousseau

{reprise} Prenez la Grande Rue sur quelques pas, puis tournez à droite dans la rue Jean-Jacques-Rousseau. C’est la dernière rue de la balade, et la plus chargée d’histoire.

{@rue-rousseau} Elle a changé plusieurs fois de nom. D’abord rue Bournolens, du nom d’une riche famille. Puis, au dix-septième siècle, des jésuites s’y installent : elle devient la rue des Vieux-Jésuites. Sous la Révolution, on lui donne quelques mois le nom de Jean-Jacques Rousseau, puis l’ancien nom revient. Il faut attendre 1881 pour que le nom de Rousseau s’installe pour de bon.

{@numero-20} Regardez les portes. Tout au début de la rue, l’une d’elles est ornée d’un carré magique en latin, le carré SATOR. En face, au numéro 17, la maison Rabot porte une tourelle en saillie de la Renaissance. Et au numéro 16, l’hôtel Coupier de Maille a une grande porte de bois sculptée : en haut, on y voit le visage de Louis XIV enfant.

{@maison-natale-stendhal}{arrêt} Arrêtez-vous au numéro 14. C’est la maison natale de Stendhal. Il y naît le 23 janvier 1783, quand la rue s’appelle encore rue des Vieux-Jésuites. Sa mère meurt alors qu’il a sept ans. La maison de son père, il la trouve étroite et sombre : il lui préfère la terrasse ensoleillée du grand-père, place Grenette. À seize ans, il quitte Grenoble pour Paris, où il veut passer le concours de l’École polytechnique. Il mourra à Paris, en 1842, frappé en pleine rue. Il repose au cimetière de Montmartre. ${PAUSE}

{@numeros-5-7}{reprise} Repartez. Au numéro 7, une plaque honore deux résistants, Marianne Cohn et Ernest Lambert, assassinés par les nazis en 1944 : la maison abritait l’Organisation juive de combat. Dans les cours des numéros 7 et 5, on a retrouvé des restes du rempart romain, le même que celui de la place Notre-Dame. Et c’est au numéro 5 que vivaient les Bournolens, la riche famille qui a donné à la rue son premier nom.

{@maison-barnave} Au numéro 4 se trouve la maison de la famille d’Antoine Barnave. La veille de la Journée des Tuiles, une brochure anonyme circule en ville contre les édits imposés par la force. Tout le monde pense qu’elle est de lui, un jeune avocat. Quelques semaines plus tard, c’est lui, avec Jean-Joseph Mounier, qui lance l’assemblée de Vizille. Il sera député aux États généraux de 1789 : la Révolution qui s’annonçait ici, il la vivra aux premières loges.

{@numero-2} Tout au bout, au numéro 2, une dernière histoire : celle qui a donné son nom à la rue. Le philosophe Jean-Jacques Rousseau a séjourné ici, à l’été 1768, sous un faux nom : Monsieur Renou. Le séjour tourne mal : un certain Thévenin tente de l’escroquer, et Rousseau quitte Grenoble au mois d’août. Il y reviendra brièvement en septembre.

{@arrivee} Vous retrouvez la place Sainte-Claire. En chemin, vous avez croisé des ébénistes, un président assassiné, un maire qui nourrissait les plus pauvres, un peintre, deux diplomates, un baron qui voulait empêcher un massacre, un juriste, un philosophe sous un faux nom, un révolutionnaire, et un petit garçon devenu Stendhal. Et une ville qui, un jour de juin 1788, a dit non.`,
};

// Repères de mise en espace : où se trouve ce dont parle un paragraphe marqué {@identifiant}.
// Rue : point du tracé où on la rencontre. Bâtiment : son centre. Sources : OpenStreetMap
// (scripts/walks/anchors-along-route.mjs), Wikipédia pour le château d'eau Lavalette.
// Contrôle : node scripts/walks/mise-en-espace.mjs grenoble-sainte-claire
export const anchors = {
  // Aller
  halle: { label: "Halle Sainte-Claire", lat: 45.190801, lng: 5.730841 },
  "rue-carnot": { label: "Rue du Président-Carnot", lat: 45.191643, lng: 5.730718 },
  "rue-hache": { label: "Rue Jean-François-Hache", lat: 45.19172, lng: 5.730837 },
  "place-notre-dame": { label: "Place Notre-Dame", lat: 45.192136, lng: 5.731079 },
  "fontaine-trois-ordres": { label: "Fontaine des Trois Ordres", lat: 45.192492, lng: 5.731197 },
  cathedrale: { label: "Cathédrale Notre-Dame", lat: 45.192583, lng: 5.732022 },
  "ancien-eveche": { label: "Musée de l’Ancien Évêché", lat: 45.192823, lng: 5.73217 },
  "rue-taulier": { label: "Rue Frédéric-Taulier", lat: 45.193239, lng: 5.731758 },
  "place-lavalette": { label: "Place de Lavalette", lat: 45.193654, lng: 5.732125 },
  "monsieur-loyal": { label: "« Monsieur Loyal » (Calder)", lat: 45.194219, lng: 5.732099 },
  "musee-grenoble": { label: "Musée de Grenoble", lat: 45.194975, lng: 5.732609 },
  "tour-isle": { label: "Tour de l’Isle", lat: 45.195115, lng: 5.731395 },
  "quai-jongkind": { label: "Quai Jongkind", lat: 45.195055, lng: 5.731355 },
  "jeune-fille-debout": { label: "« Jeune fille debout » (Gimond)", lat: 45.195052, lng: 5.731209 },
  "rue-abel-servien": { label: "Rue Abel-Servien", lat: 45.194718, lng: 5.730668 },
  "rue-de-lionne": { label: "Rue de Lionne", lat: 45.194086, lng: 5.729624 },
  "passerelle-saint-laurent": { label: "Passerelle Saint-Laurent", lat: 45.194086, lng: 5.729624 },
  "place-berulle": { label: "Place de Bérulle", lat: 45.193944, lng: 5.729377 },
  "rue-cujas": { label: "Rue Cujas", lat: 45.193668, lng: 5.729015 },
  "place-saint-andre": { label: "Place Saint-André", lat: 45.193121, lng: 5.728902 },
  // Retour
  "place-gordes": { label: "Place de Gordes", lat: 45.192437, lng: 5.727833 },
  "fontaine-gordes": { label: "Fontaine du berger, place de Gordes", lat: 45.192229, lng: 5.727518 },
  "jardin-de-ville": { label: "Entrée du Jardin de Ville", lat: 45.192286, lng: 5.727361 },
  hercule: { label: "Hercule", lat: 45.192614, lng: 5.726683 },
  kiosque: { label: "Kiosque à musique", lat: 45.192239, lng: 5.726417 },
  "passage-jardin": { label: "Passage du Jardin de Ville", lat: 45.191621, lng: 5.727332 },
  "place-grenette": { label: "Place Grenette", lat: 45.191486, lng: 5.727436 },
  "chateau-eau-lavalette": { label: "Château d’eau Lavalette", lat: 45.19135, lng: 5.72777 },
  "maison-gagnon": { label: "Maison du docteur Gagnon", lat: 45.19158, lng: 5.728147 },
  "grande-rue": { label: "Grande Rue", lat: 45.191314, lng: 5.728 },
  "rue-rousseau": { label: "Rue Jean-Jacques-Rousseau", lat: 45.191539, lng: 5.728211 },
  "numero-20": { label: "Carré SATOR (face au n° 17)", lat: 45.191592, lng: 5.728387 },
  "maison-natale-stendhal": { label: "N° 14, maison natale de Stendhal", lat: 45.191385, lng: 5.728886 },
  "numeros-5-7": { label: "N° 7 et 5", lat: 45.19117, lng: 5.729649 },
  "maison-barnave": { label: "N° 4, maison Barnave", lat: 45.191169, lng: 5.729985 },
  "numero-2": { label: "N° 2 (repère : n° 4, juste avant)", lat: 45.191211, lng: 5.729856 },
  arrivee: { label: "Arrivée", lat: 45.191112, lng: 5.730201 },
};

export const places = [
  { name: "Place Sainte-Claire, halle Sainte-Claire (départ et arrivée)", lat: 45.1911497, lng: 5.7303975, position: 1 },
  { name: "Place Notre-Dame, fontaine des Trois Ordres", lat: 45.1927785, lng: 5.7315079, position: 2 },
  { name: "Parvis du musée de Grenoble, sculptures et tour de l’Isle", lat: 45.1949735, lng: 5.732253, position: 3 },
  { name: "Place de Bérulle, traces de l’ancien port", lat: 45.193944, lng: 5.729377, position: 4 },
  { name: "Place Saint-André, Palais du Parlement du Dauphiné", lat: 45.1930122, lng: 5.7282681, position: 5 },
  { name: "Place de Gordes et Jardin de Ville", lat: 45.1922202, lng: 5.72664, position: 6 },
  { name: "Place Grenette, château d’eau Lavalette", lat: 45.1909962, lng: 5.727521, position: 7 },
  { name: "Maison natale de Stendhal, 14 rue Jean-Jacques-Rousseau", lat: 45.1913847, lng: 5.7288858, position: 8 },
];

const WP = (title, path) => ({
  reference: `Wikipédia, « ${title} »`,
  url: `https://fr.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});

export const accessedOn = "2026-10-26";

export const sources = [
  { claim: "Tracés aller et retour, longueurs, temps de marche, ordre des rues, virages.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "Journée des Tuiles (7 juin 1788) : exil du Parlement, jour de marché, portes fermées, tuiles lancées des toits, trois morts et une vingtaine de blessés, hôtel du gouverneur envahi, place Grenette, foule d’environ 10 000 personnes ramenant les magistrats au palais vers 18 h, assemblée de Vizille le 21 juillet 1788 et vote par tête, prélude à la Révolution ; Stendhal témoin depuis le balcon de son grand-père, récit dans « Vie de Henry Brulard ».", ...WP("Journée des Tuiles", "Journ%C3%A9e_des_Tuiles") },
  { claim: "Journée des Tuiles : samedi, jour de marché ; herbières (vendeuses de légumes) ; vers midi, des femmes sonnent le tocsin, notamment à la cathédrale ; habitants sur les toits lançant tuiles et pierres ; une partie de la foule se dirige vers l’hôtel du premier président Albert de Bérulle ; retour triomphal de Bérulle en octobre 1788 ; le sergent Bernadotte, futur roi de Suède, sauvé par le botaniste Dominique Villars ; assemblée des trois ordres le 14 juin malgré l’interdiction du gouverneur ; brochure anonyme du 6 juin attribuée à Antoine Barnave ; assemblée de Vizille à l’initiative de Barnave et Mounier ; plaque sur le rôle des femmes posée le 14 juin 2024 sur le mur de l’ancien hôtel de ville.", ...WP("Journée des Tuiles", "Journ%C3%A9e_des_Tuiles") },
  { claim: "Halle Sainte-Claire : trois roses représentant les pouvoirs médiévaux de la ville, fontaine en pierre de Villebois (1874), lanterne à volets de bois.", ...WP("Halle Sainte-Claire", "Halle_Sainte-Claire") },
  { claim: "Halle Sainte-Claire : fin du XIXe siècle, architecte Hector Riondel inspiré des halles Baltard, piliers de fonte, murs de brique non porteurs, ancien couvent Sainte-Claire acquis par la ville en 1820, façade (têtes de lion, mascarons), fontaine au poisson et aux trois roses du blason de Grenoble, monument historique (2007).", ...WP("Halle Sainte-Claire", "Halle_Sainte-Claire") },
  { claim: "Sadi Carnot : président de la République, poignardé à Lyon en juin 1894 par l’anarchiste italien Caserio, mort dans la nuit, inhumé au Panthéon, petit-fils de Lazare Carnot.", ...WP("Sadi Carnot (homme d’État)", "Sadi_Carnot_(homme_d%27%C3%89tat)") },
  { claim: "Famille Hache : dynastie d’ébénistes grenoblois (1699-1831), père en fils, marqueterie ; Jean-François Hache, le plus célèbre, parquets du salon de l’hôtel de Lesdiguières en 1787 ; son frère Pierre, curé, député du clergé à l’assemblée de Vizille (21 juillet 1788).", ...WP("Famille Hache", "Famille_Hache") },
  { claim: "Place Notre-Dame : tramway, porte du rempart romain (fin du IIIe siècle) démolie au début du XIXe siècle, musée de l’Ancien Évêché sous la place (baptistère, rempart), cathédrale succédant à une église contre le rempart, fontaine des Trois Ordres construite en 1888 et inaugurée par Félix Faure.", ...WP("Place Notre-Dame (Grenoble)", "Place_Notre-Dame_(Grenoble)") },
  { claim: "Assemblée des trois ordres au château de Vizille, été 1788.", ...WP("Journée des Tuiles", "Journ%C3%A9e_des_Tuiles") },
  { claim: "Frédéric Taulier : Grenoblois, avocat, professeur de droit, maire de Grenoble à deux reprises (1845-1848, 1849-1851), association alimentaire pour les ouvriers pauvres ouverte en 1851, « Le Vrai Livre du Peuple ».", ...WP("Frédéric Taulier", "Fr%C3%A9d%C3%A9ric_Taulier") },
  { claim: "Place de Lavalette : nom de Charles Planelli, marquis de Lavalette, ancien maire de Grenoble, également donné au château d’eau de la place Grenette ; anciennement place du Bœuf, menant à l’abattoir ; caserne Vinoy démolie dans les années 1960, musée bâti à son emplacement ; échauguette à l’angle du quai Jongkind, monument historique.", ...WP("Place de Lavalette", "Place_de_Lavalette") },
  { claim: "Jacques Randon : né à Grenoble en 1795, gouverneur général de l’Algérie, ministre de la Guerre sous Napoléon III, avenue principale du quartier de l’Île-Verte à son nom.", ...WP("Jacques Louis Randon", "Jacques_Louis_Randon") },
  { claim: "Parc de sculptures du musée (parc Albert-Michallon) : depuis 1988, une quinzaine de sculptures monumentales ; sur le parvis, « Monsieur Loyal » d’Alexander Calder (9 m) et « Étoile polaire » de Mark di Suvero (23 m de haut, 18 m d’envergure) ; « Jeune fille debout » de Marcel Gimond devant la muraille du XVIe siècle.", ...WP("Parc Albert-Michallon", "Parc_Albert-Michallon") },
  { claim: "Musée de Grenoble : créé en 1798 par Louis-Joseph Jay, bâtiment de 1994, premier tableau de Picasso entré dans les collections publiques françaises (1921, « Femme lisant »), « Intérieur aux aubergines » de Matisse, tour de l’Isle achevée en 1401 et reliée par une passerelle.", ...WP("Musée de Grenoble", "Mus%C3%A9e_de_Grenoble") },
  { claim: "Musée de Grenoble : Andry-Farcy conservateur de 1919 à 1949, œuvres de Matisse, Picasso, Monet obtenues contre la promesse de les exposer près des grandes œuvres, « honte nationale » selon Léon Bonnat (membre de l’Institut), « rigolarium », œuvres de personnalités juives cachées dans les réserves, arrêté par la Gestapo en décembre 1943 et interné jusqu’en septembre 1944 ; caserne Vinoy démolie en 1967, parking et chapiteau des vedettes de la chanson pendant les Jeux olympiques de 1968 ; tour de l’Isle, défense et première « maison de ville » des consuls ; enceinte de Lesdiguières (1591), après la prise de la ville.", ...WP("Musée de Grenoble", "Mus%C3%A9e_de_Grenoble") },
  { claim: "Jongkind : peintre néerlandais, précurseur de l’impressionnisme, influence sur Monet, installation à La Côte-Saint-André, « Bords de l’Isère », quai Jongkind nommé en son honneur.", ...WP("Johan Barthold Jongkind", "Johan_Barthold_Jongkind") },
  { claim: "Abel Servien : né en 1593, selon la tradition au château de Biviers près de Grenoble, fils d’Antoine Servien consul de Grenoble, plénipotentiaire à Münster, signataire des traités de Westphalie le 24 octobre 1648 (fin de la guerre de Trente Ans), oncle d’Hugues de Lionne.", ...WP("Abel Servien", "Abel_Servien") },
  { claim: "Rue Abel-Servien, anciennement rue du Bœuf, menant à l’abattoir.", ...WP("Place de Lavalette", "Place_de_Lavalette") },
  { claim: "Hugues de Lionne : né à Grenoble en 1611, secrétaire d’État aux Affaires étrangères de Louis XIV, rue de Lionne à son nom.", ...WP("Hugues de Lionne", "Hugues_de_Lionne") },
  { claim: "Quai Claude-Brosse : présence le long du trajet (origine du nom non trouvée).", reference: "OpenStreetMap", url: "https://www.openstreetmap.org", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "Passerelle Saint-Laurent : seul pont de Grenoble jusqu’au milieu du XVIIe siècle, rétrécissement de l’Isère et gué, pont de pierre de l’évêque saint Hugues emporté par la crue de 1219, effondrement de la tour en 1651 avec l’horloger et sa famille, pont suspendu de 1837.", ...WP("Passerelle Saint-Laurent", "Passerelle_Saint-Laurent") },
  { claim: "Stéphane Jay : industriel grenoblois, maire de Grenoble de 1896 à 1904.", reference: "Bibliothèque nationale de France, data.bnf.fr, « Stéphane Jay »", url: "https://data.bnf.fr/16557502/stephane_jay/fr.pdf", license: "Licence Ouverte Etalab 2.0" },
  { claim: "Place de Bérulle : ancien port de la Madeleine, sillons des amarres à l’angle de la place et de la rue Madeleine ; nom d’Albert de Bérulle, premier président du Parlement du Dauphiné (1779-1789), condamné à mort par le tribunal révolutionnaire de Paris en 1794.", ...WP("Place de Bérulle", "Place_de_B%C3%A9rulle") },
  { claim: "Téléphérique de la Bastille : inauguré en 1934, parmi les premiers construits dans une grande agglomération, bulles en service depuis 1976, gare basse quai Stéphane-Jay, dénivelé de 266 m.", ...WP("Téléphérique de Grenoble Bastille", "T%C3%A9l%C3%A9ph%C3%A9rique_de_Grenoble_Bastille") },
  { claim: "Jacques Cujas : juriste du XVIe siècle, droit romain, enseignement à Valence (faculté réunie à celle de Grenoble), conseiller honoraire au Parlement de Grenoble.", ...WP("Jacques Cujas", "Jacques_Cujas") },
  { claim: "Palais du Parlement du Dauphiné : Parlement créé en 1453 par Louis XI, troisième de France, partie la plus ancienne vers 1500 (gothique flamboyant), agrandissements au XVIe siècle, façade bicolore avec blasons et animaux sculptés, palais de justice jusqu’en 2002, propriété du département de l’Isère.", ...WP("Palais du Parlement du Dauphiné", "Palais_du_Parlement_du_Dauphin%C3%A9") },
  { claim: "Place Saint-André : collégiale du XIIIe siècle fondée par le dauphin Guigues, statue de Bayard, café de la Table Ronde (le plus ancien de Grenoble), lieu de la Résistance, arrestation de Jean Pain le 26 novembre 1943 et exécution le lendemain.", ...WP("Place Saint-André (Grenoble)", "Place_Saint-Andr%C3%A9_(Grenoble)") },
  { claim: "Place de Gordes : surnommée « place aux œufs » (marché aux volailles et aux œufs), nom de Bertrand-Rambaud de Simiane, baron de Gordes, lieutenant général en Dauphiné ; fontaine du berger Cyparisse, ami d’Apollon, par Jean Marcellin.", ...WP("Place de Gordes", "Place_de_Gordes") },
  { claim: "Massacre de la Saint-Barthélemy (24 août 1572) : massacres étendus à une vingtaine de villes de province ; Gordes tente de les empêcher en Dauphiné.", ...WP("Massacre de la Saint-Barthélemy", "Massacre_de_la_Saint-Barth%C3%A9lemy") },
  { claim: "Hôtel de Lesdiguières et Jardin de Ville : ancien pré accueillant les foires, jardin de l’hôtel (1620), achat par la ville en 1719, hôtel de ville jusqu’en 1967, assemblée des trois ordres le 14 juin 1788, statue d’Hercule venue du parc du château de Vizille, brisée en 1990, original au musée et copie dans le jardin, kiosque à musique de 1870 et musiques militaires, séjour du pape Pie VII en 1809 (apparitions sur les terrasses à 18 h) relaté par Frédéric Taulier, Stendhal et la comédienne Virginie Cubly, médaillon le long de la terrasse côté rue Montorge, terrasse de l’appartement du grand-père de Stendhal dominant le jardin, station du téléphérique accessible par le jardin.", ...WP("Hôtel de Lesdiguières", "H%C3%B4tel_de_Lesdigui%C3%A8res") },
  { claim: "Jardin de Ville : plus ancien jardin public de Grenoble, jardin de l’hôtel de Lesdiguières, acquisition par la ville en 1719, hôtel de ville jusqu’en 1967, Maison de l’International, inscription aux monuments historiques (2021).", reference: "Monumentum (base Mérimée), « Ancien hôtel de Lesdiguières et Jardin de Ville à Grenoble »", url: "https://monumentum.fr/monument-historique/pa38000042/grenoble-ancien-hotel-de-lesdiguieres-et-jardin-de-ville", license: null },
  { claim: "Jardin de Ville, plus ancien jardin public de Grenoble ; hôtel de Lesdiguières, actuelle Maison de l’International.", reference: "Grenoble Alpes Tourisme, « Jardin de Ville »", url: "https://www.grenoble-tourisme.com/en/catalog/detail/jardin-de-ville-567777", license: null },
  { claim: "Place Grenette : pendaison pour sorcellerie (1606), fuite de Louis Mandrin (1753), journal clandestin d’Henri Grouès, futur abbé Pierre (1943).", ...WP("Place Grenette", "Place_Grenette") },
  { claim: "Place Grenette : marché aux grains, anciens noms (champ du Breuil, place du Breuil, Granaterie), place de la Liberté en 1794, émeute du 7 juin 1788 près du couvent des Dominicains, exécution d’Antoine Berthet en 1828 (inspiration du « Rouge et le Noir »), château d’eau Lavalette (1827) aux anges et dauphins de bronze.", ...WP("Place Grenette", "Place_Grenette") },
  { claim: "Journée des Tuiles place Grenette : patrouille de quatre soldats, un manifestant tué, un garçon de douze ans blessé, mort le soir même.", ...WP("Journée des Tuiles", "Journ%C3%A9e_des_Tuiles") },
  { claim: "Stendhal (Henri Beyle) : né à Grenoble le 23 janvier 1783 rue des Vieux-Jésuites, mort de sa mère quand il a sept ans, grand-père Henri Gagnon (homme des Lumières, maison place Grenette avec terrasse ensoleillée), maison paternelle « étroite, sombre », républicain depuis la Journée des Tuiles, départ pour Paris à seize ans.", ...WP("Stendhal", "Stendhal") },
  { claim: "Rue Jean-Jacques-Rousseau : rue Bournolens, rue des Vieux-Jésuites (1632), nom de Rousseau en 1794 puis rétabli le 7 novembre 1881, séjour de Rousseau en 1768 sous le nom de Monsieur Renou au numéro 2 (escroquerie de Thévenin, départ en août, bref retour en septembre), maison de la famille Barnave au numéro 4, demeure des Bournolens au numéro 5, plaque des résistants Marianne Cohn et Ernest Lambert et Organisation juive de combat au numéro 7, vestiges du rempart gallo-romain dans les cours des numéros 5 et 7, maison natale de Stendhal au numéro 14, hôtel Coupier de Maille au numéro 16 (porte sculptée au visage de Louis XIV enfant), maison Rabot au numéro 17 (oriel Renaissance), carré SATOR sur la porte en face, juste avant la Grande Rue.", ...WP("Rue Jean-Jacques-Rousseau (Grenoble)", "Rue_Jean-Jacques-Rousseau_(Grenoble)") },
];
