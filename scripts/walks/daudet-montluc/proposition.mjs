// PROPOSITION (pas encore validée) : nouvelle version de la balade Montluc, d'après la marche de
// l'autrice le 26 octobre 2026 (départ 17 h 03, début du retour 17 h 27, arrivée 17 h 43).
// Reprend tout walk.mjs et ne remplace que les textes et quelques repères.
// Contrôle : node scripts/walks/mise-en-espace.mjs daudet-montluc --texte scripts/walks/daudet-montluc/proposition.mjs --mots-par-minute 140
// Une fois validée, ces textes remplacent ceux de walk.mjs et ce fichier est supprimé.

import { walk as actuel, anchors as reperesActuels, sources as sourcesActuelles } from "./walk.mjs";

export { places, accessedOn } from "./walk.mjs";

const PAUSE = "Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute.";
const WP = (title, path, lang = "fr") => ({
  reference: `Wikipédia${lang === "en" ? " (anglais)" : ""}, « ${title} »`,
  url: `https://${lang}.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});

// Retire un paragraphe d'un texte, en vérifiant qu'il y est bien.
function sans(texte, paragraphe) {
  if (!texte.includes(paragraphe)) throw new Error(`Paragraphe introuvable : ${paragraphe.slice(0, 50)}`);
  return texte.replace(`${paragraphe}\n\n`, "");
}
function remplace(texte, avant, apres) {
  if (!texte.includes(avant)) throw new Error(`Passage introuvable : ${avant.slice(0, 50)}`);
  return texte.replace(avant, apres);
}

export const walk = {
  ...actuel,
  intro: `## Rue Alphonse-Daudet

Vous êtes au début de la rue Alphonse-Daudet. Elle est courte : environ 140 mètres. Prenez-la jusqu’au bout, puis tournez dans la rue Rachais.

Cette balade suit un fil simple : presque chaque rue que vous allez prendre porte le nom de quelqu’un. Un écrivain, des hommes politiques, un révolutionnaire italien, un prêtre, un médecin, un général fusillé, une héroïne du Moyen Âge. Et au bout du chemin, une prison où sont passées des milliers de personnes dont les noms, eux, sont restés sur des plaques.

Commençons par celui qui vous accompagne pendant ces premiers pas. Alphonse Daudet naît le 13 mai 1840 à Nîmes. Il meurt le 16 décembre 1897 à Paris. Mais il a aussi été un petit Lyonnais. En 1849, sa famille déménage à Lyon, et le jeune Alphonse entre en sixième au lycée Ampère. Il y vit jusqu’en 1857. En 1855, la faillite des affaires de son père met fin à ses projets de passer le baccalauréat.

De ces années, il tire un roman : « Le Petit Chose », publié en 1868. C’est un roman autobiographique, écrit à la première personne. Le narrateur, Daniel, quitte le Midi avec sa famille après la ruine de son père, pour un « exil à Lyon ». Au collège, un professeur le surnomme « le petit Chose ». Le surnom donnera son titre au livre.

Daudet est surtout connu pour d’autres textes : les « Lettres de mon moulin », publiées en recueil en 1869, et « Tartarin de Tarascon », en 1872.

## Rue Rachais

{@rue-rachais} Vous voici rue Rachais. Vous allez la suivre sur environ 200 mètres. C’est le moment de regarder le quartier que vous traversez : la Guillotière.

Pendant des siècles, la Guillotière n’est pas Lyon. C’est un faubourg, né au Moyen Âge au bout du pont qui franchit le Rhône, sur la route de Chambéry et de l’Italie. Un faubourg de cabaretiers et d’aubergistes, où s’arrêtent les voyageurs. Pendant longtemps, ce pont est le seul passage sur le Rhône : la Guillotière est donc la grande porte d’entrée de Lyon par l’est. Elle est même disputée entre le Lyonnais et le Dauphiné.

D’où vient son nom ? Personne ne le sait vraiment. On a proposé plusieurs explications : l’association des noms de deux aubergistes, Guillot et Thiers ; les clochettes des mulets, appelées « grillets » ; ou encore un lien avec le gui des druides. Aucune n’est prouvée.

Après la Révolution, en 1793, la Guillotière devient une commune à part entière. Elle est d’abord rattachée au département de l’Isère, puis au Rhône à partir de 1796. Il faut attendre le 24 mars 1852 pour qu’elle soit entièrement rattachée à la ville de Lyon. Elle forme alors le 3e arrondissement, qui couvrait aussi les actuels 6e, 7e et 8e.

C’est aussi un quartier d’arrivées successives : des Italiens au XIXe siècle, puis des habitants venus du Maghreb, de Turquie, d’Asie et d’Afrique subsaharienne.

{@musee-moulages} Au bout de la rue Rachais, un grand bâtiment fait le lien avec le cours Gambetta. C’est une ancienne usine de bonneterie, la maison Revel. Depuis 1999, elle abrite le musée des Moulages de l’université Lumière Lyon 2 : environ 2 000 copies en plâtre de sculptures antiques, médiévales et modernes, qui servaient autrefois à enseigner l’histoire de l’art. Après des travaux, le musée a rouvert en mars 2019 avec une entrée directe sur le cours Gambetta.

## Cours Gambetta

{@cours-gambetta} Vous voici sur le cours Gambetta. Vous allez le suivre tout droit sur près de 600 mètres. Ouvrez l’œil : vous marchez sur une frontière. Le cours sépare deux arrondissements : à votre gauche le 3e, à votre droite le 7e.

{@rue-garibaldi} Vous traversez bientôt la rue Garibaldi. Giuseppe Garibaldi naît à Nice le 4 juillet 1807. Il est l’un des pères de l’unité italienne, célèbre pour l’expédition des Mille en 1860. On l’oublie souvent : il s’est aussi battu pour la France, à la tête de l’armée des Vosges en 1870 et 1871, et il a été député français pendant une quinzaine de jours, en février 1871.

Ce grand axe n’a pas toujours existé. Au début du XIXe siècle, on comble peu à peu une partie du pont de la Guillotière : une arche en 1815, six autres en 1833. Sur les terrains ainsi gagnés, on trace en 1840 une avenue, le « cours des Brosses ». À partir de 1854, on décide de la prolonger vers l’est, c’est-à-dire dans la direction où vous marchez. Le chantier est long et coûteux. Il n’atteint la voie ferrée qu’en 1870. En 1876, le cours prend son nom actuel. Dans les années 1880, il est encore prolongé : ce dernier tronçon deviendra le cours Albert-Thomas, que vous prendrez tout à l’heure. Le cours a porté d’autres noms : cours d’Austerlitz, et il a aussi été la route nationale 6.

Léon Gambetta, maintenant. Il naît à Cahors le 2 avril 1838. Le 4 septembre 1870, il proclame le retour de la République depuis l’Hôtel de ville de Paris. Le 7 octobre, alors que Paris est assiégé, Gambetta quitte la capitale en ballon. Il devient président du Conseil, l’équivalent de notre Premier ministre, du 14 novembre 1881 au 30 janvier 1882. Il meurt quelques mois plus tard, le 31 décembre 1882, à Sèvres. Il avait 44 ans. La même année, le 2 juin 1882, était mort Garibaldi, dont vous venez de croiser la rue : deux rues voisines, deux hommes disparus la même année.

{@rue-sardou-aller} Vous croisez maintenant la rue Victorien-Sardou. Victorien Sardou est un auteur de théâtre très célèbre en son temps, élu à l’Académie française. Il écrit plusieurs pièces pour l’actrice Sarah Bernhardt. L’une d’elles, « La Tosca », deviendra l’opéra de Puccini. Une autre, « Thermidor », déclenche une telle polémique à la Comédie-Française que le préfet de police l’interdit, et l’affaire monte jusqu’à la Chambre des députés. À l’époque, une pièce de théâtre pouvait secouer la politique.

{@rue-abbe-boisard} Un peu plus loin, deux rues se font face, de part et d’autre du cours. La première porte le nom de l’abbé Boisard. Louis Boisard était un prêtre. En 1882, à la Guillotière, il fonde des ateliers d’apprentissage : des lieux où les jeunes du quartier apprennent un métier. Il les dirige jusqu’à sa mort, plus de cinquante ans plus tard. Avant de porter son nom, sa rue s’appelait rue de Crémieu.

{@rue-nicolai} En face, c’est la rue Nicolaï. Qui était Nicolaï ? Aucune des sources consultées pour cette balade ne le dit. Une énigme : une plaque, un nom, et pas la moindre trace de son histoire.

Mettez l’audio sur pause, et continuez tout droit. Reprenez l’écoute devant le grand immeuble de la Société des missions africaines, au numéro 150, sur votre droite.

{@missions-africaines}{attendre}{arrêt} Arrêtez-vous un instant. Sur votre droite, au numéro 150, se trouve le siège de la Société des missions africaines. C’est une communauté missionnaire catholique, fondée à Lyon en 1856 par Melchior de Marion-Brésillac. Elle a longtemps abrité un musée africain : il a commencé en 1861 par une simple salle et a fini par réunir plus de 8 000 objets. Le musée a fermé au public le 27 novembre 2017, faute de financement et de visiteurs. Les lieux accueillent aujourd’hui le Carrefour des cultures africaines.

{@square-suzanne-buisson} En face, sur votre gauche, le square Suzanne-Buisson. Retenez ce nom : il nous ramène directement à la prison vers laquelle vous marchez. Suzanne Buisson naît à Paris le 19 septembre 1883. Militante socialiste dès 1905, féministe, elle écrit pendant des années la page des femmes du journal « Le Populaire ». En 1940, elle se réfugie à Lyon et entre dans la Résistance, au sein du mouvement Libération-Sud. Le 1er avril 1944, elle est arrêtée à Lyon. Elle est enfermée à Montluc, au bout de votre chemin, et torturée. Elle ne livre aucun secret. Transférée à Fresnes, puis à Drancy, elle est déportée à Auschwitz le 30 juin 1944. Elle n’en reviendra pas.

{@rue-pierre-robin}{reprise} Repartez. Vous croisez bientôt la rue Pierre-Robin. Pierre Robin était un chirurgien-dentiste parisien, mort en 1950. Il a décrit une malformation de la mâchoire des nouveau-nés, qui porte encore son nom : la « séquence de Pierre Robin ». Il avait compris que, chez ces bébés, la langue pouvait gêner la respiration pendant le sommeil.

## Au-dessus des rails

{@manufacture} Vous passez maintenant au-dessus des voies ferrées. Sur votre droite, ce grand bâtiment aux façades colorées, c’est l’ancienne Manufacture des tabacs. Elle s’élève sur un ancien ouvrage militaire des années 1830, de la même époque que le fort Montluc. Le chantier commence en 1912 ; la guerre l’interrompt, et il faudra vingt ans pour l’achever. À son apogée, la Manufacture produit plus de sept millions de cigarettes par jour, dont les Gauloises. Les ouvriers sortent à midi et à cinq heures du soir. Et les cigarettes partent par la voie ferrée que vous êtes en train de franchir. La production s’arrête en 1987. Aujourd’hui, c’est un campus de l’université Jean-Moulin-Lyon-3 : l’arrêt de bus « Manufacture » vous l’avait annoncé.

## Cours Albert-Thomas

{@cours-albert-thomas} Le cours change de nom : vous êtes maintenant sur le cours Albert-Thomas. Albert Thomas naît le 16 juin 1878. Pendant la Première Guerre mondiale, il est ministre de l’Armement. En 1920, il devient le premier directeur du Bureau international du travail, à Genève, poste qu’il occupe jusqu’à sa mort, le 8 mai 1932.

## Rue du Général-Mouton-Duvernet

{@rue-mouton-duvernet} Tournez à gauche dans la rue du Général-Mouton-Duvernet. Dès le coin de la rue, regardez sur votre droite le mur de la prison : il porte une immense fresque, près de 200 mètres, qui court le long de la petite rue du Dauphiné. Elle a été peinte par la coopérative lyonnaise CitéCréation et inaugurée en avril 1999. Elle rend hommage à Jean Moulin et aux personnes détenues par la Gestapo de Lyon : on y voit le visage de Jean Moulin, des noms de détenus comme René Leynaud et Eugène Pons, et, en fond, un paysage inspiré du « Champ de blé aux corbeaux » de Van Gogh. Elle se termine par deux enfants, comme un message pour les générations futures. ${PAUSE}

Et le général qui a donné son nom à la rue ? Régis Barthélemy Mouton-Duvernet naît au Puy-en-Velay le 3 mai 1770. Soldat de la Révolution puis de l’Empire, il est fait baron en 1808. En 1815, pendant les Cent-Jours, quand Napoléon revient au pouvoir, il est nommé gouverneur de Lyon. Il s’oppose au retour du roi, même après Waterloo. Déclaré traître, il se cache pendant près d’un an, puis se rend. Condamné à mort par un conseil de guerre le 15 juillet 1816, il est fusillé à Lyon le 27 juillet 1816, au chemin des Étroits. Une rue au nom d’un homme condamné par la justice militaire, qui mène à une prison militaire.

Plus loin, au numéro 5 de cette rue, derrière la prison, se trouve le fort Montluc, qui a donné son nom à la prison. Il est construit entre 1831 et 1835 et fait partie de la première ceinture de fortifications de Lyon. Il porte le nom de Blaise de Montluc, maréchal de France. À l’origine, il est entouré d’eau et on y entre par un pont de bois. Ses deux bastions font face à l’ennemi et protègent le faubourg de la Guillotière, celui que vous venez de traverser. À l’intérieur, un bâtiment peut loger jusqu’à 600 hommes. Le fort sert ensuite de caserne, puis accueille une compagnie de CRS de 1949 à 1982. Depuis 2007, c’est un hôtel de police.

## Rue Jeanne-Hachette

{@rue-jeanne-hachette} Tournez à droite : dernière rue, la rue Jeanne-Hachette. Elle porte le nom d’une femme du XVe siècle, Jeanne Laisné. En 1472, Charles le Téméraire, duc de Bourgogne, assiège Beauvais. La ville n’a pas de garnison : ses habitants, hommes et femmes, défendent eux-mêmes les remparts. La tradition raconte que Jeanne frappe d’une hachette un soldat bourguignon qui saute d’une échelle, d’où son surnom. Ce qui est documenté : une lettre du roi Louis XI, en 1474, la nomme et dit qu’elle a pris un étendard bourguignon pendant les assauts.

{@prison} Au numéro 4, vous êtes arrivés : la prison de Montluc.`,
  // Sur place : la troisième plaque (Philippe Rivé) n'existe pas sur place ; FLN expliqué.
  tour: remplace(
    sans(actuel.tour, "Une dernière plaque, plus récente, salue la mémoire de Philippe Rivé, premier directeur du mémorial, mort en 2019."),
    "onze membres du FLN y sont guillotinés",
    "onze membres du FLN, le Front de libération nationale, y sont guillotinés",
  ),
  anecdotes: `## Rue Jeanne-Hachette, puis rue du Général-Mouton-Duvernet

{arrêt} On reprend le même chemin en sens inverse. Cette fois, place aux histoires de ceux qui sont passés derrière ces murs. Avant de partir, retournez-vous une dernière fois vers l’entrée.

Commençons par la fin de l’Occupation, car c’est elle qui explique la plaque des « 950 survivants ». Le 20 août 1944, la police allemande extrait environ 120 détenus de Montluc. On les emmène en deux autocars jusqu’au fort de Côte-Lorette, à Saint-Genis-Laval, au sud de Lyon. Ils y sont abattus par petits groupes, sur ordre de Werner Knab et de Klaus Barbie. La maison où a lieu le massacre est ensuite incendiée, puis dynamitée. Un seul prisonnier, René Wehrlen, parvient à s’échapper. Deux jours plus tard, le cardinal Gerlier, archevêque de Lyon, écrit aux Allemands que ces exécutions sont « indignes d’une civilisation chrétienne ou simplement humaine ».

Il reste alors environ 1 000 prisonniers à Montluc. Pour les protéger, le commissaire de la République Yves Farge fait savoir aux Allemands que toute nouvelle exécution de prisonniers français entraînera celle d’otages allemands détenus par la Résistance. Le soir du 23 août, le préfet remet les clés de la prison à Yves Farge. Le 24, les Allemands quittent les lieux. Montluc est libérée onze jours avant Lyon elle-même, qui ne sera libérée que le 3 septembre 1944.

{@rue-mouton-duvernet-retour}{reprise} Remontez la rue Jeanne-Hachette, puis tournez à gauche dans la rue du Général-Mouton-Duvernet. Voici maintenant l’histoire la plus étonnante : une évasion. André Devigny est un officier résistant, né en 1916 en Haute-Savoie. Le 17 avril 1943, la Gestapo l’arrête à la gare d’Annemasse. Il est enfermé à Montluc, interrogé jusqu’à la mi-mai, et torturé. Il change plusieurs fois de cellule : la 13, puis la 45, puis la 107. Le 20 août 1943, on lui notifie sa condamnation à mort. Le même jour, un nouveau détenu est placé dans sa cellule. Devigny hésite, puis décide de l’emmener avec lui.

Car il prépare son évasion depuis des semaines. Pendant environ trois semaines, avec sa cuillère, il a élargi une planche plus tendre de la porte de sa cellule. Il a fabriqué des cordes avec des bandes de vêtements, sa couverture et le fil de fer du sommier, et deux crochets avec l’armature de sa lanterne. Dans la nuit du 24 au 25 août 1943, trois jours avant la date prévue de son exécution, il s’évade.

Son histoire devient un livre, publié en 1956, puis un film. La même année, Robert Bresson tourne « Un condamné à mort s’est échappé ». Le film reçoit le prix de la mise en scène au Festival de Cannes en 1957. Devigny, lui, devient général et Compagnon de la Libération. Il meurt en 1999.

## Cours Albert-Thomas, puis cours Gambetta

{@cours-albert-thomas-retour} Au bout de la rue, tournez à droite : vous retrouvez le cours Albert-Thomas, puis le cours Gambetta. Voici quatre détenus de Montluc, quatre destins.

Le premier est Jean Moulin. Ancien préfet, il est devenu le représentant du général de Gaulle en zone libre. Le 27 mai 1943, le Conseil national de la Résistance tient sa première séance, à Paris. Moins d’un mois plus tard, le 21 juin 1943, Jean Moulin est arrêté à Caluire, près de Lyon, pendant une réunion chez le docteur Dugoujon. Il est enfermé à Montluc et conduit chaque jour au siège de la Gestapo, avenue Berthelot, où il est interrogé et torturé par Klaus Barbie. Il est ensuite transféré à Paris. Selon les documents officiels, il meurt le 8 juillet 1943 dans le train qui l’emmène vers l’Allemagne, près de Metz. Ses cendres présumées entrent au Panthéon le 19 décembre 1964.

Le deuxième a été arrêté le même jour, dans la même maison : Raymond Aubrac. Lui aussi est enfermé à Montluc, dans la cellule 77. Sa femme, Lucie, est enceinte. Sous un faux nom, elle se présente à Klaus Barbie comme sa fiancée et demande à pouvoir l’épouser en prison. Le 21 octobre 1943, avec des camarades, elle attaque sur l’avenue Berthelot le camion allemand qui transfère des prisonniers. Quatorze résistants s’échappent, dont Raymond. Le couple et leur fils se cachent, puis gagnent Londres en février 1944. Lucie Aubrac a toujours tenu à préciser qu’elle n’avait pas libéré seulement son mari, mais quatorze résistants. Les historiens ont relevé des inexactitudes de détail dans ses récits, sans remettre en cause l’essentiel.

Le troisième est un historien : Marc Bloch. En 1929, il fonde avec Lucien Febvre la revue des « Annales », à l’origine de ce qu’on appellera l’École des Annales. En 1940, il écrit « L’Étrange Défaite », un témoignage sur la débâcle française. Il entre ensuite dans la Résistance, dans le mouvement Franc-Tireur, dont il devient l’un des chefs pour la région lyonnaise, sous le nom de « Narbonne ». Le 8 mars 1944, il est arrêté à Lyon, sur le pont de la Boucle, l’actuel pont Winston-Churchill. Enfermé à Montluc, il est torturé pendant plusieurs jours, sans rien livrer. Le 16 juin 1944, il est fusillé avec d’autres résistants à Saint-Didier-de-Formans, dans l’Ain.

Le quatrième est un poète. Vous avez peut-être vu son nom sur la fresque : René Leynaud. Né à Lyon en 1910, il est journaliste au « Progrès », le grand journal régional de Lyon, à partir de 1933. Dans la Résistance, sous le nom de « Clair », il dirige le service de renseignement du mouvement Combat. Un autre membre de Combat loge plusieurs fois chez lui en 1943, dans sa chambre de la rue Vieille-Monnaie : l’écrivain Albert Camus. Le 16 mai 1944, la Milice arrête René Leynaud place Bellecour. Il tente de fuir, il est blessé aux jambes, soigné, puis enfermé à Montluc. Le 13 juin 1944, il fait partie de dix-huit prisonniers emmenés à Villeneuve, dans l’Ain, et fusillés dans un bois. Il avait 33 ans. En 1947, ses poèmes sont publiés chez Gallimard, avec une préface de Camus. Et la rue Vieille-Monnaie, où les deux hommes se retrouvaient, s’appelle aujourd’hui la rue René-Leynaud.

{@square-suzanne-buisson} En passant devant le square Suzanne-Buisson, vous savez maintenant que cette femme est passée, elle aussi, par la même prison.

Mettez l’audio sur pause, et continuez le cours Gambetta. Reprenez l’écoute au carrefour de l’avenue Jules-Jusserand : son nom est sur les plaques.

{@avenue-jusserand-retour}{attendre} Vous voici au carrefour de l’avenue Jules-Jusserand. Un Lyonnais, né en 1855. Il devient diplomate, et pendant plus de vingt ans, il est ambassadeur de France aux États-Unis. Ami du président Theodore Roosevelt, il parle au nom de la France devant cinq présidents américains successifs. En 1905, quand une crise autour du Maroc menace de tourner à la guerre entre la France et l’Allemagne, son influence pèse dans les négociations : on dira qu’il a « sauvé la paix ».

## Rue Garibaldi, puis rue Rachais

{@rue-garibaldi-retour} Le cinquième destin est collectif. Le 6 avril 1944, premier jour des vacances de Pâques, la Gestapo, sous le commandement de Klaus Barbie, fait une rafle dans la colonie d’enfants d’Izieu. Elle arrête 44 enfants juifs et 7 adultes qui s’occupaient d’eux. Ils sont conduits à Montluc, où ils restent les 6 et 7 avril. Le 7 avril, on les emmène en tramway jusqu’à la gare de Perrache, puis en train vers le camp de Drancy. Aucun des 44 enfants n’a survécu. Une éducatrice de 25 ans, Léa Feldblum, a survécu à Auschwitz.

Elle témoignera, des années plus tard, au procès de Klaus Barbie. Car l’histoire de Montluc a une suite. En février 1983, Barbie est extradé de Bolivie vers la France. À la demande du ministre de la Justice, Robert Badinter, il est enfermé quelques jours à Montluc : un geste symbolique, dans la prison où il avait fait enfermer tant de monde. En 1987, au terme de son procès, il est condamné à la réclusion criminelle à perpétuité pour crimes contre l’humanité.

Et Jean de Lattre de Tassigny, l’officier de la plaque ? Après Montluc, il est transféré à la maison d’arrêt de Riom, près de Clermont-Ferrand. Dans la nuit du 2 au 3 septembre 1943, il s’en évade avec l’aide de sa femme, de son fils et de la Résistance. Il gagne Londres, puis Alger, où il arrive le 20 décembre 1943.

Mettez l’audio sur pause, et reprenez l’écoute en tournant dans la rue Alphonse-Daudet.

## Rue Alphonse-Daudet

{@rue-daudet-retour}{attendre} Vous voici revenus rue Alphonse-Daudet. En une quarantaine de minutes, vous avez croisé un écrivain, des hommes politiques, un révolutionnaire italien, un prêtre, un médecin, un diplomate, un général fusillé, une femme de Beauvais, et toutes celles et ceux dont les noms restent attachés à une prison.

Remarquez une chose : certains noms de rues honorent des personnes célèbres, d’autres des personnes que l’on aurait pu oublier. Suzanne Buisson a un square, à deux pas de la prison où elle a été enfermée. René Leynaud a donné son nom à la rue où il vivait. Un nom de rue, c’est une décision de se souvenir de quelqu’un. Et une invitation, pour celles et ceux qui passent, à se demander qui c’était.

La prochaine fois que vous passerez par ici, vous saurez qui vous accompagne.`,
};

export const anchors = {
  ...reperesActuels,
  // Le bâtiment du musée est vu au bout de la rue Rachais, avant le cours Gambetta (remarque de l'autrice).
  "musee-moulages": { label: "Musée des Moulages (au bout de la rue Rachais)", lat: 45.751735, lng: 4.852887 },
  "rue-abbe-boisard": { label: "Rue de l’Abbé-Boisard", lat: 45.750495, lng: 4.856591 },
  "rue-nicolai": { label: "Rue Nicolaï", lat: 45.750441, lng: 4.856767 },
  "rue-pierre-robin": { label: "Rue Pierre-Robin", lat: 45.750141, lng: 4.858241 },
  manufacture: { label: "Voies ferrées, Manufacture des tabacs", lat: 45.749781, lng: 4.859317 },
  "avenue-jusserand-retour": { label: "Avenue Jules-Jusserand", lat: 45.750766, lng: 4.855801 },
  "rue-sardou-aller": { label: "Rue Victorien-Sardou", lat: 45.751037, lng: 4.855035 },
};

export const sources = [
  ...sourcesActuelles,
  { claim: "Chanoine Louis Boisard (1851-1938) : fondation des ateliers d’apprentissage de la Guillotière en 1882, dirigés jusqu’à sa mort.", reference: "Bibliothèque municipale de Lyon, Guichet du savoir, nécrologie de Louis Boisard (1938)", url: "https://www.guichetdusavoir.org/upload/mediatheque/document/necrologie-louis-boisard-67dbee13abde5295558534.pdf", license: null },
  { claim: "Rue de l’Abbé-Boisard, anciennement rue de Crémieu.", reference: "Inventaire général du patrimoine culturel, dossier « École professionnelle, atelier »", url: "https://patrimoine.auvergnerhonealpes.fr/dossier/pdf/1864dca7-4c14-48b0-a011-3bd01c311f91/ecole-professionnelle-atelier.pdf", license: null },
  { claim: "Pierre Robin (1866-1950) : chirurgien-dentiste parisien, description de la « séquence de Pierre Robin » (petite mâchoire, langue qui gêne la respiration des nouveau-nés pendant le sommeil) ; rue Pierre-Robin de Lyon nommée en son honneur.", ...WP("Pierre Robin (surgeon)", "Pierre_Robin_(surgeon)", "en") },
  { claim: "Manufacture des tabacs de Lyon : sur l’ancien ouvrage militaire de la Lunette des Hirondelles (1832), chantier commencé en 1912, interrompu par la guerre, achevé en 1932, façade très colorée, plus de 7 millions de cigarettes par jour (Gauloises), sorties des ouvriers à 12 h et 17 h, expédition par la voie ferrée voisine, fin de la production en 1987, campus de l’université Jean-Moulin-Lyon-III.", ...WP("Manufacture des tabacs de Lyon", "Manufacture_des_tabacs_de_Lyon") },
  { claim: "Allée Hannah-Arendt et campus de la Manufacture des Tabacs, au sud du cours Albert-Thomas, au bord des voies ferrées.", reference: "OpenStreetMap", url: "https://www.openstreetmap.org", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "Jean-Jules Jusserand : né à Lyon en 1855, ambassadeur de France aux États-Unis de 1902 à 1924, ami de Theodore Roosevelt, porte-parole de la France auprès de cinq présidents, rôle dans la crise de Tanger (1905), « sauvé la paix ».", ...WP("Jean Jules Jusserand", "Jean_Jules_Jusserand") },
  { claim: "Le Progrès : journal régional français dont le siège est à Lyon.", ...WP("Le Progrès", "Le_Progr%C3%A8s") },
  { claim: "Victorien Sardou : auteur dramatique, Académie française (1877), pièces écrites pour Sarah Bernhardt, « La Tosca » (1887), « Thermidor » (1891) interdite par le préfet de police après la polémique à la Comédie-Française, affaire portée à la Chambre des députés.", ...WP("Victorien Sardou", "Victorien_Sardou") },
  { claim: "« La Tosca » de Sardou, source de l’opéra « Tosca » de Puccini.", ...WP("Tosca", "Tosca") },
  { claim: "Riom : à environ 15 km au nord de Clermont-Ferrand.", ...WP("Riom", "Riom") },
];
