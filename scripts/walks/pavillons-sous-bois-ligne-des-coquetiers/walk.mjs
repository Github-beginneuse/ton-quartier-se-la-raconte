// Balade : de l'église Notre-Dame-de-Lourdes à la station Les Pavillons-sous-Bois du tramway T4.
// Fil rouge : la ligne des Coquetiers (1875), bâtie pour le bois et le plâtre, a fait venir les
// habitants ; l'industriel qui l'a voulue, Louis-Xavier Gargan, s'y est ruiné mais a laissé son nom.
// Écrite selon docs/charte-ecriture.md (ton conteuse, écrit pour l'oreille, mise en espace).
// Départ choisi par l'autrice : devant l'église, à 140 m de l'adresse de la demande (jamais citée).
// Choix de l'autrice : s'arrêter à la station Les Pavillons-sous-Bois (30 min) plutôt qu'à Gargan
// (40 min) ; Gargan n'est qu'évoqué.
//
// Boucle, aller et retour différents (route-aller.json, route-retour.json ; route.json = les deux).
//   aller  ~1 020 m, 14 min : allée Émile-Zola, rond-point du 11-Novembre, place Roger-Salengro,
//          allée Henri-Barbusse, boulevard Louis-Pasteur
//   sur place ~4 min : la station Les Pavillons-sous-Bois
//   retour ~1 250 m, 17 min : boulevard Louis-Pasteur, allée du Trésor-Perdu, allée de Bouvines,
//          allée Robillard, allée des Arquebuses, allée du Chevalier-de-la-Barre, allée Émile-Zola
// Une ligne commençant par "## " devient un intertitre. Chaque fait est rattaché à une source.
// Repères de mise en espace ({@lieu}, {arrêt}, {reprise}, {attendre}, {vérifier}) : scripts/walks/anchors.mjs.

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";

export const walk = {
  slug: "pavillons-sous-bois-ligne-des-coquetiers",
  title: "De l’église Notre-Dame-de-Lourdes au tramway T4 : le train des Coquetiers et l’homme qui l’a voulu",
  neighborhood: "Les Pavillons-sous-Bois (93)",
  // Aller 14 min + sur place ~4 min + retour 17 min, plus les arrêts et les pauses.
  durationMinutes: 35,
  distanceMeters: 2270,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons, en particulier au rond-point de l’allée Émile-Zola et sur l’avenue du Président-Wilson. Le long du boulevard Louis-Pasteur passe le tramway : ne traversez les voies qu’aux passages prévus.",
  thingsToSpot: [
    "La station Les Pavillons-sous-Bois et le passage d’un tram-train, sur la voie posée en 1875",
    "Les plaques des allées : Zola, Salengro, Barbusse, Trésor-Perdu, Bouvines, Arquebuses",
    "L’église Notre-Dame-de-Lourdes, au départ et à l’arrivée",
  ],
  intro: `## Église Notre-Dame-de-Lourdes

{@eglise}{arrêt} Imaginez. Nous sommes en 1875. Autour de vous, des bois, de longues allées de forêt, quelques maisons neuves. Et soudain, au loin, un coup de sifflet. Sur une voie unique, un petit train s’avance. Une seule locomotive à vapeur le tire. Elle porte un nom : l’Erstein. Derrière elle, quelques voitures en bois, et des wagons chargés de troncs d’arbres.

Ce petit train, on l’appellera bientôt le train des Coquetiers. Il va transformer ce paysage. Des milliers de Parisiens vont le prendre pour venir habiter par ici. Et il va aider une ville à grandir : celle où vous êtes, Les Pavillons-sous-Bois.

Sa ligne existe toujours. Elle a seulement changé d’allure : c’est aujourd’hui la ligne 4 du tramway, le T4. Cette balade vous emmène jusqu’à l’une de ses stations, à un quart d’heure de marche d’ici. En chemin, elle vous raconte son histoire, et celle de l’homme qui l’a voulue.

## Allée Émile-Zola

{@allee-emile-zola}{reprise} Mettez-vous en route : prenez l’allée Émile-Zola, qui part à côté de l’église, et descendez-la tout droit. Vous allez la suivre pendant près de cinq cents mètres.

Émile Zola, lui aussi, a écrit sur les trains. Sa maison de Médan, près de Paris, donnait sur une voie de chemin de fer. En 1890, il publie un roman sur le monde du rail : « La Bête humaine ». On dit souvent que ce livre a deux héros : un mécanicien, Jacques Lantier, et sa locomotive, la Lison, qu’il aime plus qu’une femme. Il y a même, dans ce roman, la maison d’un garde-barrière, au bord d’un passage à niveau. Près de cinquante ans plus tard, Jean Renoir en fera un film, avec Jean Gabin.

Revenons à notre ligne. Quelques années avant son ouverture, des industriels et des propriétaires du coin veulent une ligne de chemin de fer. Parmi eux, un noble, le marquis de Gourgues, maire d’Aulnay. Et un ingénieur : Louis-Xavier Gargan. Retenez bien ce nom.

Un chemin de fer, ici, au milieu des bois ? Oui, mais pas pour les voyageurs. Pour les marchandises. Il y a le bois de la forêt de Bondy. Et il y a le gypse, la pierre dont on fait le plâtre. On l’extrait au pied des collines, dans les carrières de Vaujours, de Livry ou de Clichy-sous-Bois. Il faut pouvoir l’expédier. La nouvelle ligne reliera donc deux grandes lignes, en deux gares : Bondy, sur la ligne de l’Est, et Aulnay-sous-Bois, sur celle du Nord. Huit kilomètres en tout.

Les industriels voient même plus grand. Pour eux, ce n’est qu’un début : le premier morceau d’une grande ligne qui ferait le tour de Paris, à quinze kilomètres du centre, et relierait entre elles toutes les grandes lignes.

{@rond-point} Vous arrivez à un rond-point. Traversez-le prudemment, et continuez tout droit : l’allée Émile-Zola reprend en face.

Et la ligne est construite vite : trois ans à peine entre la décision et l’ouverture. Pourquoi si vite ? Parce qu’on évite les grands travaux. Les rails sont posés au milieu des anciennes allées de la forêt, des allées déjà toutes droites. Le sol, ici, est très humide : on le renforce avec des remblais venus des carrières, et on canalise un ruisseau, le ru du Moleret. Et quand une route croise la voie, pas de pont : un passage à niveau. Il y en a quinze ou seize. Des passages à niveau, comme dans le roman de Zola. Retenez-les : ils feront beaucoup parler d’eux.

Sur toute la ligne, il n’y a qu’un seul pont : le pont de Rougemont, sur le canal de l’Ourcq. Et ce pont a une drôle d’histoire. Après la défaite de 1870 contre la Prusse, l’armée exige qu’on puisse le détruire en cas d’invasion. On y aménage donc des fourneaux de mine : des cavités pour y loger des explosifs. Et en juin 1940, pendant la bataille de France, l’armée française le fait vraiment sauter.

Mais revenons à l’ouverture. Les habitants ne veulent pas seulement voir passer le bois et le plâtre. Ils veulent monter dans le train. Sous leur pression, la ligne accueille aussi des voyageurs, avec trois arrêts seulement entre Bondy et Aulnay : l’Abbaye, Gargan, encore lui, et une petite halte réclamée par la commune voisine du Raincy. Cette halte, c’est là que nous allons.

Qui est donc ce Gargan ? Un enfant de l’Aisne, né à Coucy-le-Château. À dix ans, il part à Paris, apprenti dans des ateliers de mécanique. Il suit des cours au Conservatoire des arts et métiers. Et il se passionne pour la grande affaire de son siècle : le chemin de fer. À trente-cinq ans, la Chambre de commerce de Paris l’envoie à Londres, à la toute première exposition universelle. Sa voie est tracée : ce sera le chemin de fer. Au cours de sa vie, il déposera treize brevets d’invention.

À trente-huit ans, il fonde ses propres ateliers, dans un champ de La Villette, aux portes de Paris. Il y construit des locomotives et des wagons. En 1859, il dessine un wagon d’un genre nouveau : le wagon-citerne. Il sert à apporter de l’eau potable sur le chantier du canal de Suez, en Égypte. L’invention lui vaut une médaille d’or.

Puis il achète des terrains, non loin d’ici, sur la route du Raincy à Livry. Il y bâtit une usine et une scierie. La scierie transforme les arbres de la forêt en toits de wagons. Plus tard, les troncs partiront vers son usine de La Villette par le train : par cette ligne-ci. Autour de son usine, un quartier pousse. Les habitants lui donnent un nom : Gargan.

Gargan rêve déjà d’une voie ferrée qui relierait ses ateliers de La Villette à ceux de Livry. Il obtient un premier accord. Mais l’année suivante, un incendie détruit une partie de ses ateliers. À peine sont-ils reconstruits que vient la guerre de 1870 contre la Prusse. Ses usines de Livry sont saccagées, ses machines détruites, ses stocks pillés. Lui s’est retranché à La Villette, où il organise la défense de son quartier. La paix revenue, il reconstruit son usine, et redonne du travail aux habitants de Livry. Il entre au conseil municipal, et installe une école près de son usine.

{@place-salengro} Vous arrivez sur une petite place, la place Roger-Salengro. Prenez légèrement à gauche l’allée Henri-Barbusse, et suivez-la jusqu’au bout : elle vous mène tout droit aux rails.

## Allée Henri-Barbusse

{@allee-barbusse} Deux noms liés à la guerre de 1914. Henri Barbusse est un écrivain qui l’a faite dans les tranchées. Il l’a racontée dans un roman, « Le Feu », prix Goncourt en 1916. Devenu pacifiste, il fonde une association d’anciens combattants. Plus tard, il dirigera les pages littéraires de L’Humanité, le journal fondé par Jean Jaurès. Roger Salengro, lui, est fait prisonnier pendant cette même guerre. Vingt ans plus tard, il devient ministre de l’Intérieur du Front populaire, le gouvernement de Léon Blum. Des journaux d’extrême droite l’accusent alors, à tort, d’avoir déserté. Il ne supporte pas la calomnie, et se donne la mort, en 1936. À Lille, ses obsèques rassemblent une foule immense, et Léon Blum accuse les journaux de l’avoir tué.

Revenons à notre petit train. À quoi ressemble-t-il, à ses débuts ? En semaine, huit trains par jour. Le dimanche, deux seulement. Et toujours la même locomotive, l’Erstein, qui fait la navette d’un bout à l’autre de la ligne. Derrière elle, des voitures en bois. Celles de première et de deuxième classe ont dix-sept places par classe. Celles de troisième classe en ont cinquante, dont dix dans un compartiment réservé aux dames. Et qui a fourni l’essentiel de ce matériel ? La société Gargan, bien sûr.

Mais l’affaire tourne mal. Dès la deuxième année, l’argent manque, et les comptes sont dans le rouge. La petite compagnie ne s’en relève pas : elle est dissoute. L’État rachète la ligne, en 1880, et la confie à une grande compagnie, la Compagnie des chemins de fer de l’Est.

Et Gargan, dans tout cela ? Pour lui, c’est la chute. Ses ateliers de Paris font faillite. Ses ateliers de Livry sont incendiés. Et la ligne, dont il était le principal actionnaire, le ruine. Ses biens sont vendus sur décision de justice. L’inventeur du wagon-citerne, médaille d’or, chevalier de la Légion d’honneur, se retire dans son village natal, dans la misère. Pour vivre, il doit accepter un poste d’administrateur dans un asile d’aliénés, comme on disait alors. Il meurt peu après, en 1886.

Son nom, pourtant, n’a pas disparu. Vous saurez comment au retour. Mais d’abord, allons voir ce que sa ligne est devenue.

Continuez dans l’allée Henri-Barbusse. Vous allez traverser l’avenue du Président-Wilson : faites-le prudemment. Puis mettez l’audio sur pause, et suivez l’allée Henri-Barbusse jusqu’au bout. Reprenez l’écoute devant les rails.

{@station-arrivee}{attendre} Vous voici au bout de l’allée Henri-Barbusse, devant les rails. C’est la station Les Pavillons-sous-Bois. Arrêtez-vous.`,
  tour: `## La station Les Pavillons-sous-Bois

{@station} Voici la station. Elle a porté plusieurs noms. À l’ouverture, en 1875, ce n’est qu’une halte, un simple arrêt, réclamé par la commune voisine du Raincy. On l’appelle d’abord, brièvement, la « station des Maisons Russes ». Un drôle de nom, qui rappelle sans doute le parc du château du Raincy, tout proche. Il y avait là des maisons russes : des pavillons à la manière des isbas, où logeaient les invités des parties de chasse. Puis la halte prend le nom de « Raincy-Pavillons ».

Elle se trouve alors sur un chemin de terre qui va de Bondy au Raincy, au lieu-dit « le Village ». Ce nom vient peut-être, lui aussi, du parc du château : vers 1787, on y avait logé les ouvriers anglais venus le transformer, et ce coin du parc avait pris l’air d’un village anglais. Autour de la halte, des villas et des pavillons : le nouveau quartier ouest du Raincy. Bientôt, on construit à la halte un petit bâtiment pour les voyageurs. Puis, en 1914, quand la ligne passe à deux voies, la halte est entièrement détruite, et une gare plus grande la remplace.

{vérifier} Ce bâtiment de 1914 a servi aux voyageurs pendant près de quatre-vingt-dix ans. Promis à la démolition, il a finalement été conservé, et l’association des Restos du cœur s’y est installée.

Fin 2003, la ligne ferme. Pendant près de trois ans, des bus la remplacent, et les trajets s’allongent. Puis, en novembre 2006, elle rouvre, transformée. C’est la première ligne de France parcourue par des tram-trains. Un tram-train, c’est un véhicule dérivé du tramway, capable de rouler à la fois dans les rues d’une ville, comme un tramway, et sur une voie de chemin de fer, comme un train. Ici, il roule sur la voie de 1875, entièrement refaite. Mais à Gargan, la station suivante, une branche quitte la vieille ligne et part dans les rues, vers Clichy-sous-Bois et Montfermeil.

Aux heures de pointe, un tram-train passe ici toutes les trois minutes. À l’ouverture de la ligne, il passait huit trains par jour. Si un tram arrive, regardez-le passer : il roule sur les traces de l’Erstein. ${PAUSE}`,
  anecdotes: `## Le long des rails

{@depart-retour} Pour le retour, mettez-vous face aux rails, et partez sur votre gauche : remontez le boulevard Louis-Pasteur, le long de la voie.

Après le rachat par la Compagnie de l’Est, la ligne change de vie. Les vieilles voitures en bois, inconfortables et trop petites, sont remplacées. Les nouvelles ont un étage : ce sont des voitures « à impériale ». En bas, une quarantaine de places assises. En haut, une longue banquette double, où trente voyageurs s’assoient dos à dos.

Puis, à partir de 1897, des trains vont directement jusqu’à la gare de l’Est, à Paris. Alors, des dizaines de milliers d’ouvriers et d’employés viennent habiter dans les lotissements qui poussent autour des gares. Des Parisiens peu fortunés, attirés par les terrains bon marché, et par le train. Chaque jour, des trains « ouvriers » les emmènent au travail.

Les voyageurs affluent. En vingt ans, ceux de cette halte deviennent quatorze fois plus nombreux : plus de quatre cent cinquante mille par an, au début du vingtième siècle. Sur toute la ligne, le nombre de trains double en six ans. La voie unique est saturée. Les voyageurs se plaignent, et réclament au moins des abris sur les quais, pour attendre les trains dans de meilleures conditions.

D’ailleurs, d’où vient ce surnom de ligne des Coquetiers ? D’une de ses stations, un peu plus au sud, à Villemomble : la station des Coquetiers. Elle se trouve près d’un très vieux chemin, le chemin des Coquetiers. Au Moyen Âge, les marchands d’œufs, les coquetiers, l’empruntaient avec les crémiers et les fromagers, pour aller vendre leurs produits au faubourg Saint-Antoine, à Paris.

C’est aussi là, aux Coquetiers, qu’a lieu le seul accident grave de l’histoire de la ligne. Un soir de janvier 1912, un train attend que la voie unique se libère. Un autre train, parti dix minutes après lui, arrive trop vite, et le percute par l’arrière. Neuf voyageurs sont tués.

## Allée du Trésor-Perdu

{@allee-tresor-perdu} Tournez à gauche dans l’allée du Trésor-Perdu. Un trésor perdu ? D’où vient ce nom, nous ne l’avons pas trouvé. Mais la ligne, elle, a bien failli se perdre.

Car la ville pousse tout autour de la voie. Et les passages à niveau deviennent un cauchemar. À chaque train, les barrières se ferment. Les rues qui longent la ligne, et celles qui la croisent, restent bloquées plusieurs minutes. Les embouteillages paralysent parfois tout le quartier. On étudie l’idée de faire passer la ligne dans une tranchée, sous le niveau des rues. Mais c’est beaucoup trop cher. La grande route de Paris à Meaux, celle qui passe devant l’église, l’avenue Aristide-Briand, obtient tout de même un pont : en 1932, à Gargan, un viaduc remplace le passage à niveau.

{@allee-rousseau} Vous croisez l’allée Jean-Jacques-Rousseau, puis l’allée Voltaire : deux grands écrivains du dix-huitième siècle, le siècle des Lumières. Voltaire, vous le retrouverez tout à l’heure.

La ligne traverse aussi la guerre : en avril 1944, des bombardements sur Noisy-le-Sec, tout près, détruisent le dépôt où l’on entretient ses locomotives, et le service s’arrête jusqu’en septembre. Après la guerre, elle passe à l’électricité. Mais elle vieillit mal : trop peu de trains, des trajets trop longs. Puis ses trains ne vont même plus jusqu’à Paris : il faut changer à Bondy. À la fin des années 1990, elle ne transporte plus qu’un peu moins de dix mille voyageurs par jour. On imagine même un moment de faire passer ici une grande liaison entre les aéroports de Roissy et d’Orly. L’idée est abandonnée.

Avant de fermer, la vieille ligne sert encore de laboratoire. Au début des années 1990, à la gare de Gargan, plus de quatre-vingt-dix ingénieurs et techniciens testent un système pour suivre les trains en temps réel, par radio et par ordinateur. La nuit, on éteint les vieux signaux pour l’essayer en grandeur réelle. Le système n’a pas été généralisé, mais ces essais ont servi au système européen de contrôle des trains.

## Allée de Bouvines

{@allee-bouvines} Traversez l’avenue du Président-Wilson. En face, l’allée continue sous un autre nom : l’allée de Bouvines. Bouvines, c’est une bataille, gagnée en 1214 par le roi de France Philippe Auguste contre une coalition menée par l’empereur germanique. Sur votre droite, l’avenue du Président-Wilson file en direction de Gargan, la station suivante.

À Gargan, la gare a longtemps eu une voisine. En 1890, un autre petit train y installe son terminus : un tramway à vapeur, qui roule sur la grande route jusqu’au centre de Livry. Ses quatre locomotives portent des noms de rivières d’Alsace : la Thur, l’Ill, la Zorn, la Lièpvrette. Ce n’est pas un hasard. Après la guerre de 1870, l’Alsace et une partie de la Lorraine ont été annexées par l’Allemagne. Ces noms sont là pour s’en souvenir.

Pour faire ses trois kilomètres, il lui faut dix-huit ou dix-neuf minutes. Et le prix dépend de la classe : soixante-cinq centimes en première, trente en troisième. Ce tramway, les habitants lui donnent un surnom peu flatteur : « l’écraseur ». Il encombre la route, et les accidents sont trop fréquents. En 1930, des autobus le remplacent.

Autour de la gare de Gargan, comme ici, des lotissements gagnent sur l’ancienne forêt de Bondy. Et le dimanche, la gare voit arriver des Parisiens, venus chercher la fraîcheur et le dépaysement de la campagne. Plus au sud, près de la station des Coquetiers, il y a même des guinguettes, comme celle qui s’appelle « Au souvenir de la forêt ».

Le long de la ligne, des usines s’installent aussi. Une entreprise qui fabrique des freins pour les trains, la société Westinghouse, achète des terrains près de la voie, à Sevran. Elle obtient l’ouverture d’un arrêt pour ses trois cents ouvriers. Son nom ? Freinville. La ville des freins.

La gare de Gargan, elle, a été reconstruite deux fois. On y a même baptisé une locomotive, qui a reçu le blason de Livry-Gargan. À partir des années 1950, un marché s’installe sur la place de la gare. Et en 2019, Gargan devient un carrefour du tramway : c’est de là que part la nouvelle branche du T4, qui quitte la vieille voie et roule dans les rues du quartier de Gargan, vers Clichy-sous-Bois et Montfermeil. La mairie de Livry-Gargan s’y était d’ailleurs opposée.

Mettez l’audio sur pause, et suivez l’allée de Bouvines jusqu’au bout. Reprenez l’écoute en tournant à droite dans l’allée Robillard.

{@allee-robillard}{attendre} Vous voici dans l’allée Robillard.

Et Gargan, l’homme ? Souvenez-vous : son nom n’a pas disparu. En 1912, vingt-six ans après sa mort, la commune de Livry change de nom. Elle devient Livry-Gargan, du nom du quartier né autour de ses usines. Tout le monde n’est pas d’accord : beaucoup d’habitants auraient préféré « Livry-Sévigné », en l’honneur de la marquise de Sévigné, l’autre grande figure de la ville. Mais c’est le nom de l’industriel qui l’emporte. Ruiné par sa ligne, Louis-Xavier Gargan a laissé son nom à une ville, à un quartier et à une gare.

Cette année 1912 est décidément agitée, à Livry. On y a découvert, près du lac de Sévigné, des sources aux vertus thérapeutiques. La ville demande donc à devenir une station thermale, une ville d’eaux. Refusé. Selon la rumeur, la décision aurait été influencée par les dirigeants d’Enghien-les-Bains, une ville d’eaux au nord de Paris.

{@allee-arquebuses} Au bout de l’allée Robillard, tournez à gauche dans l’allée Jean-Baptiste-Clément, puis tout de suite à droite, dans l’allée des Arquebuses.

La transformation de la ligne en tramway a été spectaculaire. La voie est entièrement déposée, puis refaite. Les quais sont démolis et reconstruits. Les passages à niveau deviennent de simples carrefours, avec des feux, comme pour un tramway. Et une nuit de janvier 2006, à Gargan, la grande route est coupée : devant de nombreux curieux, on pose le tablier d’un nouveau viaduc, à deux voies.

Bientôt, vous prendrez l’allée du Chevalier-de-la-Barre. Le chevalier de La Barre, c’est ce jeune homme exécuté pour blasphème, à Abbeville, au dix-huitième siècle. Et Voltaire, dont vous avez croisé l’allée, a pris sa défense. Trop tard pour lui sauver la vie. Mais sa protestation a suffi pour que le tribunal arrête les poursuites contre ses camarades.

Et la ville où vous êtes ? Quand la ligne ouvre, ce quartier n’est qu’un faubourg de Bondy, qu’on appelle Bondy-Forêt. Le train y amène toujours plus de Parisiens, et le petit faubourg prend de l’importance. Si bien que ses habitants finissent par réclamer leur propre commune. Ils l’obtiennent en 1905 : c’est la naissance des Pavillons-sous-Bois. Aux premières élections, la nouvelle ville compte un peu plus de deux mille habitants.

Faisons le compte. Une ligne née pour transporter du bois et du plâtre. Un inventeur ruiné. Une halte réclamée par des voisins, au milieu des bois. Et en 2014, plus d’un million de voyageurs dans l’année, rien qu’à la station Les Pavillons-sous-Bois.

Mettez l’audio sur pause. Au bout de l’allée des Arquebuses, tournez à gauche dans l’allée du Chevalier-de-la-Barre, et suivez-la jusqu’au bout. Tournez alors à droite dans l’allée Émile-Zola, et reprenez l’écoute devant l’église.

{@arrivee}{attendre} Vous voici revenus à l’église. En 1875, un petit train à vapeur traversait la forêt, chargé de troncs d’arbres. Aujourd’hui, à un quart d’heure d’ici, un tram-train passe toutes les trois minutes aux heures de pointe. Entre les deux, une ville a grandi, le long des allées de l’ancienne forêt. Et la prochaine fois que vous prendrez le T4, pensez à l’Erstein, et à Monsieur Gargan.`,
};

// Repères de mise en espace : où se trouve ce dont parle un paragraphe marqué {@identifiant}.
// Rue : point du tracé où on la rencontre. Bâtiment : son centre. Sources : OpenStreetMap
// (scripts/walks/anchors-along-route.mjs).
// Contrôle : node scripts/walks/mise-en-espace.mjs pavillons-sous-bois-ligne-des-coquetiers
export const anchors = {
  // Aller
  eglise: { label: "Église Notre-Dame-de-Lourdes", lat: 48.90888, lng: 2.50399 },
  "allee-emile-zola": { label: "Allée Émile-Zola", lat: 48.908794, lng: 2.503474 },
  "rond-point": { label: "Rond-point du 11-Novembre-1918-et-du-8-Mai-1945", lat: 48.906923, lng: 2.504216 },
  "place-salengro": { label: "Place Roger-Salengro", lat: 48.904824, lng: 2.505063 },
  "allee-barbusse": { label: "Allée Henri-Barbusse", lat: 48.904647, lng: 2.505456 },
  "station-arrivee": { label: "Boulevard Louis-Pasteur, station Les Pavillons-sous-Bois", lat: 48.902598, lng: 2.511492 },
  // Sur place
  station: { label: "Station Les Pavillons-sous-Bois", lat: 48.902464, lng: 2.511718 },
  // Retour
  "depart-retour": { label: "Boulevard Louis-Pasteur", lat: 48.902551, lng: 2.511611 },
  "allee-tresor-perdu": { label: "Allée du Trésor-Perdu", lat: 48.903787, lng: 2.512859 },
  "allee-rousseau": { label: "Allée Jean-Jacques-Rousseau", lat: 48.90431, lng: 2.511908 },
  "allee-bouvines": { label: "Allée de Bouvines, avenue du Président-Wilson", lat: 48.904907, lng: 2.51054 },
  "allee-robillard": { label: "Allée Robillard", lat: 48.906474, lng: 2.50695 },
  "allee-arquebuses": { label: "Allée des Arquebuses", lat: 48.90736, lng: 2.50735 },
  arrivee: { label: "Église Notre-Dame-de-Lourdes", lat: 48.90888, lng: 2.50399 },
};

// Lieux numérotés sur la carte, dans l'ordre de passage.
export const places = [
  { name: "Église Notre-Dame-de-Lourdes, avenue Aristide-Briand (départ et arrivée)", lat: 48.908881, lng: 2.503989, position: 1 },
  { name: "Station Les Pavillons-sous-Bois du tramway T4, ancienne halte de la ligne des Coquetiers", lat: 48.902464, lng: 2.511718, position: 2 },
];

const WP = (title, path) => ({
  reference: `Wikipédia, « ${title} »`,
  url: `https://fr.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});

export const accessedOn = "2026-10-28";

export const sources = [
  { claim: "Tracés aller et retour, longueurs, temps de marche, ordre des rues, virages et noms des voies.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org/#map=16/48.9056/2.5075", license: "ODbL" },
  { claim: "Ligne de Bondy à Aulnay-sous-Bois, dite ligne des Coquetiers : huit kilomètres, initiative d’industriels et de propriétaires dont le marquis Dominique de Gourgues, maire d’Aulnay, et l’ingénieur Louis-Xavier Gargan ; desserte du bois de la forêt de Bondy et du gypse des carrières de Vaujours, Livry et Clichy-sous-Bois ; liaison des réseaux Est (Bondy) et Nord (Aulnay) ; projet d’une rocade reliant les grandes lignes à quinze ou seize kilomètres de Paris ; trois ans entre l’utilité publique et la mise en service (1875) ; rails posés au centre d’anciennes allées forestières, sol humide assaini par des remblais des carrières, ru du Moleret canalisé, quinze ou seize passages à niveau ; seul pont, celui de Rougemont sur le canal de l’Ourcq, équipé de fourneaux de mine à la demande de l’armée après 1870, dynamité par l’armée française le 13 juin 1940 ; ouverture aux voyageurs sous la pression des habitants avec trois arrêts (Gargan, l’Abbaye, halte du Raincy réclamée par cette commune) ; huit trains mixtes en semaine et deux le dimanche, une seule locomotive, l’Erstein ; voitures de 1re et 2e classe à dix-sept places par classe, de 3e classe à cinquante places dont dix dans un compartiment pour dames, matériel fourni surtout par la société Gargan ; difficultés dès 1876, compagnie dissoute, ligne rachetée par l’État en 1880 et confiée à la Compagnie de l’Est ; voitures à impériale (quarante places en bas, banquette double de trente voyageurs dos à dos en haut) ; trains directs vers la gare de l’Est à partir de 1897, dizaines de milliers d’ouvriers et d’employés dans les lotissements, trains « ouvriers », nombre de trains doublé de 1900 à 1906, saturation et réclamations pour des abris de quai ; passages à niveau et paralysie du trafic, mise en tranchée étudiée puis abandonnée pour son coût, viaduc sur la route nationale 3 (avenue Aristide-Briand) en 1932 ; électrification (1962) ; fréquences insuffisantes, un peu moins de 10 000 voyageurs par jour après 1999 ; projet de liaison Roissy-Orly sous l’emprise de la ligne, abandonné ; expérimentation Astrée (1991-1995), laboratoire à la gare de Gargan, plus de quatre-vingt-dix ingénieurs et techniciens, signalisation coupée la nuit, essais utilisés pour le système européen de contrôle des trains ; travaux du tram-train (voie déposée et renouvelée, quais reconstruits, passages à niveau transformés en carrefours, tablier du nouveau viaduc posé de nuit en janvier 2006 devant de nombreux curieux) ; inauguration le 18 novembre 2006, première ligne équipée de tram-trains en France ; surnom dû à la station des Coquetiers, près de l’ancien chemin des marchands d’œufs, crémiers et fromagers allant au faubourg Saint-Antoine ; guinguettes près de la station des Coquetiers, dont « Au souvenir de la forêt » ; seul accident notable, le 6 janvier 1912 en gare des Coquetiers, train à l’arrêt avant la voie unique heurté par l’arrière par un train parti dix minutes plus tard, neuf voyageurs tués ; usine des freins Westinghouse achetant des terrains en 1892 au Bois du Roy, à Sevran et Livry, halte « Freinville » ouverte en 1899 pour ses trois cents ouvriers ; dépôt de Noisy-le-Sec détruit par les bombardements d’avril 1944, service interrompu jusqu’en septembre ; trains limités à Bondy à partir de 1993.", ...WP("Ligne de Bondy à Aulnay-sous-Bois", "Ligne_de_Bondy_%C3%A0_Aulnay-sous-Bois") },
  { claim: "Station Les Pavillons-sous-Bois : halte ouverte en 1875 à la demande de la commune du Raincy, brièvement appelée « station des Maisons Russes » puis « halte de Raincy-Pavillons » ; sur la route de terre de Bondy au Raincy, desservant les villas du quartier ouest du Raincy ; 32 311 voyageurs en 1884, 455 649 en 1904 ; bâtiment voyageurs en 1889 ; détruite en 1914 lors de la mise à double voie et remplacée par une gare plus grande, utilisée jusqu’en 2003, conservée puis réutilisée par les Restos du cœur ; fermée en décembre 2003, rouverte le 18 novembre 2006 pour le tram-train ; 1 285 200 voyageurs en 2014 ; un tram-train toutes les trois minutes aux heures de pointe.", ...WP("Les Pavillons-sous-Bois (tramway d’Île-de-France)", "Les_Pavillons-sous-Bois_(tramway_d'%C3%8Ele-de-France)") },
  { claim: "Gare de Gargan : station suivante sur la ligne ; terminus du tramway Gargan-Livry (1890-1930) ; rôle majeur dans les lotissements gagnés sur l’ancienne forêt de Bondy ; Parisiens venus le dimanche chercher la fraîcheur et le dépaysement de la campagne ; débranchement du T4 vers Montfermeil depuis Gargan (2019-2020) ; gare démolie et rebâtie en 1915, troisième gare en 1980 ; locomotive BB 15040 baptisée en 1987 avec le blason de Livry-Gargan ; marché sur la place de la Gare depuis les années 1950.", ...WP("Gargan (tramway d’Île-de-France)", "Gargan_(tramway_d'%C3%8Ele-de-France)") },
  { claim: "Louis-Xavier Gargan : né à Coucy-le-Château, apprenti à Paris dans des ateliers de mécanique en 1826, cours au Conservatoire des arts et métiers ; délégué de la Chambre de commerce de Paris à la première exposition universelle de Londres en 1851 ; treize brevets d’invention de 1847 à 1873 ; accord de principe en 1868 pour une voie ferrée entre ses ateliers de La Villette et de Livry, incendie d’une partie des ateliers l’année suivante ; guerre de 1870 : machines détruites, stocks pillés, retranché à La Villette où il organise la défense de son quartier, puis usine reconstruite et travail rendu aux Livryens ; conseiller municipal à partir de 1871 ; ateliers fondés en 1854 dans un champ de La Villette (locomotives et voitures) ; wagon-citerne conçu en 1859 pour l’eau potable du chantier du canal de Suez, médaille d’or en 1860 ; terrains sur la route du Raincy à Livry vers 1860, usine et scierie, forêts transformées en couvertures de wagons, grumes acheminées par la ligne vers La Villette ; quartier nommé Gargan par les habitants ; faillite des ateliers de Paris, incendie des ateliers de Livry, biens adjugés en 1884, ruiné par la faillite de la ligne dont il était le principal actionnaire, administrateur de l’asile d’aliénés de Prémontré, mort en 1886 ; chevalier de la Légion d’honneur ; Livry devient Livry-Gargan le 13 juillet 1912, la majorité des habitants préférant « Livry-Sévigné ».", ...WP("Louis-Xavier Gargan", "Louis-Xavier_Gargan") },
  { claim: "Tramway à vapeur de Livry à Gargan (1890-1930), sur la route nationale 3, depuis la gare de Gargan ; quatre locomotives nommées d’après des affluents ou sous-affluents du Rhin (Lièpvrette, Thur, Ill, Zorn) pour évoquer la perte de l’Alsace-Lorraine ; trajet de 3,3 km en 18 ou 19 minutes en 1914 ; tarifs de 0,65 franc en première classe à 0,30 franc en troisième.", ...WP("Tramway de Livry à Gargan", "Tramway_de_Livry_%C3%A0_Gargan") },
  { claim: "Tramway de Livry à Gargan surnommé « l’écraseur » par les usagers et les riverains, car il encombrait la route et occasionnait trop fréquemment des accidents ; remplacé par des autobus en 1930. Débranchement du T4 par les voies du quartier de Gargan vers Clichy-Montfermeil, malgré l’opposition de la municipalité à l’époque. Usines Gargan saccagées en 1870 ; école installée par Louis-Xavier Gargan près de son usine. Sources thérapeutiques découvertes en 1864 au lac de Sévigné ; demande de classement en station hydrominérale rejetée en 1912, décision influencée selon la rumeur par les dirigeants d’Enghien-les-Bains.", ...WP("Livry-Gargan", "Livry-Gargan") },
  { claim: "Parc du château du Raincy : « maisons russes », pavillons à la manière des isbas où logeaient les invités des parties de chasse, construits vers 1775-1780 ; allée du Village, où fut logée vers 1787 la main-d’œuvre anglaise de Thomas Blaikie, ce qui donnait à l’endroit l’air d’un village anglais.", ...WP("Le Raincy", "Le_Raincy") },
  { claim: "Les Pavillons-sous-Bois : faubourg de « Bondy-Forêt » né des lotissements, qui prend de l’importance avec la ligne des Coquetiers de Louis-Xavier Gargan, ses habitants réclamant l’autonomie ; commune créée le 3 janvier 1905, 2 101 habitants aux premières élections ; Parisiens peu fortunés attirés par les terrains bon marché et la desserte par la ligne des Coquetiers.", ...WP("Les Pavillons-sous-Bois", "Les_Pavillons-sous-Bois") },
  { claim: "Tram-train : véhicule dérivé du tramway, apte à circuler à la fois sur des voies de tramway en milieu urbain et sur le réseau ferroviaire.", ...WP("Tram-train", "Tram-train") },
  { claim: "Ligne 4 du tramway d’Île-de-France (T4), qui parcourt la ligne des Coquetiers depuis 2006.", ...WP("Ligne 4 du tramway d’Île-de-France", "Ligne_4_du_tramway_d'%C3%8Ele-de-France") },
  { claim: "Émile Zola, « La Bête humaine » (1890) : roman du monde ferroviaire, sur la ligne Paris-Le Havre ; maison de Zola à Médan donnant sur la voie ; deux héros, le mécanicien Jacques Lantier et sa locomotive, la Lison, qu’il aime plus qu’une femme ; logement du garde-barrière de La Croix-de-Maufras ; film de Jean Renoir avec Jean Gabin (1938).", ...WP("La Bête humaine", "La_B%C3%AAte_humaine") },
  { claim: "Jean Jaurès, fondateur de L’Humanité (1904).", ...WP("Jean Jaurès", "Jean_Jaur%C3%A8s") },
  { claim: "Henri Barbusse : écrivain, sa vie au front pendant la Première Guerre mondiale racontée dans « Le Feu », prix Goncourt 1916 ; pacifiste, fondateur de l’Association républicaine des anciens combattants en 1917 ; directeur littéraire de L’Humanité en 1926.", ...WP("Henri Barbusse", "Henri_Barbusse") },
  { claim: "Roger Salengro : capturé par l’ennemi en 1915, ministre de l’Intérieur du gouvernement Blum (Front populaire) en 1936, accusé à tort de désertion par une campagne de presse d’extrême droite, suicide le 17 novembre 1936 ; obsèques à Lille devant une foule immense, Léon Blum accusant les journaux d’opposition de sa mort.", ...WP("Roger Salengro", "Roger_Salengro") },
  { claim: "Bataille de Bouvines (27 juillet 1214) : victoire de Philippe Auguste sur la coalition menée par l’empereur Otton IV.", ...WP("Bataille de Bouvines", "Bataille_de_Bouvines") },
  { claim: "Chevalier de La Barre : condamné pour blasphème et sacrilège, exécuté à Abbeville en 1766 ; Voltaire prend sa défense après coup, et sa protestation suffit pour que le tribunal d’Abbeville arrête les poursuites contre les autres prévenus.", ...WP("François-Jean Lefebvre de La Barre", "Fran%C3%A7ois-Jean_Lefebvre_de_La_Barre") },
];
