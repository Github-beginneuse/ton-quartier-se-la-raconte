// Balade : de l'église Notre-Dame-de-Lourdes au canal de l'Ourcq (Les Pavillons-sous-Bois).
// Fil rouge : un canal creusé pour donner de l'eau à Paris passe aux Pavillons ; il appartient
// toujours à la Ville de Paris, et sur l'autre rive on traitait autrefois les vidanges de Paris.
// Écrite selon docs/charte-ecriture.md (ton conteuse, écrit pour l'oreille, mise en espace).
// Départ choisi par l'autrice : devant l'église, à 140 m de l'adresse de la demande (jamais citée).
//
// Boucle, aller et retour différents (route-aller.json, route-retour.json ; route.json = les deux).
//   aller  ~650 m, 9 min : allée Émile-Zola, avenue Aristide-Briand (traversée), allée
//          Louis-Calmanovic, allée du Colonel-Fabien, allée des Mésanges
//   sur place ~4 min : au bord du canal, au bout de l'allée des Mésanges
//   retour ~1 450 m, 19 min : chemin de halage, avenue du Général-Leclerc, allée du
//          Colonel-Fabien, allée Robert-Schmitt, avenue Aristide-Briand, allée Émile-Zola
// Une ligne commençant par "## " devient un intertitre. Chaque fait est rattaché à une source.
// Repères de mise en espace ({@lieu}, {arrêt}, {reprise}, {attendre}, {vérifier}) : scripts/walks/anchors.mjs.

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";

export const walk = {
  slug: "pavillons-sous-bois-canal-de-l-ourcq",
  title: "De l’église Notre-Dame-de-Lourdes au canal de l’Ourcq : l’eau de Paris passe aux Pavillons",
  neighborhood: "Les Pavillons-sous-Bois (93)",
  // Aller 9 min + sur place ~4 min + retour 19 min, plus les arrêts et les pauses.
  durationMinutes: 35,
  distanceMeters: 2100,
  safetyNote:
    "Traversez l’avenue Aristide-Briand, très passante, au passage piéton. Au bord du canal, le chemin de halage est partagé avec les vélos : restez sur le côté, et tenez les enfants à l’écart de la berge.",
  thingsToSpot: [
    "Le canal de l’Ourcq, au bout de l’allée des Mésanges",
    "Le pont de l’Europe, autrefois pont de la Poudrette",
    "Le chemin de halage et la piste cyclable, qui mènent jusqu’au bassin de la Villette, à Paris",
  ],
  intro: `## Église Notre-Dame-de-Lourdes

{@eglise}{arrêt} Imaginez. Nous sommes en 1801, dans les jardins de la Malmaison, près de Paris. Bonaparte se promène avec un savant, le chimiste Chaptal. Celui qui a donné son nom à la chaptalisation, le sucre que l’on ajoute au vin. Bonaparte lui dit : « Je veux faire quelque chose de grand et d’utile pour Paris. Quelles seraient vos idées ? » Chaptal répond : « Donnez-lui de l’eau. »

« Bah, de l’eau ! », s’étonne Bonaparte. « Des fontaines et un grand fleuve coulent dans Paris. » Mais Chaptal insiste : l’eau s’y vend, c’est un impôt énorme pour le peuple, et il n’y a pas de quoi laver les rues.

C’est du moins ce que raconte Chaptal, dans ses mémoires. Les historiens en doutent : il aurait voulu se donner le beau rôle. Mais une chose est sûre : en mai 1802, une loi décide d’amener à Paris l’eau d’une rivière, l’Ourcq, par un canal. Ce canal passe à dix minutes de marche d’ici. Cette balade vous emmène au bord de l’eau.

## Allée Louis-Calmanovic

{@allee-emile-zola}{reprise} Mettez-vous en route : rejoignez l’avenue Aristide-Briand, juste à côté de l’église. Traversez-la au passage piéton, et prenez en face l’allée Louis-Calmanovic. Suivez-la tout droit.

Paris a toujours manqué d’eau. Dans l’Antiquité, quand la ville s’appelle Lutèce, un aqueduc romain amène l’eau des sources de Rungis, au sud. Puis il tombe en ruine. Pendant des siècles, on boit l’eau de la Seine, et celle de quelques sources, à Belleville ou au Pré-Saint-Gervais. Au Moyen Âge, le roi Philippe Auguste fait venir cette eau jusqu’aux Halles, dans deux fontaines. L’une d’elles, la fontaine des Innocents, retenez-la : elle va revenir dans notre histoire.

Mais la ville grandit, et l’eau ne suit pas. Au début du dix-huitième siècle, Paris reçoit même moins d’eau qu’au treizième siècle ! Les projets se succèdent. Pierre-Paul Riquet, l’ingénieur du canal du Midi, propose déjà d’amener l’Ourcq à Paris par un canal. Il meurt avant d’avoir commencé. Plus tard, Voltaire et Beaumarchais s’en mêlent. On propose de capter l’Yvette, puis la Bièvre, une petite rivière du sud de Paris. Pour la Bièvre, les travaux commencent même, en 1788. Mais ils s’arrêtent aussitôt : les tanneurs et les teinturiers installés au bord de la rivière s’y opposent. Ils voient déjà la Bièvre à sec. La même année, un canal de l’Ourcq est enfin autorisé. Puis la Révolution éclate, et tout s’arrête.

Jusqu’à Bonaparte. Une fois la loi votée, tout va vite. La première pierre est posée en septembre 1802. Pour payer les travaux, on prend l’argent de l’octroi, la taxe sur les marchandises qui entrent dans Paris, et on y ajoute une taxe sur les vins. Pour diriger le chantier, Bonaparte choisit un ingénieur, Pierre-Simon Girard. Un choix politique : Girard faisait partie des savants qui l’avaient accompagné en Égypte. Et ce choix vaudra à l’ingénieur des querelles sans fin avec ses collègues. Dès 1804, la terre glisse en masse dans une tranchée creusée près de Saint-Denis. Et à la chute de l’Empire, Girard est écarté.

Car le canal pose un problème inédit. Il doit être navigable, pour les bateaux. Et il doit apporter de l’eau potable, pour les Parisiens. Or une eau potable ne doit pas stagner. Il faut donc un canal où l’eau coule, doucement, mais sans s’arrêter, sur près de cent kilomètres. Plus tard, on s’aperçoit d’ailleurs que la pente est trop forte, et le courant trop vif. Un autre ingénieur, Émile Vuigner, ajoute alors cinq écluses, qui ne font descendre l’eau que d’une cinquantaine de centimètres chacune.

{@allee-colonel-fabien} Au bout de l’allée, tournez à droite dans l’allée du Colonel-Fabien.

Le colonel Fabien, de son vrai nom Pierre Georges, est un résistant communiste. Le 21 août 1941, sur un quai du métro Barbès, à Paris, il abat un militaire allemand : c’est le premier attentat meurtrier contre l’armée d’occupation. Il meurt au combat trois ans plus tard, en Alsace, en décembre 1944. À Paris, une place et une station de métro portent son nom.

{@allee-mesanges} Prenez à gauche l’allée des Mésanges, et suivez-la jusqu’au bout : elle mène tout droit au canal.

Revenons à l’eau de Paris. Le 15 août 1809, c’est la fête : pour la première fois, l’eau amenée par le canal coule à la fontaine des Innocents, au cœur de Paris. Ce n’est pas encore l’eau de l’Ourcq elle-même, mais celle de la Beuvronne, l’une de ses petites rivières affluentes. Quatre ans plus tard, le premier bateau arrive au bassin de la Villette, à Paris. Ce bassin de la Villette, mis en eau en 1808, est aujourd’hui encore le plus grand plan d’eau artificiel de Paris. Il faudra pourtant vingt-trois ans de travaux pour achever tout le réseau des canaux parisiens. À la chute de l’Empire, les travaux s’arrêtent. En 1818, une compagnie privée reçoit le canal pour quatre-vingt-dix-neuf ans : elle doit le terminer, l’entretenir et l’exploiter, en échange des péages.

Mais l’Ourcq, elle, connaissait les bateaux bien avant Bonaparte. Elle traverse la forêt de Retz, près de Villers-Cotterêts, un immense domaine de chasse des Valois, la famille de François Ier, puis des ducs d’Orléans. Dès le seizième siècle, on aménage la rivière pour faire descendre vers Paris le bois de cette forêt. Au dix-septième siècle, Louis XIV donne les péages de l’Ourcq à son frère, Philippe d’Orléans. Et au siècle suivant, un ingénieur des ducs, Louis de Règemortes, la dote de véritables écluses.

Et ce canal a une particularité étonnante : il appartient à la Ville de Paris. Ici, aux Pavillons-sous-Bois, à une dizaine de kilomètres de Paris, l’eau que vous allez voir est parisienne. C’est un service de la Ville de Paris qui l’entretient. Avec le canal Saint-Denis et le canal Saint-Martin, il forme un réseau de cent trente kilomètres.

Et à quoi sert son eau, aujourd’hui ? On ne la boit plus. Elle sert à la voirie, c’est-à-dire à l’entretien des rues de Paris. Pourquoi ? Parce qu’au dix-neuvième siècle, les usines se multiplient le long du canal, et son eau devient vite polluée.

Mettez l’audio sur pause, et suivez l’allée des Mésanges jusqu’au bout. Reprenez l’écoute au bord du canal.

{@canal}{attendre} Vous voici au bord du canal de l’Ourcq. Avancez jusqu’au chemin, au bord de l’eau, et arrêtez-vous. Attention aux vélos : la piste cyclable passe ici.`,
  tour: `## Le canal de l’Ourcq

{@bord-du-canal} Regardez l’eau. Elle vient de loin. La rivière Ourcq prend sa source dans l’Aisne, dans une prairie humide. Le canal commence à Mareuil-sur-Ourcq, et parcourt près de cent kilomètres jusqu’au bassin de la Villette, à Paris. Il coule vers Paris, sur votre gauche.

Autrefois, de petits bateaux y circulaient : les flûtes d’Ourcq, longues de vingt-huit mètres, larges de trois, qui portaient environ quatre-vingts tonnes. Puis le canal a été élargi, depuis Paris jusqu’ici, aux Pavillons-sous-Bois. Aujourd’hui encore, des péniches de marchandises circulent sur ses onze premiers kilomètres, jusqu’à Aulnay-sous-Bois, tout près. Au-delà, le canal ne fait plus que quatre-vingts centimètres de profondeur, et il est réservé aux bateaux de plaisance.

{vérifier} Regardez maintenant le pont, sur votre droite. C’est le pont de l’Europe. Il s’appelait autrefois le pont de la Poudrette. Et la Poudrette, c’est toute une histoire.

Au dix-neuvième siècle, Paris ne sait que faire de ses vidanges, le contenu des fosses d’aisances. Des vidangeurs les vident, et les transportent. On en fait un engrais : la poudrette, une poudre de matières fécales séchées, que l’on vend aux agriculteurs. Les parties liquides partent par un tuyau, depuis la Villette, jusqu’à la voirie de Bondy. De l’autre côté de l’eau, en face de vous, s’élevait une usine de traitement des vidanges. Le quartier en a gardé le nom : la Poudrette.

L’usine disparaît peu avant la Première Guerre mondiale. Mais le terrain reste longtemps presque désert, et insalubre. Le problème n’est réglé qu’à la toute fin du vingtième siècle, quand la zone industrielle voisine s’étend, et qu’une nouvelle route est tracée. Et sur le canal, un port de marchandises porte encore ce nom : le port de la Poudrette. ${PAUSE}`,
  anecdotes: `## Le chemin de halage

{@depart-retour} Pour le retour, mettez-vous face au canal, et partez sur votre gauche, le long de l’eau. Restez sur le côté du chemin : les vélos y passent vite.

Ce chemin, c’est le chemin de halage. Autrefois, on y tirait les bateaux avec une corde, à la force des bras, ou avec des chevaux. C’est cela, le halage. Aujourd’hui, le chemin et la piste cyclable mènent jusqu’au bassin de la Villette, à Paris. Dans l’autre sens, on peut les suivre jusqu’à Claye-Souilly, en Seine-et-Marne.

On raconte que Léonard de Vinci aurait fait, sur l’Ourcq, les premiers essais d’écluse de France. Rien n’est moins sûr, mais l’histoire est belle.

Au dix-neuvième siècle, le canal transporte aussi des voyageurs. À partir de 1838, des bateaux-poste relient le bassin de la Villette à Meaux en trois heures. C’est bien plus confortable que la diligence. Mais en 1849, le chemin de fer arrive à Meaux. Plus rapide, il signe la fin des bateaux-poste.

À la fin du siècle, le bassin de la Villette est devenu l’un des grands quartiers industriels de Paris. Les bateaux y apportent des denrées et des matières premières venues de partout. C’est alors le quatrième port de France.

Puis le canal connaît des années noires. Pendant la Première Guerre mondiale, en 1918, un obus de la Grosse Bertha, le canon géant allemand, tombe près du canal, à la porte de Pantin. Deux mois plus tard, une bombe lâchée par un avion allemand explose dans le canal lui-même. Après la Seconde Guerre mondiale, le canal est si pollué que les villes lui tournent le dos. À Paris, on envisage même de le recouvrir d’une autoroute. En 1962, les derniers bateaux de commerce quittent la partie étroite du canal. Il faut attendre les années 1980 pour que l’on nettoie le canal, et que les bateaux de plaisance reviennent.

Plus loin vers l’est, du côté de Sevran, le canal croise une autre histoire : celle de la ligne des Coquetiers, aujourd’hui le tramway T4. Elle le franchit sur le pont de Rougemont, le seul pont de toute la ligne. En juin 1940, pendant la bataille de France, l’armée française l’a fait sauter.

Mettez l’audio sur pause, et profitez du bord de l’eau. Reprenez l’écoute en arrivant près de la passerelle qui enjambe le canal.

{@passerelle}{attendre} Vous voici près de la passerelle. Quittez ici le chemin de halage, sur votre gauche. Prenez l’avenue du Général-Leclerc, qui s’éloigne du canal. La passerelle, elle, porte le nom d’Anatole France, l’écrivain, prix Nobel de littérature en 1921. Pendant l’affaire Dreyfus, au lendemain du « J’accuse » de Zola, il est l’un des deux premiers, avec Zola, à signer la pétition qui demande la révision du procès de Dreyfus. Il participe ensuite à la fondation de la Ligue des droits de l’Homme.

## Avenue du Général-Leclerc

{@avenue-leclerc} Le général Leclerc, c’est l’un des grands chefs militaires de la France libre, pendant la Seconde Guerre mondiale. En Libye, après la prise de l’oasis de Koufra, il fait jurer à ses hommes de ne déposer les armes que lorsque le drapeau français flottera sur la cathédrale de Strasbourg. En août 1944, sa division, la deuxième division blindée, est la première unité à entrer dans Paris. Et en novembre, elle libère Strasbourg. Le serment est tenu. Leclerc n’est pas son vrai nom : fait prisonnier en 1940, Philippe de Hauteclocque s’évade, rejoint l’Angleterre, et prend ce nom de guerre. Il meurt en 1947 dans un accident d’avion, dans le Sahara. Il est fait maréchal de France après sa mort.

Pour le canal, une dernière chose, et non des moindres. Il ne suffit pas de creuser un canal : il faut le remplir. Au dix-neuvième siècle, l’Ourcq ne donne pas toujours assez d’eau. Alors on décide de pomper l’eau de la Marne, quand le canal manque d’eau. Une usine est construite pour cela, à Trilbardou, en Seine-et-Marne. Elle fonctionne toujours.

Mettez l’audio sur pause, et suivez l’avenue du Général-Leclerc. Reprenez l’écoute en tournant à gauche dans l’allée du Colonel-Fabien.

## Allée du Colonel-Fabien

{@allee-colonel-fabien-retour}{attendre} Vous voici de nouveau dans l’allée du Colonel-Fabien, mais à l’autre bout. Suivez-la tout droit.

Les Pavillons-sous-Bois et l’eau, c’est une longue histoire. Avant d’être une ville, ce territoire était une zone de marécages, au milieu de la forêt de Bondy. Et pendant des décennies, la ville a souffert d’un problème récurrent : l’écoulement des eaux de pluie, qui descendent des plateaux du Raincy et de Montfermeil. Il n’a été résolu qu’à partir des années 1990, par un programme de travaux d’au moins dix ans.

Après la Seconde Guerre mondiale, le canal change aussi le visage de la ville. Une zone industrielle naît sur l’autre rive, grâce à la construction du pont de l’Europe, et à la rénovation d’un autre pont, le pont de la Forêt.

Mettez l’audio sur pause, et suivez l’allée du Colonel-Fabien. Reprenez l’écoute en croisant l’allée Jean-Macé.

{@allee-jean-mace}{attendre} Vous croisez l’allée Jean-Macé. Jean Macé, c’est un enseignant d’origine ouvrière, l’un des fondateurs de la Ligue de l’enseignement, qui défendait une école gratuite et laïque pour tous. Dans le quartier, une école porte un autre nom à retenir : celui de Julie-Victoire Daubié. En 1861, à Lyon, elle est la première Française à obtenir le baccalauréat. Dix ans plus tard, elle devient la première licenciée ès lettres, alors que les cours de la Sorbonne ne sont même pas ouverts aux femmes. Une légende raconte qu’on lui aurait refusé l’examen pendant dix ans, au prétexte que les femmes n’en avaient pas besoin. Aucune trace ne le confirme. Elle-même écrit qu’elle a été admise sans faire de demande exceptionnelle.

{@allee-robert-schmitt} Tournez à droite dans l’allée Robert-Schmitt, et suivez-la jusqu’à l’avenue Aristide-Briand.

Et le canal vit toujours. Sur sa partie large, environ un million de tonnes de marchandises sont transportées chaque année. Au bord de l’écluse de Sevran, un club de canoë-kayak s’est installé dans l’ancienne maison de l’éclusier. Et en 1992, La Poste lui a même consacré un timbre, vendu en avant-première à Bondy, la ville voisine.

Faisons le compte. Un canal voulu par Bonaparte pour donner à boire aux Parisiens. Une eau qui vient de l’Aisne, et qui appartient à Paris. Des bateaux tirés par des chevaux, puis des péniches, puis des bateaux de plaisance. Et, sur l’autre rive, une usine que tout le monde voulait oublier.

{@avenue-briand-retour} Au bout de l’allée, tournez à gauche sur l’avenue Aristide-Briand, et marchez jusqu’à l’église, toute proche. Restez bien sur le trottoir : l’avenue est très passante. Aristide Briand, c’est l’homme de la loi de 1905, qui sépare les Églises et l’État. Mettez l’audio sur pause, et reprenez l’écoute devant l’église.

{@arrivee}{attendre} Vous voici revenus à l’église. Elle aussi a une histoire d’eau. Le sol, ici, est un ancien marécage. Pour la bâtir, il a fallu l’asseoir sur des pilotis de chêne. La prochaine fois que vous verrez une balayeuse arroser une rue de Paris, pensez-y : cette eau est peut-être passée ici, aux Pavillons-sous-Bois, au bout de l’allée des Mésanges.`,
};

// Repères de mise en espace : où se trouve ce dont parle un paragraphe marqué {@identifiant}.
// Rue : point du tracé où on la rencontre. Lieu : son centre. Sources : OpenStreetMap
// (scripts/walks/anchors-along-route.mjs).
// Contrôle : node scripts/walks/mise-en-espace.mjs pavillons-sous-bois-canal-de-l-ourcq
export const anchors = {
  // Aller
  eglise: { label: "Église Notre-Dame-de-Lourdes", lat: 48.90888, lng: 2.50399 },
  "allee-emile-zola": { label: "Allée Émile-Zola", lat: 48.908794, lng: 2.503474 },
  "allee-colonel-fabien": { label: "Allée du Colonel-Fabien", lat: 48.9111, lng: 2.502402 },
  "allee-mesanges": { label: "Allée des Mésanges", lat: 48.91152, lng: 2.503164 },
  canal: { label: "Canal de l’Ourcq, chemin de halage", lat: 48.913813, lng: 2.501453 },
  // Sur place
  "bord-du-canal": { label: "Canal de l’Ourcq", lat: 48.913813, lng: 2.501453 },
  // Retour
  "depart-retour": { label: "Chemin de halage du canal de l’Ourcq", lat: 48.913813, lng: 2.501453 },
  passerelle: { label: "Sortie du chemin de halage, passerelle Anatole-France", lat: 48.911211, lng: 2.498395 },
  "avenue-leclerc": { label: "Avenue du Général-Leclerc", lat: 48.910969, lng: 2.49819 },
  "allee-colonel-fabien-retour": { label: "Allée du Colonel-Fabien", lat: 48.909084, lng: 2.496155 },
  "allee-jean-mace": { label: "Allée Jean-Macé", lat: 48.910201, lng: 2.499558 },
  "allee-robert-schmitt": { label: "Allée Robert-Schmitt", lat: 48.910531, lng: 2.500453 },
  "avenue-briand-retour": { label: "Avenue Aristide-Briand", lat: 48.909062, lng: 2.501166 },
  arrivee: { label: "Église Notre-Dame-de-Lourdes", lat: 48.90888, lng: 2.50399 },
};

// Lieux numérotés sur la carte, dans l'ordre de passage.
export const places = [
  { name: "Église Notre-Dame-de-Lourdes, avenue Aristide-Briand (départ et arrivée)", lat: 48.908881, lng: 2.503989, position: 1 },
  { name: "Canal de l’Ourcq, au bout de l’allée des Mésanges", lat: 48.913813, lng: 2.501453, position: 2 },
  { name: "Pont de l’Europe, autrefois pont de la Poudrette", lat: 48.914598, lng: 2.502103, position: 3 },
];

const WP = (title, path) => ({
  reference: `Wikipédia, « ${title} »`,
  url: `https://fr.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});

export const accessedOn = "2026-10-28";

export const sources = [
  { claim: "Tracés aller et retour, longueurs, temps de marche, ordre des rues, virages, noms des voies, emplacement du pont de l’Europe et de la passerelle Anatole-France.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org/#map=17/48.9120/2.4995", license: "ODbL" },
  { claim: "Canal de l’Ourcq : réseau des canaux parisiens de 130 km appartenant à la Ville de Paris, géré par son Service des canaux ; eau destinée d’abord à l’alimentation de Paris en eau potable, aujourd’hui réservée à la voirie ; anecdote rapportée par Chaptal (Malmaison, 1801, « Donnez-lui de l’eau »), contestée par l’historien Georges Poisson ; loi du 19 mai 1802, première pierre le 23 septembre, financement par l’octroi et une taxe sur les vins ; Pierre-Simon Girard, l’un des savants de la campagne d’Égypte, nomination politique source de querelles ; canal à la fois navigable et d’eau potable, sans eaux stagnantes ; eau de la Beuvronne, affluent de l’Ourcq, à la fontaine des Innocents le 15 août 1809, premier bateau à la Villette en 1813 ; vingt-trois ans de travaux pour le réseau ; aqueduc d’Arcueil amenant les eaux des coteaux de Rungis, sources de Belleville et du Pré-Saint-Gervais, fontaines des Halles de Philippe Auguste dont celle des Innocents ; moins d’eau par habitant au début du XVIIIe siècle qu’au XIIIe ; projet de Riquet, mort en 1680 ; Voltaire et Beaumarchais, projets de l’Yvette et de la Bièvre ; pollution due à l’industrialisation ; source de l’Ourcq dans l’Aisne, canal de 96,6 km de Mareuil-sur-Ourcq à la Villette ; flûtes d’Ourcq ; élargissement jusqu’aux Pavillons-sous-Bois ; trafic commercial sur les onze premiers kilomètres jusqu’à Aulnay-sous-Bois, au-delà 80 cm de profondeur et plaisance ; port de la Poudrette aux Pavillons-sous-Bois ; pont de l’Europe, anciennement pont de la Poudrette ; piste cyclable de la Villette à Claye-Souilly ; aménagement de l’Ourcq dès 1560 pour le bois de la forêt de Retz, Léonard de Vinci et les premières écluses à sas (au conditionnel) ; bateaux-poste Villette-Meaux en trois heures à partir de 1838, concurrencés par le chemin de fer en 1849 ; Villette quatrième port français à la fin du XIXe siècle ; bombe allemande dans le canal en septembre 1918 face aux Grands Moulins de Pantin ; pollution après 1945, projet d’autoroute sur le canal, fin de la navigation commerciale sur le petit gabarit en 1962, plaisance depuis 1983, dépollution à partir des années 1980 ; pompage dans la Marne autorisé en 1866, usine élévatoire de Trilbardou, toujours en service ; projet de la Bièvre (1782), travaux commencés en 1788 et arrêtés par les mégissiers, tanneurs et teinturiers ; canal royal autorisé par un arrêt du conseil d’État du 13 septembre 1788 ; glissements de terrain dans la tranchée du bois de Saint-Denis dès l’hiver 1804, Girard évincé à la Restauration ; pente trop forte, cinq écluses à faible chute (environ 50 cm) d’Émile Vuigner ; travaux stoppés à la chute de l’Empire, concession de 99 ans accordée en 1818 à la Compagnie Vassal et Saint-Didier ; forêt de Retz, domaine de chasse des Valois et des Orléans, péages de l’Ourcq donnés en 1661 par Louis XIV à Philippe d’Orléans, écluses à sas de Louis de Règemortes (1749) ; obus de la Grosse Bertha entre la porte de Pantin et le canal le 15 juillet 1918 ; environ un million de tonnes transportées chaque année sur les onze premiers kilomètres ; club de canoë-kayak dans l’ancienne maison de l’éclusier, au bord de l’écluse de Sevran ; timbre de La Poste consacré au canal, mis en vente en 1992 après une vente premier jour à Bondy.", ...WP("Canal de l’Ourcq", "Canal_de_l%27Ourcq") },
  { claim: "Bassin de la Villette : plus grand plan d’eau artificiel de Paris, mis en eau le 2 décembre 1808.", ...WP("Bassin de la Villette", "Bassin_de_la_Villette") },
  { claim: "Ligne de Bondy à Aulnay-sous-Bois (ligne des Coquetiers, tramway T4) : seul pont, celui de Rougemont sur le canal de l’Ourcq, dynamité par l’armée française le 13 juin 1940.", ...WP("Ligne de Bondy à Aulnay-sous-Bois", "Ligne_de_Bondy_%C3%A0_Aulnay-sous-Bois") },
  { claim: "Église Notre-Dame-de-Lourdes des Pavillons-sous-Bois : terrain marécageux, édifice construit sur des pilotis en chêne.", ...WP("Église Notre-Dame-de-Lourdes des Pavillons-sous-Bois", "%C3%89glise_Notre-Dame-de-Lourdes_des_Pavillons-sous-Bois") },
  { claim: "Aristide Briand : initiateur et rapporteur de la loi de séparation des Églises et de l’État (1905).", ...WP("Aristide Briand", "Aristide_Briand") },
  { claim: "Flûte d’Ourcq : bateau de 28 m sur 3 m portant environ 80 tonnes.", ...WP("Flûte d’Ourcq", "Fl%C3%BBte_d%27Ourcq") },
  { claim: "Jean-Antoine Chaptal : chimiste, médecin et homme politique, inventeur de la chaptalisation.", ...WP("Jean-Antoine Chaptal", "Jean-Antoine_Chaptal") },
  { claim: "Halage : traction des bateaux au moyen d’une corde tirée à force de bras ou par des chevaux, le long d’un chemin de halage.", ...WP("Halage", "Halage") },
  { claim: "Poudrette : engrais fait de matières fécales humaines séchées de Paris, collectées par les vidangeurs ; parties liquides envoyées du dépotoir de la Villette à la voirie de Bondy par un tuyau.", ...WP("Poudrette", "Poudrette") },
  { claim: "Les Pavillons-sous-Bois : usine de traitement de vidange au nord du canal, secteur dit « La Poudrette », disparue peu avant la Première Guerre mondiale, terrain longtemps quasi désertique et problème de salubrité réglé à la fin du XXe siècle par l’extension de la zone industrielle environnante et la création d’une voie nouvelle ; zone industrielle au nord du canal après la Libération grâce au pont de l’Europe et à la rénovation du pont de la Forêt ; zone marécageuse de la forêt de Bondy vers 1600 ; assainissement des eaux de ruissellement des plateaux du Raincy et de Montfermeil résolu à partir des années 1990 après au moins dix ans de travaux.", ...WP("Les Pavillons-sous-Bois", "Les_Pavillons-sous-Bois") },
  { claim: "Colonel Fabien (Pierre Georges) : résistant communiste, auteur du premier attentat meurtrier contre un militaire allemand, le 21 août 1941 à la station Barbès - Rochechouart, mort en opération le 27 décembre 1944 à Habsheim, en Alsace ; place du Colonel-Fabien et station de métro du même nom à Paris.", ...WP("Colonel Fabien", "Colonel_Fabien") },
  { claim: "Philippe Leclerc de Hauteclocque : chef de la France libre, serment de Koufra, 2e division blindée première unité à entrer dans Paris en août 1944, libération de Strasbourg le 23 novembre 1944 ; fait prisonnier en 1940, évadé, nom de guerre « Leclerc » ; mort dans un accident d’avion en 1947 dans le Sahara algérien, élevé à la dignité de maréchal de France à titre posthume.", ...WP("Philippe Leclerc de Hauteclocque", "Philippe_Leclerc_de_Hauteclocque") },
  { claim: "Anatole France : écrivain, prix Nobel de littérature en 1921 ; dreyfusard, l’un des deux premiers avec Zola à signer au lendemain de « J’accuse » la première pétition dite « des intellectuels » demandant la révision du procès, participe à la fondation de la Ligue des droits de l’Homme.", ...WP("Anatole France", "Anatole_France") },
  { claim: "Jean Macé : issu d’un milieu ouvrier, enseignant, l’un des fondateurs de la Ligue de l’enseignement, pour une éducation gratuite, universelle et laïque.", ...WP("Jean Macé", "Jean_Mac%C3%A9") },
  { claim: "Julie-Victoire Daubié : première Française à obtenir le baccalauréat, le 17 août 1861, à Lyon ; première licenciée ès lettres en 1871, à l’époque où les cours de la Sorbonne ne sont pas ouverts aux femmes ; légende d’un refus de dix ans sans trace, elle-même écrivant avoir été admise « sans faire de demande exceptionnelle » ; une école des Pavillons-sous-Bois porte son nom.", ...WP("Julie-Victoire Daubié", "Julie-Victoire_Daubi%C3%A9") },
];
