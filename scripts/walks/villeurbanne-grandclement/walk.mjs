// Balade « Grandclément » : boucle au départ du 30 rue George-Sand, à Villeurbanne (69).
// Fil rouge : l'ancien centre de Villeurbanne. Avant les Gratte-Ciel, la mairie, l'église, la poste
// et la gare étaient ici. Une rue née en 2004, la gare d'un chemin de fer de 1881, la place où la
// ville a eu sa mairie pendant un siècle et où s'est déroulée la rafle du 1er mars 1943.
// Écrite selon docs/charte-ecriture.md, à partir de fiche-recherche.md validée par l'autrice le 16/11/2026.
// Sans marche test : vérifications sur Google Street View par l'autrice, voir la fiche.
//
// Décisions de l'autrice : le numéro 30 peut être cité ; la rafle est racontée, avec un avertissement
// avant et un moyen de sauter le sujet. Le récit de la rafle tient tout entier dans la partie « sur
// place » (tour) : pour le sauter, on passe directement à l'enregistrement du retour.
//
// Boucle, aller et retour différents (route-aller.json, route-retour.json ; route.json = les deux).
//   aller  681 m, 9 min : rue George-Sand (le long du tramway T3), avenue Général-Leclerc
//   sur place ~4 min : place Jules-Grandclément, devant la plaque de l'ancien café Jacob
//   retour 1 474 m, 20 min : bord de la place, cours Tolstoï, rue Antonin-Perrin, rue George-Sand
// Une ligne commençant par "## " devient un intertitre. Chaque fait est rattaché à une source.
// Repères de mise en espace ({@lieu}, {arrêt}, {reprise}, {attendre}, {vérifier}) : scripts/walks/anchors.mjs.

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";

export const walk = {
  slug: "villeurbanne-grandclement",
  title: "De la rue George-Sand à la place Grandclément : l’ancien cœur de Villeurbanne",
  neighborhood: "Villeurbanne (69), quartier Grandclément",
  // Aller 9 min + sur place ~3 min + retour 20 min, plus les pauses d'observation.
  durationMinutes: 35,
  distanceMeters: 2155,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons. Vous traversez deux fois les rails du tramway T3, avenue Général-Leclerc à l’aller et rue Antonin-Perrin au retour : il n’y a pas de feu, le tramway est silencieux, regardez des deux côtés. Le trajet ne comporte pas d’escalier. La partie écoutée à l’arrêt, sur la place, raconte la rafle du 1er mars 1943 : pour ne pas l’entendre, passez directement à l’enregistrement du retour.",
  thingsToSpot: [
    "La plaque de la rue George-Sand : George, sans s",
    "L’ancienne gare de Villeurbanne, aux tuiles rouges",
    "L’église de la Nativité",
    "La plaque de l’ancien café Jacob, place Jules-Grandclément",
    "Le monument à Jules Grandclément : un buste, et une famille ouvrière qui lui offre des fleurs",
    "L’ancienne mairie, aujourd’hui la poste : le blason au dauphin et au lion",
    "La devise de la République sur la façade de l’école, rue Antonin-Perrin",
    "Le grand bâtiment à croix de la clinique Notre-Dame",
  ],
  intro: `## Rue George-Sand

{@depart}{arrêt} Vous êtes à Villeurbanne, rue George-Sand, devant le numéro 30. Avant de partir, un mot sur cette balade. Elle dure une demi-heure, et elle vous emmène dans l’ancien centre de la ville. Car le centre de Villeurbanne n’a pas toujours été aux Gratte-Ciel. Pendant un siècle, la mairie, l’église, la poste et la gare se trouvaient ici, à dix minutes à pied.

Un avertissement, aussi. Sur la place où nous allons, il s’est passé quelque chose de grave pendant la Seconde Guerre mondiale : une rafle. Je vous la raconterai une fois arrivés, à l’arrêt. Si vous préférez ne pas l’entendre, je vous dirai, le moment venu, comment passer directement à la suite.

Commençons par cette rue. George Sand : vous connaissez ce nom. George, sans la lettre s à la fin. Derrière ce prénom d’homme, il y a une femme, une romancière du dix-neuvième siècle. Mais pourquoi ici ? La rue est toute jeune. Elle reçoit son nom un jour de juillet 2004. Or cette année-là, la France fête les deux cents ans de la naissance de George Sand. Et le lendemain même du vote de Villeurbanne, un hommage national lui est rendu à Nohant, dans sa maison de famille, là où elle est enterrée. Aucun document ne dit que les deux choses sont liées. Mais le calendrier parle tout seul.

{@rue-george-sand}{reprise} Mettez-vous en route. Suivez la rue dans le sens où les numéros montent.

{@solidarite} Vous croisez presque aussitôt la rue de la Solidarité. Retenez ce nom. Au retour, vous croiserez sa cousine, la rue de la Fraternité. Les deux reçoivent leur nom le même jour, à la fin des années 1970. Avant, cette rue-ci n’était que le bout d’une autre rue, la rue Aynès.

{@amitie} Vous croisez maintenant la rue de l’Amitié. Solidarité, Amitié, et bientôt Fraternité : ce quartier a de beaux noms de rues.

{@rails-vue} Sur votre gauche, derrière les buissons, on devine des rails. Aujourd’hui, c’est une ligne de tramway. Mais ces rails ont une longue histoire. Ici passait un vrai train : le chemin de fer de l’Est de Lyon. Il ouvre en 1881. Il part de Lyon, et il file sur soixante-douze kilomètres, jusqu’à une petite ville, Saint-Genix-sur-Guiers. Le but, c’était d’aller jusqu’à Chambéry. Le dernier morceau n’a jamais été construit.

Ce train transporte des voyageurs, mais surtout des marchandises : du ciment, du charbon, du bois, des métaux. Dans ses meilleures années, un million de tonnes par an. Les voyageurs, eux, n’ont plus de train deux ans après la Seconde Guerre mondiale. Les wagons de marchandises roulent encore longtemps, de moins en moins nombreux. Puis la ligne s’endort. Elle se réveille en 2006, sous une autre forme : le tramway reprend le même tracé.

À Lyon, ce train partait d’une gare appelée la gare de Lyon-Est. À Villeurbanne, des usines avaient leur propre voie, branchée sur la ligne. Il y avait aussi le dépôt, où l’on entretenait les locomotives et les wagons. Après la guerre, il faut reconstruire le pays. Le train retrouve du travail, et dans les années 1960, son million de tonnes.

{@kruger} Au carrefour où vous arrivez, une autre avenue commence en face de vous : l’avenue Paul-Krüger. Autrefois, on l’appelait la rue du Vélodrome. À la fin du dix-neuvième siècle, un industriel y achète un long terrain : Claude Berlie. Berlie travaille le bronze. On lui doit des grilles et des lustres dans de grands bâtiments de Lyon, comme la salle de concert Rameau. Il deviendra député du Rhône. Il fait bâtir dans cette avenue une belle villa. D’après les archives de la ville, des mosaïques à fleurs ornent ses fenêtres. Il ne l’a jamais habitée.

{@avenue} Vous êtes au bout de la rue George-Sand. Devant vous, l’avenue Général-Leclerc. Tournez à gauche. Attention : vous allez traverser les rails du tramway, et il n’y a pas de feu. Le tramway est silencieux. Regardez bien des deux côtés avant de passer.

## Avenue Général-Leclerc

{@gare} Les rails traversés, regardez sur votre droite, un peu en retrait de l’avenue. Ce bâtiment aux tuiles rouges, c’est l’ancienne gare de Villeurbanne. Une partie centrale, à deux étages, et de chaque côté une aile plus basse. Toutes les gares de la ligne étaient bâties sur ce modèle. Il y en avait seize. ${PAUSE}

Pendant la Seconde Guerre mondiale, cette petite ligne joue un rôle discret. L’occupant allemand la juge secondaire, et la surveille peu. Alors elle transporte de quoi nourrir les Lyonnais. Elle transporte aussi du ravitaillement pour les maquis, ces groupes de résistants cachés dans les montagnes de la Savoie et du Dauphiné.

La compagnie du chemin de fer disparaît dans les années 1970. Les derniers trains de marchandises s’arrêtent au début des années 2000. Aujourd’hui, le tramway emmène les voyageurs à la gare de la Part-Dieu, et une navette file jusqu’à l’aéroport. Quant au parc de stationnement de la gare, il accueille le marché, qui se tenait autrefois sur la place.

{@avenue-2} Continuez tout droit sur l’avenue. Elle a porté trois noms. D’abord, la rue de Vénissieux. Quatre ans après l’arrivée du train, elle devient la rue de la Gare. Et après la Seconde Guerre mondiale, l’avenue Général-Leclerc. Dans les années 1930, on l’élargit, et on refait sa chaussée de pavés. Le conseil municipal décide aussi de construire un marché couvert dans le quartier.

Quand le train arrive, il n’y a presque rien autour de la gare : quelques maisons. Puis viennent les usines, et leurs entrepôts. Aujourd’hui, des immeubles, et un jardin public, aménagé sur les anciennes voies. La gare a même fait du cinéma. À la fin des années 1990, le réalisateur Claude Berri y tourne des scènes de son film « Lucie Aubrac », du nom d’une résistante lyonnaise.

{@ecole-immaculee} Sur votre gauche, vous longez une grande école : l’Immaculée-Conception. Elle est plus vieille que la gare. Nous sommes en 1846. Villeurbanne est encore un gros village. Des religieuses arrivent de Grenoble pour y instruire les jeunes filles. D’aussi loin ? Oui. À cette époque, Villeurbanne ne regarde pas vers Lyon. Elle appartient au Dauphiné, la province des Alpes. Elle ne rejoint le département du Rhône que quelques années plus tard, sur décision de l’empereur Napoléon III. Et pour l’Église catholique, elle dépend de l’évêque de Grenoble pendant plus d’un siècle encore.

Les religieuses écrivent qu’elles viennent enseigner dans, je cite, « ce grand village de Villeurbanne, à l’extrémité du diocèse ». Leur pensionnat grandit. Pendant la Première Guerre mondiale, une partie des bâtiments devient un hôpital pour les soldats blessés. En deux ans, plus d’un millier de personnes y séjournent. Aujourd’hui, l’école compte plus de deux mille élèves.

{@primat} Une rue passante coupe l’avenue. Traversez prudemment, au passage piéton, et continuez tout droit.

{@eglise} Devant vous, sur la gauche, une église : l’église de la Nativité. Elle a presque deux cents ans. Quand on la construit, le quartier se peuple à toute vitesse. Autour d’elle, de petites maisons : des ouvriers, des maraîchers, quelques boutiques. Ce quartier, on l’appelle alors les Maisons-Neuves. Il compte mille huit cents habitants. C’est peu ? C’est pourtant plus que tous les autres quartiers de Villeurbanne. Le vieux village, lui, Cusset, n’en a que deux cents. Alors le centre de la commune se déplace. Il vient s’installer ici.

Cela ne se fait pas sans cris. Vers 1830, le maire, François-Xavier Monavon, veut installer la mairie de ce côté de la commune, dans une belle maison. Jusque-là, il n’y a pas de mairie du tout : la mairie, c’est le domicile du maire. Monavon s’en plaint. Il doit être à la fois, écrit-il, « maire, adjoint, secrétaire et presque garde champêtre ». Pour payer la maison, il propose de vendre des terrains de la commune. Tollé. Les habitants du vieux village refusent. Villeurbanne se coupe en deux, et le maire y perd son écharpe. Mais l’idée fera son chemin.

{@blum} Vous débouchez sur une grande place : la place Jules-Grandclément. Il y a un peu plus d’un siècle, vous auriez trouvé ici des cafés, des épiceries, un tonnelier, un marchand de graines, un bourrelier, qui fabrique les harnais des chevaux. Et plusieurs fois par semaine, un marché de légumes. Tournez à droite, et avancez jusqu’à l’immeuble ancien qui ferme la place de ce côté. Il date de la fin du dix-neuvième siècle. Une banque s’y installe très tôt : le Crédit Lyonnais, fondé à Lyon par le fils d’un marchand de soie.

{@arrivee}{arrêt} Arrêtez-vous devant cet immeuble. La partie qui suit raconte la rafle du premier mars 1943. Si vous préférez ne pas l’entendre, passez maintenant au troisième enregistrement, celui du retour : il commence ici même, sur la place.`,
  tour: `## La rafle du 1er mars 1943

{@arrivee-sur-place} Regardez la façade de l’immeuble, à l’angle du boulevard Eugène-Réguillon. Cherchez une plaque. ${PAUSE}

Ici, à l’angle de la place, il y avait un café : le café Jacob. Un grand café, avec des salles de billard au-dessus de la salle.

Nous sommes le lundi premier mars 1943. La France est occupée par l’armée allemande. Au petit matin, le quartier est bouclé par des soldats allemands et par la Gestapo, la police politique nazie. Toutes les maisons sont visitées. Les hommes sont arrêtés chez eux, ou dans la rue. Le plus jeune a dix-sept ans. On les amène ici, au café Jacob. Ils sont environ trois cents. On contrôle leurs papiers. Certains sont relâchés. Les autres sont conduits dans la cour de l’école que vous avez longée, l’Immaculée-Conception. Quelques-uns réussissent à s’en échapper. Puis c’est la gare, la petite gare aux tuiles rouges. Un train les emporte.

Pourquoi eux ? Pour rien. C’est une opération de représailles. Dans la région de Lyon, la Résistance multiplie les attentats contre l’occupant, et les Allemands veulent punir la population. Le maire de l’époque, nommé par le régime de Vichy, l’écrit lui-même un mois plus tard. Je cite sa lettre : « quatre-vingts pour cent des personnes arrêtées sont honorablement connues à Villeurbanne, et les vrais coupables courent encore ».

Plus de cent trente hommes sont déportés. D’abord vers un camp à Compiègne, au nord de Paris. Puis, pour la plupart, vers le camp de concentration de Mauthausen, en Autriche, l’un des plus durs de tous. Les chiffres varient un peu d’un historien à l’autre. Mais à peu près un homme sur deux n’est pas revenu.

À Villeurbanne, un homme organise l’aide aux familles des déportés : Francis Chirat, militant de la Jeunesse ouvrière chrétienne, et résistant. L’année suivante, il est arrêté à son tour, et exécuté à Lyon, place Bellecour. Une rue toute proche porte son nom.

Cette plaque est là pour que la ville n’oublie pas ces hommes.

Quand vous êtes prêt, lancez l’enregistrement du retour.`,
  anecdotes: `## Place Jules-Grandclément

{@place-depart}{arrêt} Vous êtes place Jules-Grandclément, devant l’immeuble de l’ancien café Jacob. Cette place a porté beaucoup de noms. Place du Plâtre, d’abord. Puis place Dauphine, place de la Mairie, place de l’Hôtel-des-Postes. Chaque nom raconte une époque. Le dernier raconte un homme.

{@place-nord}{reprise} Repartez. Longez la place en la gardant sur votre gauche, vers la grande rue qui s’ouvre à l’autre bout.

Jules Grandclément naît dans les montagnes du Jura, dans un hameau de deux ou trois fermes. Son père est agriculteur. Lui devient médecin, et il s’installe ici même, sur cette place, à la fin du dix-neuvième siècle. Villeurbanne est alors une ville d’ouvriers et d’employés modestes. Il les soigne. On l’appelle « le médecin des pauvres ».

{@statue} Sur cette place se dresse toujours un monument à sa mémoire. En haut, son buste. En dessous, une famille d’ouvriers qui lui offre des fleurs.

Le médecin entre en politique. En 1908, il est élu maire. Un maire socialiste. Cinq jours après son élection, il se bat déjà pour faire baisser les impôts des plus modestes. Il va jusqu’à Paris, voir le ministre des Finances.

{@poste} Regardez maintenant le grand bâtiment aux hauts toits d’ardoise, avec ses deux ailes. Aujourd’hui, c’est la poste. Levez les yeux vers le fronton. Une pendule, et un blason. Sur ce blason, un dauphin, parce que Villeurbanne appartenait au Dauphiné. Et un lion, parce qu’elle a rejoint le département du Rhône. C’est le blason de la ville. Car ce bâtiment était la mairie. ${PAUSE}

On l’inaugure en 1904, en présence d’un ministre. Un vrai petit château. Il fait face à l’église : la République d’un côté, la religion de l’autre. Sur sa façade, on lisait « Liberté, Égalité, Fraternité ». Trente ans plus tard, la ville a tellement grandi que la mairie déménage aux Gratte-Ciel. La poste prend sa place, et la devise est remplacée par trois autres mots : « Télégraphe, Poste, Téléphone ».

Regardez encore la façade. Autrefois, trois cloches accompagnaient la pendule. Elles ont été retirées. Et sur le balcon du premier étage, on lisait « Hôtel de ville ». L’inscription a disparu.

Quand on construit cette mairie, Villeurbanne compte près de trente mille habitants. C’est la deuxième ville du département. Et Lyon, sa grande voisine, menace de l’avaler. Il s’en faut d’un cheveu. Ce château municipal, c’est aussi une façon de dire : nous sommes une ville.

## Cours Tolstoï

{@tolstoi} Continuez tout droit. Vous êtes sur une grande rue droite : le cours Tolstoï. Vous le suivez encore cinq minutes.

Imaginez, sur cette chaussée, des rails et des chevaux. En 1881, la première ligne de tramway de Villeurbanne arrive ici. Elle vient du centre de Lyon, du quartier des Cordeliers. Les voitures sont tirées par des chevaux. Elles ont un étage à l’air libre, que l’on appelle l’impériale. Et elles sont peintes en jaune. Les Villeurbannais disent : le tramway jaune. Son terminus se trouvait au bout du cours, là où vous venez de passer, à l’entrée de la place. Il y avait un petit square, et le kiosque des contrôleurs.

Qui prend ce tramway ? Des ouvriers, surtout. Car ce cours, tracé une cinquantaine d’années plus tôt, relie Lyon à une ville d’usines. Les chevaux disparaissent avant 1900, remplacés par l’électricité. Puis les tramways disparaissent à leur tour, remplacés par des autobus. Et aujourd’hui, le tramway revient à Villeurbanne.

{@tolstoi-2} Mais pourquoi ce nom ? Léon Tolstoï est un romancier russe. Jusqu’en 1910, cette rue s’appelle le cours Lafayette prolongé : elle prolonge une grande rue de Lyon. En novembre de cette année-là, l’écrivain meurt, dans son pays. Un mois plus tard, le conseil municipal de Villeurbanne donne son nom au cours. Le maire, à ce moment-là, c’est Jules Grandclément. Aucun document que nous avons lu ne dit pourquoi ce choix. Nous savons seulement que les deux dates se suivent de près.

Revenons à notre médecin. Quand il devient maire, sur trente conseillers municipaux, vingt-six votent pour lui. Que fait-il ? De tout. Une aide pour les vieillards. Des tickets à prix réduit pour les ouvriers, dans les transports en commun. Des soupes populaires pour les grévistes. Des rues éclairées à l’électricité, des égouts, des façades blanchies. Il fait aussi supprimer la vieille enceinte militaire, qui étouffait la ville.

{@tolstoi-3} Puis arrive la Première Guerre mondiale. Grandclément est mobilisé comme médecin militaire. Il quitte Villeurbanne pendant quatre ans et demi. Quand il revient, il reprend sa place de maire. Mais la guerre l’a changé. Il était parti socialiste. Il revient communiste. En plein conseil municipal, il réclame, je cite, « l’émancipation du prolétariat du monde entier ».

Ses anciens amis socialistes ne le lui pardonnent pas. Ils démissionnent en masse du conseil municipal. Le maire doit rendre son écharpe. De nouvelles élections ont lieu, et il les perd. Cette année-là, un autre jeune médecin entre au conseil municipal : Lazare Goujon. Deux ans plus tard, c’est lui le maire. Et c’est lui qui emmènera la mairie aux Gratte-Ciel.

{@tolstoi-4} Jules Grandclément meurt d’une crise cardiaque, dans sa maison de Villeurbanne, à soixante-six ans. Le journal communiste de la région compte vingt-cinq mille personnes derrière son cercueil. Il écrit en gros titre : « L’Internationale salue la levée du corps ». Trois mois plus tard, la place reçoit son nom. Elle ne le garde pas longtemps. Sous l’occupation allemande, les autorités nommées par le régime de Vichy le lui retirent. Elle le retrouve à la Libération.

{@rize} Vous croisez une petite rue au nom d’eau : la petite rue de la Rize. La Rize est une rivière. Votre quartier est bâti sur un plateau, qui la domine. Son eau est d’une grande qualité. Elle attire des tanneurs, puis des teinturiers. L’année du chemin de fer, les grandes teintureries Gillet s’installent en contrebas. Et au début du vingtième siècle, une filature demande à construire dans cette petite rue. Toutes ces usines ont fermé. Les teintureries Gillet, en 1968.

Guettez maintenant les plaques de rue, sur votre gauche. Vous cherchez la rue Antonin-Perrin.

## Rue Antonin-Perrin

{@perrin} Tournez à gauche, dans la rue Antonin-Perrin. Vous allez la suivre jusqu’au bout, pendant neuf minutes.

Cette rue est un très vieux chemin. Sur un plan de la ville dessiné avant le chemin de fer, il porte déjà un nom : le chemin de la Reconnaissance. Reconnaissance envers qui ? Nous ne l’avons pas trouvé. Peu à peu, le chemin devient une rue. On l’élargit. On y construit un aqueduc, pour l’eau. Dans les années 1920, on le goudronne, et on lui donne des trottoirs.

{@ecole-perrin} Sur votre droite, une école. Regardez sa façade. La devise de la République y est peinte, et pas qu’une fois : « Liberté, Égalité, Fraternité ». ${PAUSE}

Cette école raconte un combat. À la fin du dix-neuvième siècle, Villeurbanne grandit à toute vitesse : onze mille habitants l’année du chemin de fer, près de dix-huit mille dix ans plus tard. Il faut des écoles. Et la municipalité les veut laïques. Ce sont les années des grandes lois sur l’école primaire, celles de Jules Ferry. Le maire de Villeurbanne les soutient. Pendant vingt ans, elle refuse toute aide aux écoles tenues par des religieux, comme celle que vous avez longée à l’aller. Elle construit les siennes, quartier par quartier. Pour les garçons d’abord. Pour les filles, l’effort vient plus tard.

Et Antonin Perrin ? C’est un élu : conseiller municipal de Villeurbanne, et conseiller général du Rhône. Il s’engage pour les enfants que l’école oublie. Villeurbanne accueille déjà, depuis les années 1880, une école pour les enfants sourds, fondée par de riches donateurs. Grâce à Antonin Perrin, une école publique ouvre en 1912 pour les enfants handicapés. Douze ans plus tard, le chemin de la Reconnaissance devient la rue Antonin-Perrin.

{@hauy} Vous croisez, sur votre droite, la rue Valentin-Haüy. Au bout de cette rue se trouve Le Rize. C’est la maison des archives de Villeurbanne, installée dans un ancien bâtiment d’archives d’une banque, le Crédit Lyonnais. On y garde les registres du conseil municipal, les vieux plans, les cartes postales. Presque tout ce que je vous raconte depuis le départ vient de là.

Si vous y allez un autre jour, cherchez devant le bâtiment un buis. Pas un buisson : un arbre. On dit que c’est le plus vieil arbre de Villeurbanne. En 2019, un orage lui a arraché la moitié de ses branches. Il est toujours là, et la grille du Rize fait un détour pour le contourner.

{@perrin-2} Continuez tout droit. Ce jour de décembre où la rue reçoit le nom d’Antonin Perrin, le conseil municipal en rebaptise plusieurs autres. Le chemin de la Rize devient la rue Louis-Braille. Et un peu plus loin sur votre route, le boulevard des Amoureux perd son joli nom. Vous verrez bientôt ce qu’il est devenu.

{@jaures} Vous arrivez à un grand carrefour. Traversez prudemment, au passage piéton, et continuez en face, toujours dans la rue Antonin-Perrin. La rue que vous coupez, c’est la rue Jean-Jaurès. Autrefois, c’était la grande route de Lyon à Crémieu. C’est elle qui fait naître le quartier, il y a trois cents ans, avec ses voyageurs et son commerce. Elle a longtemps porté le nom du quartier : le chemin des Maisons-Neuves. Elle devient la rue Jean-Jaurès pendant la Première Guerre mondiale. Sous l’Occupation, comme la place, elle perd son nom. Comme la place, elle le retrouve à la Libération.

{@albrecht} Tout près d’ici, sur votre droite, se trouve une grande maison bourgeoise, entourée d’un parc : la maison Berty-Albrecht. Elle a presque deux cents ans. Au dix-neuvième siècle, elle appartient à un agent de change lyonnais, monsieur Morel, et les habitants l’appellent le château Morel.

Pendant la Seconde Guerre mondiale, une femme y travaille : Berty Albrecht. En secret, elle anime avec Henri Frenay un grand mouvement de résistance, le mouvement Combat. Elle est arrêtée par la Gestapo. Elle meurt en prison, à Fresnes, près de Paris.

Après la guerre, la Ville achète la maison. Elle en fait une maison pour tous, ouverte aux associations, et elle lui donne le nom de la résistante. Ce jour-là, la cérémonie est présidée par Danielle Mitterrand, dont la famille était amie de Berty Albrecht, et par son mari, François Mitterrand.

{@clinique} Sur votre gauche maintenant, un grand bâtiment surmonté d’une croix. Ce n’est pas une église. C’est la clinique Notre-Dame. ${PAUSE}

Son histoire commence avant le chemin de fer. Des religieuses achètent ici une propriété, en pleine campagne. À leur tête, une femme, mère Angélique. Elles viennent de Lyon, de la colline de Fourvière. Elles soignent déjà des malades à l’hôpital psychiatrique de Bron, la commune voisine. Dans leur maison de Villeurbanne, elles accueillent des femmes que l’on appelle alors des « aliénées ». Les demandes affluent. La maison de santé grandit, pavillon après pavillon. Elle a sa chapelle. Pendant longtemps, un seul médecin y travaille. Le premier grand pavillon s’achève quatre ans après l’ouverture. Les malades s’y installent, et l’on peut alors bâtir la chapelle.

{@clinique-2} Pendant la Première Guerre mondiale, une partie de la clinique devient un hôpital militaire. Pendant la Seconde, les soldats allemands n’y entrent jamais : ils ne veulent pas pénétrer chez les fous. Vers 1960, de nouveaux médicaments changent tout. Des patientes peuvent enfin rentrer dans leur famille. Et la chapelle ? Un jour, il est question de la démolir. Le personnel de la clinique se mobilise, et la chapelle est sauvée.

{@perrin-3} Regardez de l’autre côté de la rue, sur votre droite. Aujourd’hui, des immeubles. Mais autrefois, il y avait là une ferme et un enclos, qui appartenaient à la clinique. Quarante-quatre religieuses vivaient avec les malades. Les fruits, les légumes, le lait, les œufs, les volailles : tout venait d’en face.

Sur votre gauche, vers la fin de la rue, s’étendait une autre propriété, celle d’un Lyonnais nommé Louis. Il l’achète dans les années 1830 à un négociant des Brotteaux, un quartier de Lyon. Puis elle passe à ses deux fils. Deux frères. Gardez-les en tête : vous allez les retrouver dans un instant.

{@perrin-4} Cette rue a longtemps été bordée de petites maisons basses, avec des jardins. Des maisons d’artisans. L’une d’elles appartenait à un maçon, Léonet Martin. Il l’avait construite lui-même, en pisé, c’est-à-dire en terre tassée, et en mâchefer, un résidu de charbon brûlé. L’atelier en bas, le logement à l’étage, et son nom gravé au-dessus du portail. Plus tard, la maison est divisée en appartements, et un plombier s’installe dans l’atelier. Elle a été démolie en mars 2020, avec une quinzaine de maisons voisines. Ici, tout près du tramway et de Lyon, les terrains valent cher. Les petites maisons n’ont pas résisté.

Les usines non plus. À partir des années 1970, elles ferment les unes après les autres. Les bureaux remplacent les ateliers, et ils s’installent ailleurs : à la Part-Dieu, à Lyon, devenue le deuxième quartier d’affaires de France. Ici, il reste une ancienne zone industrielle de quarante-cinq hectares, que la ville réaménage peu à peu. Une habitante, qui y a grandi, l’a racontée aux archives de la ville, pour qu’il en reste une trace.

{@balzac} Vous croisez un boulevard : le boulevard Honoré-de-Balzac. Le voilà, l’ancien boulevard des Amoureux. Un grand romancier a remplacé les amoureux.

{@rails-retour} Juste après, vous retrouvez les rails du tramway. Là encore, pas de feu : regardez des deux côtés avant de traverser. Puis tournez à gauche, dans la rue George-Sand.

## Rue George-Sand, le retour

{@george-sand-retour} Vous voici revenu dans la rue George-Sand, par son autre bout. Suivez-la jusqu’au numéro 30. Les rails sont de nouveau sur votre gauche. D’un côté, le tramway file vers la gare de la Part-Dieu. De l’autre, vers la banlieue est. Vingt mille passagers par jour, sur le chemin de l’ancien train de marchandises. Près de la gare, les voies abandonnées étaient devenues une friche. Les plantes sauvages s’y étaient installées toutes seules. On en a fait un jardin public, en gardant une partie de cette végétation.

Balzac d’un côté des rails, George Sand de l’autre. Deux romanciers du même siècle, face à face. Villeurbanne a mis quatre-vingts ans à donner une voisine à Balzac. George Sand a beaucoup écrit. L’année de ses deux cents ans, plus de quatre-vingt-dix de ses romans sont réédités en livres de poche. Elle a aussi écrit des textes politiques : cette année-là, on en lit à l’Assemblée nationale.

{@fraternite} Vous croisez la rue de la Fraternité. Vous souvenez-vous de la rue de la Solidarité, à l’aller ? Voici sa cousine. Et vous souvenez-vous des deux fils de monsieur Louis ? Pendant plus d’un siècle, cette rue s’est appelée la rue des Deux-Frères. On l’éclaire au gaz deux ans avant l’arrivée du train. Les deux frères, c’étaient eux. Les Deux-Frères sont devenus la Fraternité. Le nom a changé, pas tout à fait l’idée.

Les habitants de cette rue tenaient à elle. Sept ans après l’arrivée du chemin de fer, ils protestent : la voie ferrée leur coupe la rue. Ils signent une pétition. L’affaire va jusqu’au tribunal. Regardez sur votre gauche : les rails sont toujours là. Et cette rue de la Fraternité est restée une voie privée jusqu’en 2012.

{@fourniere} La rue suivante, c’est la rue Eugène-Fournière. Elle aussi vient de la famille Louis. Elle s’appelait la rue Louis, et la famille l’avait donnée gratuitement à la commune. Peu avant la Première Guerre mondiale, on y installe une fontaine publique.

Qui est Eugène Fournière ? Un Parisien, qui a grandi en Lorraine. Il donne des conférences à l’École polytechnique, il écrit dans les journaux. C’est un député socialiste, élu dans l’Aisne, au nord de la France, à la fin du dix-neuvième siècle. Il dirige une revue, la Revue socialiste. Il défend la paix, et l’école laïque. Il n’est député que quatre ans : à l’élection suivante, il est battu. Il meurt en janvier 1914. Deux mois plus tard, le conseil municipal de Villeurbanne donne son nom à la rue Louis.

Dans cette rue Eugène-Fournière, un serrurier tenait un atelier d’une dizaine d’ouvriers. Il s’appelait Victor Meffre. Il s’était fait construire une belle maison, près de la place, avec ses initiales dans le fer forgé d’une fenêtre. L’architecte était un Villeurbannais, Auguste Hamm, qui a aussi dessiné des bâtiments pour la commune. Encore un atelier, encore un artisan : c’est tout le quartier d’autrefois.

{@fin} Vous arrivez au numéro 30. Vous avez fait le tour de l’ancien cœur de Villeurbanne. Un train devenu tramway. Une mairie devenue poste. Une place qui a porté six noms, et qui n’oublie pas un matin de mars. Et tout autour, des plaques de rue qui gardent la mémoire de ceux qui ont vécu ici : un médecin des pauvres, deux frères, des religieuses, un maçon. La prochaine fois que vous passerez devant une plaque, levez les yeux.`,
};

// Coordonnées prises sur le tracé contrôlé (route-aller.json, route-retour.json), à la distance
// indiquée par controle-trace.md ; bâtiments : position OpenStreetMap ou Base Adresse Nationale.
// Contrôle : node scripts/walks/mise-en-espace.mjs villeurbanne-grandclement
export const anchors = {
  depart: { label: "30 rue George-Sand", lat: 45.755316, lng: 4.888702 },
  "rue-george-sand": { label: "Rue George-Sand", lat: 45.755316, lng: 4.888702 },
  solidarite: { label: "Croisement de la rue de la Solidarité", lat: 45.75535, lng: 4.888955 },
  amitie: { label: "Croisement de la rue de l’Amitié", lat: 45.755473, lng: 4.889969 },
  kruger: { label: "Carrefour de l’avenue Paul-Krüger", lat: 45.755606, lng: 4.891045 },
  "rails-vue": { label: "Rue George-Sand, le long des rails, après la rue de l’Amitié", lat: 45.755503, lng: 4.890219 },
  avenue: { label: "Coin de la rue George-Sand et de l’avenue Général-Leclerc", lat: 45.755637, lng: 4.89127 },
  gare: { label: "Avenue Général-Leclerc, croisement de la rue Poizat, à hauteur de l’ancienne gare", lat: 45.755969, lng: 4.891261 },
  "avenue-2": { label: "Avenue Général-Leclerc, croisement de la rue Guillotte", lat: 45.756761, lng: 4.891138 },
  "ecole-immaculee": { label: "Avenue Général-Leclerc, à hauteur de l’école de l’Immaculée-Conception", lat: 45.757334, lng: 4.891067 },
  primat: { label: "Avenue Général-Leclerc, croisement de la rue Antoine-Primat", lat: 45.757875, lng: 4.890991 },
  eglise: { label: "Avenue Général-Leclerc, à hauteur de l’église de la Nativité", lat: 45.75876, lng: 4.890883 },
  blum: { label: "Débouché de l’avenue sur la place Jules-Grandclément", lat: 45.759303, lng: 4.890809 },
  arrivee: { label: "Place Jules-Grandclément, devant l’immeuble de l’ancien café Jacob", lat: 45.759638, lng: 4.891053 },
  "arrivee-sur-place": { label: "Plaque de l’ancien café Jacob", lat: 45.759638, lng: 4.891053 },
  "place-depart": { label: "Place Jules-Grandclément, devant l’immeuble de l’ancien café Jacob", lat: 45.759638, lng: 4.891053 },
  "place-nord": { label: "Bord de la place Jules-Grandclément", lat: 45.759718, lng: 4.89101 },
  statue: { label: "Place Jules-Grandclément, à hauteur du monument", lat: 45.759583, lng: 4.889364 },
  poste: { label: "Cours Tolstoï, à hauteur de la poste", lat: 45.75982, lng: 4.8888 },
  tolstoi: { label: "Cours Tolstoï, après la poste", lat: 45.759922, lng: 4.888442 },
  "tolstoi-2": { label: "Cours Tolstoï, vers le numéro 162", lat: 45.760152, lng: 4.887496 },
  "tolstoi-3": { label: "Cours Tolstoï, vers le numéro 154", lat: 45.760418, lng: 4.886544 },
  "tolstoi-4": { label: "Cours Tolstoï, vers le numéro 146", lat: 45.760636, lng: 4.885698 },
  rize: { label: "Croisement de la petite rue de la Rize", lat: 45.760591, lng: 4.885874 },
  perrin: { label: "Coin du cours Tolstoï et de la rue Antonin-Perrin", lat: 45.760841, lng: 4.884828 },
  "ecole-perrin": { label: "Rue Antonin-Perrin, à hauteur de l’école", lat: 45.760091, lng: 4.884924 },
  hauy: { label: "Croisement de la rue Valentin-Haüy", lat: 45.759387, lng: 4.885039 },
  "perrin-2": { label: "Rue Antonin-Perrin, vers le numéro 25", lat: 45.758927, lng: 4.885172 },
  jaures: { label: "Croisement de la rue Jean-Jaurès", lat: 45.758348, lng: 4.885275 },
  albrecht: { label: "Rue Antonin-Perrin, après la rue Jean-Jaurès", lat: 45.758066, lng: 4.885293 },
  clinique: { label: "Rue Antonin-Perrin, à hauteur de la clinique Notre-Dame", lat: 45.757409, lng: 4.885373 },
  "clinique-2": { label: "Rue Antonin-Perrin, vers le numéro 44", lat: 45.756872, lng: 4.885438 },
  "perrin-3": { label: "Rue Antonin-Perrin, vers le numéro 60", lat: 45.756335, lng: 4.885503 },
  "perrin-4": { label: "Rue Antonin-Perrin, vers le numéro 43", lat: 45.755798, lng: 4.885569 },
  balzac: { label: "Croisement du boulevard Honoré-de-Balzac", lat: 45.75505, lng: 4.885675 },
  "rails-retour": { label: "Rue Antonin-Perrin, traversée des rails du tramway", lat: 45.754874, lng: 4.885686 },
  "george-sand-retour": { label: "Coin de la rue Antonin-Perrin et de la rue George-Sand", lat: 45.754671, lng: 4.88575 },
  fraternite: { label: "Croisement de la rue de la Fraternité", lat: 45.754961, lng: 4.886598 },
  fourniere: { label: "Croisement de la rue Eugène-Fournière", lat: 45.75512, lng: 4.887268 },
  fin: { label: "30 rue George-Sand", lat: 45.755316, lng: 4.888702 },
};

// Lieux numérotés sur la carte, dans l'ordre de passage.
export const places = [
  { name: "Départ et retour : 30 rue George-Sand", lat: 45.755316, lng: 4.888702, position: 1 },
  { name: "L’ancienne gare de Villeurbanne", lat: 45.75597, lng: 4.89175, position: 2 },
  { name: "L’école de l’Immaculée-Conception", lat: 45.75773, lng: 4.89068, position: 3 },
  { name: "L’église de la Nativité", lat: 45.75905, lng: 4.89046, position: 4 },
  { name: "Place Jules-Grandclément : la plaque de l’ancien café Jacob", lat: 45.75969, lng: 4.89107, position: 5 },
  { name: "Le monument à Jules Grandclément", lat: 45.75958, lng: 4.88936, position: 6 },
  { name: "L’ancienne mairie, aujourd’hui la poste", lat: 45.75963, lng: 4.88873, position: 7 },
  { name: "Cours Tolstoï : le chemin du tramway jaune", lat: 45.760418, lng: 4.886544, position: 8 },
  { name: "L’école de la rue Antonin-Perrin", lat: 45.76003, lng: 4.88445, position: 9 },
  { name: "La maison Berty-Albrecht", lat: 45.75837, lng: 4.88632, position: 10 },
  { name: "La clinique Notre-Dame", lat: 45.75748, lng: 4.88602, position: 11 },
  { name: "Boulevard Honoré-de-Balzac, ancien boulevard des Amoureux", lat: 45.75505, lng: 4.885675, position: 12 },
];

const VOIES = (rues) => ({
  reference: `Le Rize, archives municipales de Villeurbanne, « Atlas des voies et de leur dénomination », fiches : ${rues}`,
  url: "https://lerizeplus.villeurbanne.fr/atlas/atlas-des-voies-et-de-leur-denomination",
});
const EXPO = (page, chemin) => ({
  reference: `Le Rize+, exposition « Le quartier Grandclément, d’hier à aujourd’hui » (Thérèse Didierlaurent et Le Rize), page « ${page} »`,
  url: `https://lerizeplus.villeurbanne.fr/atlas/carnet-des-memoires/montrer/exposition--le-quartier-grandclement-dhier-a-aujourdhui/${chemin}`,
});
const CARNET = (titre, n) => ({
  reference: `Le Rize+, Carnet des mémoires (inventaire participatif), fiche « ${titre} »`,
  url: `https://lerizeplus.villeurbanne.fr/atlas/carnet-des-memoires/rechercher-un-patrimoine?detail=${n}`,
});
const GARE = {
  reference: "Bibliothèque municipale de Lyon, Guichet du savoir, « Je cherche de la documentation sur la gare de Villeurbanne » (réponse citant la notice du Rize « La gare de Villeurbanne, témoin de l’histoire ferroviaire »)",
  url: "https://www.guichetdusavoir.org/question/voir/139335",
};
const RAFLE = {
  reference: "Le Rize+, ressources pédagogiques, « Représailles » (d’après le dossier 5H24 des archives municipales)",
  url: "https://lerizeplus.villeurbanne.fr/decouvertes/ressources-pedagogiques/villeurbanne-en-histoire/le-temps-des-guerres/la-seconde-guerre-mondiale/represailles",
};
const GRANDCLEMENT = {
  reference: "Viva, magazine de la Ville de Villeurbanne, rubrique Histoire, « Jules Grandclément » (2022)",
  url: "https://viva.villeurbanne.fr/histoire/2022/jules-grandclement",
};
const TRAMWAY = {
  reference: "Le Rize, « Un tramway peut en cacher un autre »",
  url: "https://lerize.villeurbanne.fr/vie-du-rize/actualite/notre-patrimoine-commun/un-tramway-peut-en-cacher-un-autre/",
};
const ECOLES = {
  reference: "Le Rize+, ressources pédagogiques, « Les écoles à Villeurbanne »",
  url: "https://lerizeplus.villeurbanne.fr/decouvertes/ressources-pedagogiques/villeurbanne-en-histoire/vivre-a-villeurbanne/les-ecoles-a-villeurbanne",
};

export const accessedOn = "2026-11-16";

export const sources = [
  { claim: "Adresse de départ (30 rue George Sand, 69100 Villeurbanne : la base ne connaît pas d’avenue George Sand), sens de la numérotation, adresses le long du trajet.", reference: "Base Adresse Nationale", url: "https://adresse.data.gouv.fr/", license: "Licence Ouverte 2.0" },
  { claim: "Tracé, longueurs, temps de marche, rues suivies et croisées, traversées des rails du tramway T3 ; position de l’ancienne gare, des écoles, de l’église, de la poste, du monument, de la clinique.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org/copyright", license: "ODbL" },
  { claim: "Rue George-Sand : nom donné par le conseil municipal le 2 juillet 2004 à une voie nouvelle. Rue de la Solidarité : ancienne portion sud de la rue Aynès, nommée le 3 décembre 1979, le même jour que la rue de la Fraternité, ancienne portion sud de la rue des Deux-Frères.", ...VOIES("rue George-Sand, rue de la Solidarité, rue de la Fraternité, rue Aynès") },
  { claim: "Bicentenaire de la naissance de George Sand en 2004, « année George Sand » ; hommage national le 3 juillet 2004 sur le domaine de Nohant, sa maison familiale, où elle est enterrée ; femme de lettres, plus de quatre-vingt-dix romans.", reference: "Sénat, question écrite n° 04825 de M. Serge Mathieu et réponse du ministère de la Culture et de la Communication (2004)", url: "https://www.senat.fr/questions/base/2002/qSEQ021204825.html" },
  { claim: "Chemin de fer de l’Est de Lyon : mise en service le 23 octobre 1881, 72 km de Lyon à Saint-Genix-sur-Guiers, 16 gares, dernier tronçon vers Chambéry jamais réalisé ; ligne surtout de marchandises (un million de tonnes en 1931 ; ciment, câbles, bois, charbon, métaux) ; fin du transport des voyageurs fin 1947 ; pendant la Seconde Guerre mondiale, ligne peu surveillée par l’occupant, approvisionnement des Lyonnais et ravitaillement des maquis de Savoie et du Bas-Dauphiné ; gare type (corps central de deux étages, deux ailes, tuiles rouges, auvent) ; zone faiblement urbanisée au XIXe siècle, puis terrains industriels ; promenade de la gare sur les anciennes emprises ferroviaires (2013) ; tournage de « Lucie Aubrac » de Claude Berri (1997).", ...GARE },
  { claim: "Tramway T3 en 2006, sur l’ancien tracé du chemin de fer de l’Est ; première ligne de tramway villeurbannaise en 1881, des Cordeliers à la place du Plâtre par le cours Lafayette prolongé (cours Tolstoï), fréquentée par les ouvriers, « tramway jaune », voitures à impériale, traction animale ; terminus au bout du cours à l’arrivée sur la place, square et kiosque des contrôleurs ; tramways électriques à partir de 1894, chevaux abandonnés trois ans plus tard ; remplacement par des autobus et trolleybus dans les années 1930 ; retour du tramway.", ...TRAMWAY },
  { claim: "Grue en fonte d’une dizaine de mètres, modèle de 6 tonnes daté de 1912, fonderie Saint-Pavin au Mans ; déchargement des marchandises ; conservée en bordure du parking de la gare.", ...CARNET("Une grue en fonte, à proximité de l’ancienne ligne de chemin de fer de l’est de Lyon", 2792) },
  { claim: "Avenue Général-Leclerc : rue de Vénissieux, puis rue de la Gare (28 juillet 1885), puis avenue Général-Leclerc (28 février 1949).", ...VOIES("avenue Général-Leclerc") },
  { claim: "École de l’Immaculée-Conception : pensionnat fondé en 1846 par des religieuses grenobloises pour les jeunes filles « de ce grand village de Villeurbanne, à l’extrémité du diocèse » ; Villeurbanne rattachée au diocèse de Grenoble jusqu’en 1955 ; hôpital pour soldats blessés pendant la Première Guerre mondiale, plus d’un millier de personnes en deux ans ; plus de 2 000 élèves aujourd’hui. Église de la Nativité : 1835-1836, petites maisons d’ouvriers et de maraîchers. Café Jacob (années 1920 à 1975, salles de billard à l’entresol) ; immeuble de la fin du XIXe siècle, agence du Crédit Lyonnais ; hommes regroupés pour un contrôle d’identité, emmenés dans la cour de l’école (allée des marronniers), d’où quelques-uns s’échappent, puis à la gare ; plaque sur l’immeuble.", ...EXPO("Du 59 au 74, place Jules-Grandclément", "du-59-au-74") },
  { claim: "Blason de Villeurbanne créé en 1888 : le dauphin pour l’appartenance au Dauphiné, le lion pour le rattachement au département du Rhône en 1852, par décision de Napoléon III. Ancienne mairie : construite à partir de 1901, inaugurée en février 1904 en présence du ministre Georges Trouillot ; mairie jusqu’en 1933-1934 ; corps central et deux ailes, hauts toits mansardés en ardoise, fronton avec pendule et blason ; face à l’église de la Nativité, pouvoir politique face au pouvoir religieux ; « Télégraphe-Poste-Téléphone » à la place de « Liberté-Égalité-Fraternité ». Quartier des Maisons-Neuves : 1 800 habitants au début du XIXe siècle, contre 1 500 aux Charpennes et 200 à Cusset.", ...CARNET("Ancienne mairie de Villeurbanne, actuellement occupée par La Poste", 2765) },
  { claim: "Rafle du 1er mars 1943 : quartier quadrillé au petit matin par la Gestapo, des SS et des collaborateurs ; toutes les maisons visitées ; hommes de 17 à 52 ans arrêtés à domicile ou dans la rue, contrôlés au café Jacob ; 136 hommes rassemblés à la gare, départ pour Compiègne puis le camp de Mauthausen ; 63 reviennent, 15 meurent dans les mois suivants ; opération de représailles ; lettre du maire Paul Chabert, nommé par Vichy, du 3 avril 1943 (« 80 % des personnes arrêtées sont honorablement connues à Villeurbanne et les vrais coupables courent encore ») ; comité d’entraide dirigé par Francis Chirat, militant de la Jeunesse ouvrière chrétienne, résistant, exécuté par la Gestapo place Bellecour en juillet 1944.", ...RAFLE },
  { claim: "Rafle du lundi 1er mars 1943 : armée allemande, Feldgendarmerie, Gestapo ; environ 300 personnes interrogées au café Jacob, 180 désignées ; 139 transférées dans les camps, 74 revenues (recherches de Hubert Jannon, auteur de « Villeurbanne, la rafle du 1er mars 1943 ») ; monument des déportés, 3 rue Léon-Blum.", reference: "Viva, magazine de la Ville de Villeurbanne, « Hubert Jannon et la rafle de Villeurbanne » (2023)", url: "https://viva.villeurbanne.fr/l-essentiel/2023/fevrier/hubert-jannon-et-la-rafle-de-villeurbanne" },
  { claim: "Camp de concentration de Mauthausen : ouvert en août 1938 en Autriche annexée ; conditions de détention parmi les plus dures de tout le système concentrationnaire.", reference: "Mémorial de Mauthausen, « Le camp de concentration de Mauthausen 1938-1945 »", url: "https://www.mauthausen-memorial.org/fr/Histoire/Le-camp-de-concentration-de-Mauthausen-1938-1945" },
  { claim: "Rue Francis-Chirat : ancienne rue de la Mairie, nommée le 26 avril 1946. Place Jules-Grandclément : place du Plâtre, place Dauphine (1827), place de la Mairie, place de l’Hôtel-des-Postes (1934), place Docteur-Grandclément (30 juin 1935) ; nom retiré le 12 novembre 1940 par la délégation spéciale, repris le 12 décembre 1944.", ...VOIES("rue Francis-Chirat, place Jules-Grandclément") },
  { claim: "Jules Grandclément : né aux Bouchoux (Jura) le 14 novembre 1868, dans un hameau de deux ou trois fermes, père agriculteur ; médecin installé au 21 place de la Mairie dans les années 1890 ; Villeurbanne peuplée d’ouvriers et d’employés modestes ; élu maire le 17 mai 1908 ; dégrèvement d’impôts pour les bas revenus cinq jours après, démarche auprès du ministre des Finances ; assistance aux vieillards, tickets ouvriers pour les transports en commun, soupes populaires aux grévistes, électrification des rues, égouts, blanchiment des façades ; mobilisé comme médecin militaire pendant quatre ans et demi ; communiste en 1920, « l’émancipation du prolétariat du monde entier » ; démission en masse des socialistes en 1922, élections perdues ; Lazare Goujon conseiller en 1922, maire deux ans plus tard ; mort d’une crise cardiaque le 15 mars 1935 à 66 ans ; « 25 000 travailleurs » à ses funérailles d’après La Voix du Peuple ; monument : buste et famille ouvrière offrant des fleurs.", ...GRANDCLEMENT },
  { claim: "« Le médecin des pauvres » ; maison Berty-Albrecht : maison bourgeoise des années 1830, « château Morel » ; Berty Albrecht y arrive en avril 1941, anime le mouvement de résistance Combat avec Henri Frenay ; arrêtée par la Gestapo, morte à la prison de Fresnes ; maison revendue à la Ville en 1946 ; maison pour tous en 1977, baptisée Berty-Albrecht en 1980.", ...EXPO("Du 06 au 35, place Jules-Grandclément", "du-06-au-35") },
  { claim: "Départ de la mairie pour les Gratte-Ciel en 1934, sous le mandat de Lazare Goujon.", reference: "Viva, magazine de la Ville de Villeurbanne, rubrique Histoire, « De Cusset aux Gratte-Ciel, la mairie vagabonde » (2020)", url: "https://viva.villeurbanne.fr/histoire/2020/de-cusset-aux-gratte-ciel-la-mairie-vagabonde" },
  { claim: "Cours Tolstoï : « cours Lafayette prolongé » jusqu’à la délibération du 23 décembre 1910.", ...VOIES("cours Tolstoï") },
  { claim: "Cours Tolstoï tracé vers 1830, lien entre Lyon et Villeurbanne, ville industrielle.", reference: "Le Rize, agenda, balade urbaine « Le cours Tolstoï : on revitalise ! »", url: "https://lerize.villeurbanne.fr/agenda/cours-tolstoi-on-revitalise/" },
  { claim: "Léon Tolstoï : romancier et auteur dramatique russe, né le 9 septembre 1828 à Iasnaïa Poliana, mort le 20 novembre 1910 à Astapovo (Russie).", reference: "Bibliothèque nationale de France, notice de personne « Tolstoj, Lev Nikolaevič (1828-1910) »", url: "https://catalogue.bnf.fr/ark:/12148/cb11926775j" },
  { claim: "Rue Antonin-Perrin : « chemin de la Reconnaissance », attesté sur le plan de 1843 ; renommée le 12 décembre 1924, le même jour que le chemin de la Rize (rue Louis-Braille) et le boulevard des Amoureux (boulevard Honoré-de-Balzac). Rue Valentin-Haüy : ancienne portion de la rue Louis-Braille, renommée en 1970. Rue Jean-Jaurès : ancienne route de Crémieu.", ...VOIES("rue Antonin-Perrin, rue Louis-Braille, rue Valentin-Haüy, boulevard Honoré-de-Balzac, rue Jean-Jaurès") },
  { claim: "Villeurbanne : 11 000 habitants en 1881, 17 940 en 1891 ; construction de groupes scolaires à Cusset, aux Charpennes et aux Maisons-Neuves ; de 1880 à 1900, les écoles congréganistes se voient refuser toute aide ; Antonin Perrin, conseiller municipal de Villeurbanne et conseiller général : création en 1912 d’une école publique pour les enfants en situation de handicap.", ...ECOLES },
  { claim: "Devise « Liberté, Égalité, Fraternité » peinte plusieurs fois sur la façade de l’école, visible depuis la rue Antonin-Perrin ; grand bâtiment à croix de la clinique Notre-Dame sur la gauche en allant vers les rails, puis accès de service, parking, centre médical, immeuble ; immeubles de l’autre côté de la rue ; traversées des rails aménagées pour les piétons, sans feux.", reference: "Google Street View (images d’août 2026), vérification par l’autrice le 16 novembre 2026", url: "https://www.google.com/maps" },
  { claim: "Le Rize, installé dans les anciennes archives du Crédit Lyonnais (bâtiments les plus anciens de 1903).", ...CARNET("Le buis du Rize", 2772) },
  { claim: "Quartier Grandclément : plateau (« balme viennoise ») dominant la Rize ; essor au XVIIIe siècle au carrefour de la route de Genas et du grand chemin de Lyon à Crémieu ; qualité des eaux de la Rize, tanneurs et teinturiers ; teintureries Gillet à la Perralière, en contrebas, en 1881.", ...EXPO("Le quartier", "le-quartier") },
  { claim: "Fermeture définitive des usines Gillet en 1968.", ...EXPO("Un quartier en évolution", "un-quartier-en-evolution") },
  { claim: "Clinique Notre-Dame : propriété rurale acquise en 1878 par les Sœurs de la Charité du Verbe Incarné, déjà sœurs hospitalières à l’asile de Bron ; malades dites « aliénées » ; maison de santé autorisée en 1886 ; pavillon Saint-Joseph, chapelle ; hôpital de guerre en 1914 ; 44 sœurs logées avec les malades ; fruits, légumes, volailles, œufs et lait fournis par un clos et une ferme situés en face, rue Antonin-Perrin ; pendant la Seconde Guerre mondiale, les occupants ne souhaitent pas pénétrer chez les « fous » ; nouveaux médicaments en 1960 ; chapelle sauvée de la démolition par la mobilisation du personnel.", ...CARNET("Clinique Notre Dame", 2743) },
  { claim: "Propriété Louis : entre la rue Antonin-Perrin, la rue Jean-Jaurès, la route de Genas et l’actuelle rue Eugène-Fournière ; achetée en 1836 par Pierre-François Louis, de Lyon, passée à Jean-Marie et Étienne-Victor Louis, « frères aux Maisons-Neuves » ; rue des Deux-Frères ; rue Louis cédée gratuitement à la commune en 1865, renommée rue Eugène-Fournière par délibération du 6 mars 1914.", ...VOIES("rue des Deux-Frères, rue Eugène-Fournière") },
  { claim: "Maison d’artisan-maçon de la fin du XIXe ou du début du XXe siècle, en mâchefer et pisé, construite par Léonet Martin (nom inscrit au-dessus du portail), atelier au rez-de-chaussée, habitation à l’étage ; détruite début mars 2020 avec une quinzaine de maisons voisines ; témoignage d’une habitante qui y a grandi.", ...CARNET("Maison d’artisan-maçon, construite en mâchefer et pisé", 2788) },
  { claim: "Eugène Fournière : né à Paris le 31 mai 1857, mort le 6 janvier 1914 ; député de l’Aisne de 1898 à 1902 ; directeur de la Revue socialiste ; action pour une politique pacifiste et contre les écoles congréganistes.", reference: "Assemblée nationale, base de données des députés français depuis 1789 (Sycomore), fiche d’Eugène Fournière", url: "https://www2.assemblee-nationale.fr/sycomore/fiche/(num_dept)/3099" },
  { claim: "Maison de Claude Berlie, 8 avenue Paul-Krüger (ancienne rue du Vélodrome) : terrain acquis en 1899 ; industriel bronzier (grilles du Crédit Lyonnais, lustres de la salle Rameau à Lyon), futur député du Rhône ; villa aux mosaïques polychromes à décor floral, jamais habitée par son constructeur.", ...CARNET("Maison de l’ancien industriel et député Claude Berlie", 2760) },
  { claim: "Mairie : en 1828, le maire François-Xavier Monavon (« maire, adjoint, secrétaire et presque garde champêtre ») propose de vendre des terrains communaux pour acheter une maison place Grandclément, tollé de la population, il perd son écharpe en 1830 ; mairie installée dans une maison de maître ayant servi d’usine textile puis de pensionnat (salle des mariages, bureau du maire, école communale) ; hôtel de ville de 1901-1904 quand la ville compte 29 000 habitants, deuxième du Rhône, alors que Lyon menace de l’annexer.", reference: "Viva, magazine de la Ville de Villeurbanne, rubrique Histoire, « De Cusset aux Gratte-Ciel, la mairie vagabonde » (2020)", url: "https://viva.villeurbanne.fr/histoire/2020/de-cusset-aux-gratte-ciel-la-mairie-vagabonde" },
  { claim: "Place Grandclément vers 1900 : cafetiers, épiciers, tonneliers, grainetiers, bourreliers ; marché maraîcher à partir de 1892 ; premier bureau télégraphique de Villeurbanne en 1884 ; Crédit Lyonnais fondé en 1863 par Henri Germain, fils de soyeux lyonnais. Rue des Deux-Frères : pétition de 1888 contre l’interception de la rue par le chemin de fer, action judiciaire. Cours Tolstoï : pavage en 1922, éclairage électrique axial en 1926. Petite rue de la Rize : demande de construction de la Société lyonnaise de cardage et filature en 1908. Rue Antonin-Perrin : aqueduc en 1875, élargissement en 1898, goudronnage en 1925, trottoirs en 1928. Rue Jean-Jaurès : chemin des Maisons-Neuves, renommée en 1917, débaptisée en 1940, rebaptisée en 1944. Avenue Général-Leclerc : élargissement et chaussée pavée en 1930-1931, marché couvert décidé en 1930.", reference: "Le Rize+, exposition « Le quartier Grandclément, d’hier à aujourd’hui » (pages « Le quartier » et « Du 59 au 74 ») et Atlas des voies et de leur dénomination (fiches des rues citées)", url: "https://lerizeplus.villeurbanne.fr/atlas/atlas-des-voies-et-de-leur-denomination" },
  { claim: "Rue des Deux-Frères : éclairage au gaz en 1879. Rue de la Fraternité : voie privée incorporée au domaine public en 2012. Rue Louis (Eugène-Fournière) : borne-fontaine en 1911. Clinique Notre-Dame : mère Angélique Devaux, fondatrice ; pavillon Saint-Joseph achevé en 1890, puis construction de la chapelle. Désindustrialisation à partir des années 1970, activité déplacée à la Part-Dieu, deuxième quartier d’activités tertiaires de France ; ancienne zone industrielle d’environ 45 hectares à réaménager. Ligne T3 et Rhônexpress : 20 000 passagers par jour ; promenade de la gare aménagée sur une friche ferroviaire à la végétation pionnière. Eugène Fournière battu aux élections de 1902.", reference: "Le Rize+ (Atlas des voies ; Carnet des mémoires, fiche « Clinique Notre Dame » ; exposition Grandclément, page « Un quartier en évolution »), Guichet du savoir (gare de Villeurbanne), Assemblée nationale (base Sycomore)", url: "https://lerizeplus.villeurbanne.fr/atlas/carnet-des-memoires/montrer/exposition--le-quartier-grandclement-dhier-a-aujourdhui/un-quartier-en-evolution" },
  { claim: "Atelier de serrurerie de Victor Marius Meffre, rue Eugène-Fournière, une dizaine d’ouvriers (années 1920) ; sa maison de 1927, par l’architecte villeurbannais Auguste Hamm, auteur de bâtiments communaux, monogramme dans le fer forgé d’une baie.", ...EXPO("Deux maisons remarquables", "deux-maisons-remarquables") },
];
