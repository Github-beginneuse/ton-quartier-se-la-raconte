// Balade : de la rue Alphonse-Daudet à la prison de Montluc.
//
// Texte calé sur le temps de marche (environ 130 mots par minute de lecture à voix
// basse), rue par rue, d'après scripts/walks/streets-along-route.mjs :
//   aller  ~1,2 km, 16 min, ~2 100 mots
//   sur place : uniquement ce qui se voit depuis la rue
//   retour par le même chemin, 16 min, ~2 100 mots
// Une ligne commençant par "## " devient un intertitre (le nom de la rue où l'on arrive).
// Chaque fait est rattaché à une source (liste en bas). Rien n'est écrit sans source.

export const walk = {
  slug: "daudet-montluc",
  title: "De la rue Alphonse-Daudet à la prison de Montluc",
  neighborhood: "Lyon 7e et 3e",
  // Aller 1,2 km (16 min) + arrêt sur place (~8 min) + retour 1,2 km (16 min).
  durationMinutes: 40,
  distanceMeters: 2400,
  safetyNote:
    "Restez sur les trottoirs et traversez aux passages piétons, notamment sur le cours Gambetta, très fréquenté. Lisez à l’arrêt ou en marchant lentement, jamais en traversant.",
  thingsToSpot: [
    "L’entrée vitrée du musée des Moulages, cours Gambetta",
    "Le bâtiment des Missions africaines, au 150 cours Gambetta",
    "Le panneau du square Suzanne-Buisson",
    "Les murs du fort Montluc, rue du Général-Mouton-Duvernet",
    "La fresque peinte sur le mur de la prison, côté rue du Dauphiné",
    "Les plaques commémoratives autour de l’entrée du mémorial, rue Jeanne-Hachette",
  ],
  intro: `## Rue Alphonse-Daudet

Vous êtes au début de la rue Alphonse-Daudet. Elle est courte : environ 140 mètres. Prenez-la jusqu’au bout, puis tournez dans la rue Rachais.

Cette balade suit un fil simple : presque chaque rue que vous allez prendre porte le nom de quelqu’un. Un écrivain, deux hommes politiques, un révolutionnaire italien, un général fusillé, une héroïne du Moyen Âge. Et au bout du chemin, une prison où sont passées des milliers de personnes dont les noms, eux, sont restés sur des plaques.

Commençons par celui qui vous accompagne pendant ces premiers pas. Alphonse Daudet naît le 13 mai 1840 à Nîmes. Il meurt le 16 décembre 1897 à Paris. Mais il a aussi été un petit Lyonnais. En 1849, sa famille déménage à Lyon, et le jeune Alphonse entre en sixième au lycée Ampère. Il y vit jusqu’en 1857. En 1855, la faillite des affaires de son père met fin à ses projets de passer le baccalauréat.

De ces années, il tire un roman : « Le Petit Chose », publié en 1868. C’est un roman autobiographique, écrit à la première personne. Le narrateur, Daniel, quitte le Midi avec sa famille après la ruine de son père, pour un « exil à Lyon ». Au collège, un professeur le surnomme « le petit Chose ». Le surnom donnera son titre au livre.

Daudet est surtout connu pour d’autres textes : les « Lettres de mon moulin », publiées en recueil en 1869, et « Tartarin de Tarascon », en 1872.

## Rue Rachais

{@rue-rachais} Vous voici rue Rachais. Vous allez la suivre sur environ 240 mètres, soit trois minutes de marche. C’est le moment de regarder le quartier que vous traversez : la Guillotière.

Pendant des siècles, la Guillotière n’est pas Lyon. C’est un faubourg, né au Moyen Âge au bout du pont qui franchit le Rhône, sur la route de Chambéry et de l’Italie. Un faubourg de cabaretiers et d’aubergistes, où s’arrêtent les voyageurs. Pendant longtemps, ce pont est le seul passage sur le Rhône : la Guillotière est donc la grande porte d’entrée de Lyon par l’est. Elle est même disputée entre le Lyonnais et le Dauphiné.

D’où vient son nom ? Personne ne le sait vraiment. On a proposé plusieurs explications : l’association des noms de deux aubergistes, Guillot et Thiers ; les clochettes des mulets, appelées « grillets » ; ou encore un lien avec le gui des druides. Aucune n’est prouvée.

Après la Révolution, en 1793, la Guillotière devient une commune à part entière. Elle est d’abord rattachée au département de l’Isère, puis au Rhône à partir de 1796. Il faut attendre le 24 mars 1852 pour qu’elle soit entièrement rattachée à la ville de Lyon. Elle forme alors le 3e arrondissement, qui couvrait aussi les actuels 6e, 7e et 8e.

C’est aussi un quartier d’arrivées successives : des Italiens au XIXe siècle, puis des habitants venus du Maghreb, de Turquie, d’Asie et d’Afrique subsaharienne.

{@musee-moulages} Au bout de la rue Rachais, un grand bâtiment fait le lien avec le cours Gambetta. C’est une ancienne usine de bonneterie, la maison Revel. Depuis 1999, elle abrite le musée des Moulages de l’université Lumière Lyon 2 : environ 2 000 copies en plâtre de sculptures antiques, médiévales et modernes, qui servaient autrefois à enseigner l’histoire de l’art. Après des travaux, le musée a rouvert en mars 2019 avec une entrée directe sur le cours Gambetta.

## Rue Garibaldi

{@rue-garibaldi} Vous passez par la rue Garibaldi. Giuseppe Garibaldi naît à Nice le 4 juillet 1807. Il est l’un des pères de l’unité italienne, célèbre pour l’expédition des Mille en 1860. On l’oublie souvent : il s’est aussi battu pour la France, à la tête de l’armée des Vosges en 1870 et 1871, et il a été député français pendant une quinzaine de jours, en février 1871.

## Cours Gambetta

{@cours-gambetta} Vous voici sur le cours Gambetta. Vous allez le suivre sur près de 500 mètres, environ six minutes et demie. Ouvrez l’œil : vous marchez sur une frontière. Le cours sépare le 3e arrondissement, d’un côté, et le 7e, de l’autre.

Ce grand axe n’a pas toujours existé. Au début du XIXe siècle, on comble peu à peu une partie du pont de la Guillotière : une arche en 1815, six autres en 1833. Sur les terrains ainsi gagnés, on trace en 1840 une avenue, le « cours des Brosses ». À partir de 1854, on décide de la prolonger vers l’est. Le chantier est long et coûteux. Il n’atteint la voie ferrée qu’en 1870. En 1876, le cours prend son nom actuel. Dans les années 1880, il est encore prolongé : ce dernier tronçon deviendra le cours Albert-Thomas, que vous prendrez tout à l’heure. Le cours a porté d’autres noms : cours d’Austerlitz, et il a aussi été la route nationale 6.

Léon Gambetta, maintenant. Il naît à Cahors le 2 avril 1838. Le 4 septembre 1870, il proclame le retour de la République depuis l’Hôtel de ville de Paris. Le 7 octobre, alors que Paris est assiégé, Gambetta quitte la capitale en ballon. Il devient président du Conseil, l’équivalent de notre Premier ministre, du 14 novembre 1881 au 30 janvier 1882. Il meurt quelques mois plus tard, le 31 décembre 1882, à Sèvres. Il avait 44 ans. La même année, le 2 juin 1882, était mort Garibaldi, dont vous venez de croiser la rue : deux rues voisines, deux hommes disparus la même année.

{@missions-africaines} Continuez tout droit. Au numéro 150, sur votre chemin, se trouve le siège de la Société des missions africaines. C’est une communauté missionnaire catholique, fondée à Lyon en 1856 par Melchior de Marion-Brésillac. Elle a longtemps abrité un musée africain : il a commencé en 1861 par une simple salle et a fini par réunir plus de 8 000 objets. Le musée a fermé au public le 27 novembre 2017, faute de financement et de visiteurs. Les lieux accueillent aujourd’hui le Carrefour des cultures africaines.

{@square-suzanne-buisson} Juste à côté, cherchez le panneau du square Suzanne-Buisson. Retenez ce nom : il nous ramène directement à la prison vers laquelle vous marchez. Suzanne Buisson naît à Paris le 19 septembre 1883. Militante socialiste dès 1905, féministe, elle écrit pendant des années la page des femmes du journal « Le Populaire ». En 1940, elle se réfugie à Lyon et entre dans la Résistance, au sein du mouvement Libération-Sud. Le 1er avril 1944, elle est arrêtée à Lyon. Elle est enfermée à Montluc, au bout de votre chemin, et torturée. Elle ne livre aucun secret. Transférée à Fresnes, puis à Drancy, elle est déportée à Auschwitz le 30 juin 1944. Elle n’en reviendra pas.

## Cours Albert-Thomas

{@cours-albert-thomas} Le cours change de nom : vous êtes maintenant sur le cours Albert-Thomas. Albert Thomas naît le 16 juin 1878. Pendant la Première Guerre mondiale, il est ministre de l’Armement. En 1920, il devient le premier directeur du Bureau international du travail, à Genève, poste qu’il occupe jusqu’à sa mort, le 8 mai 1932.

## Rue du Général-Mouton-Duvernet

{@rue-mouton-duvernet} Tournez dans la rue du Général-Mouton-Duvernet. Sur environ 150 mètres, vous allez longer deux enfermements : un fort, puis une prison.

Le général, d’abord. Régis Barthélemy Mouton-Duvernet naît au Puy-en-Velay le 3 mai 1770. Soldat de la Révolution puis de l’Empire, il est fait baron en 1808. En 1815, pendant les Cent-Jours, quand Napoléon revient au pouvoir, il est nommé gouverneur de Lyon. Il s’oppose au retour du roi, même après Waterloo. Déclaré traître, il se cache pendant près d’un an, puis se rend. Condamné à mort par un conseil de guerre le 15 juillet 1816, il est fusillé à Lyon le 27 juillet 1816, au chemin des Étroits. Une rue au nom d’un homme condamné par la justice militaire, qui mène à une prison militaire.

Repérez aussi, à proximité, le square Élisa-Lemonnier. Élisa Lemonnier, née en 1805, fonde en 1862 la Société pour l’enseignement professionnel des femmes, et ouvre la même année, à Paris, la première école professionnelle pour jeunes filles.

{@fort-montluc} Le long de la rue, les murs que vous voyez sont ceux du fort Montluc, au numéro 5. Il est construit entre 1831 et 1835 et fait partie de la première ceinture de fortifications de Lyon. Il porte le nom de Blaise de Montluc, maréchal de France. À l’origine, il est entouré d’eau et on y entre par un pont de bois. Ses deux bastions font face à l’ennemi et protègent le faubourg de la Guillotière, celui que vous venez de traverser. À l’intérieur, un bâtiment peut loger jusqu’à 600 hommes. Le fort sert ensuite de caserne, puis accueille une compagnie de CRS de 1949 à 1982. Depuis 2007, c’est un hôtel de police.

{@rue-dauphine} Jetez un œil vers la petite rue du Dauphiné. Le mur d’enceinte de la prison y porte une fresque de près de 200 mètres, peinte par la coopérative lyonnaise CitéCréation et inaugurée en avril 1999. Elle rend hommage à Jean Moulin et aux personnes détenues par la Gestapo de Lyon : on y voit le visage de Jean Moulin, des noms de détenus comme René Leynaud et Eugène Pons, et, en fond, un paysage inspiré du « Champ de blé aux corbeaux » de Van Gogh. Elle se termine par deux enfants, comme un message pour les générations futures.

## Rue Jeanne-Hachette

{@rue-jeanne-hachette} Dernière rue : la rue Jeanne-Hachette. Elle porte le nom d’une femme du XVe siècle, Jeanne Laisné. En 1472, Charles le Téméraire, duc de Bourgogne, assiège Beauvais. La ville n’a pas de garnison : ses habitants, hommes et femmes, défendent eux-mêmes les remparts. La tradition raconte que Jeanne frappe d’une hachette un soldat bourguignon qui saute d’une échelle, d’où son surnom. Ce qui est documenté : une lettre du roi Louis XI, en 1474, la nomme et dit qu’elle a pris un étendard bourguignon pendant les assauts.

{@prison} Au numéro 4, vous êtes arrivés : la prison de Montluc.`,
  tour: `Arrêtez-vous devant l’entrée. Le mémorial se visite, mais ce texte ne parle que de ce que vous pouvez voir depuis la rue.

Commencez par les plaques fixées autour de l’entrée. L’une d’elles dit, en substance : « Ici souffrirent sous l’occupation allemande dix mille internés victimes des nazis et de leurs complices. Sept mille succombèrent. L’insurrection populaire, FFI, libéra 950 survivants le 24 août 1944. »

Lisez ces chiffres avec attention, car ils ne correspondent pas tous à ce que disent les historiens aujourd’hui. Le ministère des Armées parle de près de 10 000 hommes, femmes et enfants enfermés ici entre 1943 et 1944 : de ce côté, la plaque est d’accord. Mais pour les morts, le décompte actuel est différent : on estime que 669 détenus ont été exécutés, dans 33 lieux différents, entre avril et août 1944, et beaucoup d’autres ont été déportés. Une plaque reflète aussi ce que l’on savait au moment où elle a été posée.

Une autre plaque est consacrée au pavillon de détention des officiers. Elle rappelle que Jean de Lattre de Tassigny y a été incarcéré de décembre 1942 à janvier 1943. Il commandait alors la division militaire de Montpellier. Le 11 novembre 1942, l’armée allemande envahit la zone libre : il refuse l’ordre de ne pas résister et appelle ses troupes à s’opposer aux Allemands. Il est le seul général en activité à le faire. Il est arrêté, puis enfermé ici, et condamné le 9 janvier 1943 à dix ans de prison. Un détail : la plaque dit qu’il a été arrêté le 11 novembre ; les biographies indiquent le 12.

Une dernière plaque, plus récente, salue la mémoire de Philippe Rivé, premier directeur du mémorial, mort en 2019.

Regardez maintenant le bâtiment lui-même. La prison est construite en 1921, sur l’ancien glacis du fort, c’est-à-dire la pente dégagée qui l’entourait pour empêcher l’ennemi d’approcher à couvert. C’est d’abord une petite prison de l’armée : 122 cellules individuelles pour les soldats et les sous-officiers, et 5 places pour les officiers. Derrière ces murs, le bâtiment cellulaire : des cellules de 4 mètres carrés. Pendant l’Occupation, on y entasse jusqu’à huit personnes.

L’histoire du lieu se lit en couches successives. Jusqu’à la Seconde Guerre mondiale, la prison sert peu. À partir de 1940, le régime de Vichy en fait une prison militaire. En 1941, elle compte déjà environ 400 détenus pour 127 places prévues. Au début de 1943, l’armée allemande la réquisitionne, et la prison passe vite sous l’autorité de la Gestapo de Lyon et de son chef, Klaus Barbie. Résistants, Juifs, otages : pour beaucoup, Montluc est la dernière étape avant la déportation ou l’exécution.

Le 24 août 1944, les Allemands quittent la prison. Le lendemain, le drapeau français est hissé sur le toit.

L’histoire ne s’arrête pas là. Après la guerre, Montluc devient une prison civile. En 1955, elle devient le lieu de toutes les exécutions capitales à Lyon. Pendant la guerre d’Algérie, des militants indépendantistes condamnés à mort y sont détenus ; onze membres du FLN y sont guillotinés entre 1959 et 1961. L’aile des hommes ferme en 1997 ; celle des femmes reste en service jusqu’à la fermeture de la prison, en 2009.

La même année, une grande partie du bâtiment est inscrite aux monuments historiques. Le mémorial est inauguré en 2010. Il appartient au ministère des Armées et fait partie des « hauts lieux de la mémoire nationale ». La visite est gratuite : vérifiez les horaires avant de venir.`,
  anecdotes: `## Rue Jeanne-Hachette, puis rue du Général-Mouton-Duvernet

{arrêt} On reprend le même chemin en sens inverse. Cette fois, place aux histoires de ceux qui sont passés derrière ces murs. Avant de partir, retournez-vous une dernière fois vers l’entrée.

Commençons par la fin de l’Occupation, car c’est elle qui explique la plaque des « 950 survivants ». Le 20 août 1944, la police allemande extrait environ 120 détenus de Montluc. On les emmène en deux autocars jusqu’au fort de Côte-Lorette, à Saint-Genis-Laval, au sud de Lyon. Ils y sont abattus par petits groupes, sur ordre de Werner Knab et de Klaus Barbie. La maison où a lieu le massacre est ensuite incendiée, puis dynamitée. Un seul prisonnier, René Wehrlen, parvient à s’échapper. Deux jours plus tard, le cardinal Gerlier, archevêque de Lyon, écrit aux Allemands que ces exécutions sont « indignes d’une civilisation chrétienne ou simplement humaine ».

Il reste alors environ 1 000 prisonniers à Montluc. Pour les protéger, le commissaire de la République Yves Farge fait savoir aux Allemands que toute nouvelle exécution de prisonniers français entraînera celle d’otages allemands détenus par la Résistance. Le soir du 23 août, le préfet remet les clés de la prison à Yves Farge. Le 24, les Allemands quittent les lieux. Montluc est libérée onze jours avant Lyon elle-même, qui ne sera libérée que le 3 septembre 1944.

{@rue-mouton-duvernet-retour}{reprise} Remontez la rue du Général-Mouton-Duvernet. Voici maintenant l’histoire la plus étonnante : une évasion. André Devigny est un officier résistant, né en 1916 en Haute-Savoie. Le 17 avril 1943, la Gestapo l’arrête à la gare d’Annemasse. Il est enfermé à Montluc, interrogé jusqu’à la mi-mai, et torturé. Il change plusieurs fois de cellule : la 13, puis la 45, puis la 107. Le 20 août 1943, on lui notifie sa condamnation à mort. Le même jour, un nouveau détenu est placé dans sa cellule. Devigny hésite, puis décide de l’emmener avec lui.

Car il prépare son évasion depuis des semaines. Pendant environ trois semaines, avec sa cuillère, il a élargi une planche plus tendre de la porte de sa cellule. Il a fabriqué des cordes avec des bandes de vêtements, sa couverture et le fil de fer du sommier, et deux crochets avec l’armature de sa lanterne. Dans la nuit du 24 au 25 août 1943, trois jours avant la date prévue de son exécution, il s’évade.

Son histoire devient un livre, publié en 1956, puis un film. La même année, Robert Bresson tourne « Un condamné à mort s’est échappé ». Le film reçoit le prix de la mise en scène au Festival de Cannes en 1957. Devigny, lui, devient général et Compagnon de la Libération. Il meurt en 1999.

## Cours Albert-Thomas, puis cours Gambetta

{@cours-albert-thomas-retour} Vous retrouvez le cours Albert-Thomas, puis le cours Gambetta. Pendant ces sept minutes, voici quatre détenus de Montluc, quatre destins.

Le premier est Jean Moulin. Ancien préfet, il est devenu le représentant du général de Gaulle en zone libre. Le 27 mai 1943, le Conseil national de la Résistance tient sa première séance, à Paris. Moins d’un mois plus tard, le 21 juin 1943, Jean Moulin est arrêté à Caluire, près de Lyon, pendant une réunion chez le docteur Dugoujon. Il est enfermé à Montluc et conduit chaque jour au siège de la Gestapo, avenue Berthelot, où il est interrogé et torturé par Klaus Barbie. Il est ensuite transféré à Paris. Selon les documents officiels, il meurt le 8 juillet 1943 dans le train qui l’emmène vers l’Allemagne, près de Metz. Ses cendres présumées entrent au Panthéon le 19 décembre 1964.

Le deuxième a été arrêté le même jour, dans la même maison : Raymond Aubrac. Lui aussi est enfermé à Montluc, dans la cellule 77. Sa femme, Lucie, est enceinte. Sous un faux nom, elle se présente à Klaus Barbie comme sa fiancée et demande à pouvoir l’épouser en prison. Le 21 octobre 1943, avec des camarades, elle attaque sur l’avenue Berthelot le camion allemand qui transfère des prisonniers. Quatorze résistants s’échappent, dont Raymond. Le couple et leur fils se cachent, puis gagnent Londres en février 1944. Lucie Aubrac a toujours tenu à préciser qu’elle n’avait pas libéré seulement son mari, mais quatorze résistants. Les historiens ont relevé des inexactitudes de détail dans ses récits, sans remettre en cause l’essentiel.

Le troisième est un historien : Marc Bloch. En 1929, il fonde avec Lucien Febvre la revue des « Annales », à l’origine de ce qu’on appellera l’École des Annales. En 1940, il écrit « L’Étrange Défaite », un témoignage sur la débâcle française. Il entre ensuite dans la Résistance, dans le mouvement Franc-Tireur, dont il devient l’un des chefs pour la région lyonnaise, sous le nom de « Narbonne ». Le 8 mars 1944, il est arrêté à Lyon, sur le pont de la Boucle, l’actuel pont Winston-Churchill. Enfermé à Montluc, il est torturé pendant plusieurs jours, sans rien livrer. Le 16 juin 1944, il est fusillé avec d’autres résistants à Saint-Didier-de-Formans, dans l’Ain.

Le quatrième est un poète. Vous avez peut-être vu son nom sur la fresque : René Leynaud. Né à Lyon en 1910, il est journaliste au « Progrès » à partir de 1933. Dans la Résistance, sous le nom de « Clair », il dirige le service de renseignement du mouvement Combat. Un autre membre de Combat loge plusieurs fois chez lui en 1943, dans sa chambre de la rue Vieille-Monnaie : l’écrivain Albert Camus. Le 16 mai 1944, la Milice arrête René Leynaud place Bellecour. Il tente de fuir, il est blessé aux jambes, soigné, puis enfermé à Montluc. Le 13 juin 1944, il fait partie de dix-huit prisonniers emmenés à Villeneuve, dans l’Ain, et fusillés dans un bois. Il avait 33 ans. En 1947, ses poèmes sont publiés chez Gallimard, avec une préface de Camus. Et la rue Vieille-Monnaie, où les deux hommes se retrouvaient, s’appelle aujourd’hui la rue René-Leynaud.

{@square-suzanne-buisson} En passant devant le square Suzanne-Buisson, vous savez maintenant que cette femme est passée, elle aussi, par la même prison.

## Rue Garibaldi, puis rue Rachais

{@rue-garibaldi-retour} Le cinquième destin est collectif. Le 6 avril 1944, premier jour des vacances de Pâques, la Gestapo, sous le commandement de Klaus Barbie, fait une rafle dans la colonie d’enfants d’Izieu. Elle arrête 44 enfants juifs et 7 adultes qui s’occupaient d’eux. Ils sont conduits à Montluc, où ils restent les 6 et 7 avril. Le 7 avril, on les emmène en tramway jusqu’à la gare de Perrache, puis en train vers le camp de Drancy. Aucun des 44 enfants n’a survécu. Une éducatrice de 25 ans, Léa Feldblum, a survécu à Auschwitz.

Elle témoignera, des années plus tard, au procès de Klaus Barbie. Car l’histoire de Montluc a une suite. En février 1983, Barbie est extradé de Bolivie vers la France. À la demande du ministre de la Justice, Robert Badinter, il est enfermé quelques jours à Montluc : un geste symbolique, dans la prison où il avait fait enfermer tant de monde. En 1987, au terme de son procès, il est condamné à la réclusion criminelle à perpétuité pour crimes contre l’humanité.

Et Jean de Lattre de Tassigny, l’officier de la plaque ? Après Montluc, il est transféré à la maison d’arrêt de Riom. Dans la nuit du 2 au 3 septembre 1943, il s’en évade avec l’aide de sa femme, de son fils et de la Résistance. Il gagne Londres, puis Alger, où il arrive le 20 décembre 1943.

## Rue Alphonse-Daudet

{@rue-daudet-retour} Vous voici revenus rue Alphonse-Daudet. En une quarantaine de minutes, vous avez croisé un écrivain, deux hommes politiques, un révolutionnaire italien, un général fusillé, une femme de Beauvais, et toutes celles et ceux dont les noms restent attachés à une prison.

Remarquez une chose : certains noms de rues honorent des personnes célèbres, d’autres des personnes que l’on aurait pu oublier. Suzanne Buisson a un square, à deux pas de la prison où elle a été enfermée. René Leynaud a donné son nom à la rue où il vivait. Un nom de rue, c’est une décision de se souvenir de quelqu’un. Et une invitation, pour celles et ceux qui passent, à se demander qui c’était.

La prochaine fois que vous passerez par ici, vous saurez qui vous accompagne.`,
};

// Repères de mise en espace : où se trouve ce dont parle un paragraphe marqué {@identifiant}.
// Rue : point du tracé où on la rencontre. Bâtiment : son centre. Sources : OpenStreetMap
// (scripts/walks/anchors-along-route.mjs, Nominatim pour le square Suzanne-Buisson).
// Contrôle : node scripts/walks/mise-en-espace.mjs daudet-montluc
export const anchors = {
  // Aller
  "rue-rachais": { label: "Rue Rachais", lat: 45.751437, lng: 4.850696 },
  "cours-gambetta": { label: "Cours Gambetta", lat: 45.751735, lng: 4.852887 },
  "rue-garibaldi": { label: "Rue Garibaldi", lat: 45.751569, lng: 4.853473 },
  "musee-moulages": { label: "Musée des Moulages", lat: 45.751593, lng: 4.854312 },
  "missions-africaines": { label: "Missions africaines", lat: 45.749841, lng: 4.857796 },
  "square-suzanne-buisson": { label: "Square Suzanne-Buisson", lat: 45.750388, lng: 4.857929 },
  "cours-albert-thomas": { label: "Cours Albert-Thomas", lat: 45.749753, lng: 4.85956 },
  "rue-mouton-duvernet": { label: "Rue du Général-Mouton-Duvernet", lat: 45.749537, lng: 4.860194 },
  "rue-dauphine": { label: "Rue du Dauphiné", lat: 45.749824, lng: 4.860378 },
  "fort-montluc": { label: "Fort Montluc (hôtel de police)", lat: 45.751996, lng: 4.862452 },
  "rue-jeanne-hachette": { label: "Rue Jeanne-Hachette", lat: 45.750743, lng: 4.860886 },
  prison: { label: "Prison de Montluc", lat: 45.750366, lng: 4.861876 },
  // Retour
  "rue-mouton-duvernet-retour": { label: "Rue du Général-Mouton-Duvernet", lat: 45.750748, lng: 4.860965 },
  "cours-albert-thomas-retour": { label: "Cours Albert-Thomas", lat: 45.749583, lng: 4.860285 },
  "rue-garibaldi-retour": { label: "Rue Garibaldi", lat: 45.751378, lng: 4.854007 },
  "rue-daudet-retour": { label: "Rue Alphonse-Daudet", lat: 45.751391, lng: 4.850537 },
};

// Lieux numérotés sur la carte, dans l'ordre de passage.
export const places = [
  { name: "Rue Alphonse-Daudet (départ)", lat: 45.7517221, lng: 4.848997, position: 1 },
  { name: "Musée des Moulages, 87 cours Gambetta", lat: 45.751012, lng: 4.855111, position: 2 },
  { name: "Missions africaines et square Suzanne-Buisson, cours Gambetta", lat: 45.750138, lng: 4.858249, position: 3 },
  { name: "Fort Montluc, 5 rue du Général-Mouton-Duvernet", lat: 45.7520306, lng: 4.8614738, position: 4 },
  { name: "Mémorial national de la prison de Montluc, 4 rue Jeanne-Hachette", lat: 45.7503925, lng: 4.8618764, position: 5 },
];

const MINARM = {
  reference: "Ministère des Armées, « Le mémorial national de la prison de Montluc », Chemins de mémoire",
  url: "https://www.defense.gouv.fr/chemins-memoire/tourisme-memoire/lieux-memoire/10-hauts-lieux-memoire-nationale/memorial-national-prison-montluc",
  license: "Licence Ouverte Etalab 2.0",
};
const WP = (title, path) => ({
  reference: `Wikipédia, « ${title} »`,
  url: `https://fr.wikipedia.org/wiki/${path}`,
  license: "CC BY-SA 4.0",
});
const OSM_PLAQUES = {
  reference: "Texte des plaques relevé dans OpenStreetMap (à vérifier sur place)",
  url: "https://www.openstreetmap.org/node/11066868702",
  license: "ODbL (© contributeurs OpenStreetMap)",
};

export const accessedOn = "2026-10-23";

export const sources = [
  { claim: "Longueur de la rue Alphonse-Daudet et du trajet, temps de marche, ordre des rues.", reference: "OpenStreetMap et calcul d’itinéraire piéton OSRM sur les données OpenStreetMap", url: "https://www.openstreetmap.org/way/4378879", license: "ODbL (© contributeurs OpenStreetMap)" },
  { claim: "Alphonse Daudet : naissance, mort, installation à Lyon en 1849, lycée Ampère, faillite paternelle de 1855, œuvres et dates.", ...WP("Alphonse Daudet", "Alphonse_Daudet") },
  { claim: "« Le Petit Chose » (1868) : roman autobiographique, « exil à Lyon », origine du surnom.", ...WP("Le Petit Chose", "Le_Petit_Chose") },
  { claim: "La Guillotière : faubourg de tête de pont, route de Chambéry et de l’Italie, hypothèses sur le nom, commune après 1793, rattachement à Lyon le 24 mars 1852, vagues d’immigration.", ...WP("La Guillotière", "La_Guilloti%C3%A8re") },
  { claim: "Musée des Moulages : environ 2 000 moulages, université Lumière Lyon 2, ancienne usine Revel depuis 1999, réouverture en mars 2019, entrée cours Gambetta.", ...WP("Musée des Moulages (Lyon)", "Mus%C3%A9e_des_Moulages_(Lyon)") },
  { claim: "Giuseppe Garibaldi : naissance à Nice, expédition des Mille, armée des Vosges, député français en février 1871.", ...WP("Giuseppe Garibaldi", "Giuseppe_Garibaldi") },
  { claim: "Cours Gambetta : limite des 3e et 7e arrondissements, comblement du pont (1815, 1833), cours des Brosses (1840), prolongements, nom actuel en 1876, anciens noms, numéro 150.", ...WP("Cours Gambetta (Lyon)", "Cours_Gambetta_(Lyon)") },
  { claim: "Léon Gambetta : naissance, proclamation de la République le 4 septembre 1870, départ en ballon le 7 octobre 1870, présidence du Conseil, mort.", ...WP("Léon Gambetta", "L%C3%A9on_Gambetta") },
  { claim: "Société des missions africaines (fondée à Lyon en 1856) et musée africain : débuts en 1861, plus de 8 000 objets, fermeture le 27 novembre 2017, Carrefour des cultures africaines.", ...WP("Musée africain de Lyon", "Mus%C3%A9e_africain_de_Lyon") },
  { claim: "Suzanne Buisson : naissance, engagement socialiste et féministe, Libération-Sud, arrestation à Lyon le 1er avril 1944, détention à Montluc, déportation le 30 juin 1944.", ...WP("Suzanne Buisson", "Suzanne_Buisson") },
  { claim: "Albert Thomas : naissance, ministre de l’Armement, premier directeur du Bureau international du travail (1920-1932).", ...WP("Albert Thomas", "Albert_Thomas_(homme_politique)") },
  { claim: "Mouton-Duvernet : naissance, baron d’Empire, gouverneur de Lyon pendant les Cent-Jours, condamnation et exécution à Lyon le 27 juillet 1816.", ...WP("Régis Barthélemy Mouton-Duvernet", "R%C3%A9gis_Barth%C3%A9lemy_Mouton-Duvernet") },
  { claim: "Élisa Lemonnier : Société pour l’enseignement professionnel des femmes et première école professionnelle pour jeunes filles (1862).", ...WP("Élisa Lemonnier", "%C3%89lisa_Lemonnier") },
  { claim: "Fort Montluc : construit de 1831 à 1835, première ceinture de Lyon, nom de Blaise de Montluc, plan, CRS de 1949 à 1982, hôtel de police depuis 2007.", ...WP("Fort Montluc", "Fort_Montluc") },
  { claim: "Fresque de la prison : CitéCréation, chantier à l’été 1998, inauguration en avril 1999, près de 200 mètres, contenu.", reference: "Bibliothèque municipale de Lyon, Guichet du savoir, question n° 139360", url: "https://www.guichetdusavoir.org/question/voir/139360", license: null },
  { claim: "Emplacement de la fresque, rue du Dauphiné.", reference: "Ville de Lyon, fiche « Fresque Montluc »", url: "https://www.lyon.fr/node/34180", license: null },
  { claim: "Jeanne Hachette : siège de Beauvais en 1472, tradition de la hachette, lettre de Louis XI en 1474.", ...WP("Jeanne Hachette", "Jeanne_Hachette") },
  { claim: "Texte des plaques autour de l’entrée du mémorial (dix mille internés, 950 survivants ; pavillon des officiers et de Lattre ; Philippe Rivé).", ...OSM_PLAQUES },
  { claim: "Près de 10 000 hommes, femmes et enfants enfermés de 1943 à 1944 ; prison militaire de Vichy à partir de 1940 ; réquisition par l’occupant, Gestapo et Klaus Barbie ; Barbie à Montluc en 1983 ; procès de 1987 ; haut lieu de la mémoire nationale.", ...MINARM },
  { claim: "Exécutions de membres du FLN entre septembre 1959 et janvier 1961.", reference: "EHRI, « Mémorial National de la Prison de Montluc »", url: "https://portal.ehri-project.eu/institutions/fr-006278", license: null },
  { claim: "Prison Montluc : 122 cellules et 5 places d’officiers, construite sur le glacis du fort, cellules de 4 m², environ 400 détenus en 1941, 669 exécutés dans 33 lieux, départ des Allemands le 24 août 1944, drapeau le 25, exécutions capitales (1955), onze membres du FLN guillotinés, fermetures de 1997 et 2009, monument historique et mémorial.", ...WP("Prison Montluc", "Prison_Montluc") },
  { claim: "Jean de Lattre de Tassigny : refus de l’ordre de ne pas résister, arrestation le 12 novembre 1942, Montluc, condamnation du 9 janvier 1943, évasion de Riom dans la nuit du 2 au 3 septembre 1943, arrivée à Alger.", ...WP("Jean de Lattre de Tassigny", "Jean_de_Lattre_de_Tassigny") },
  { claim: "André Devigny : arrestation, cellules successives, condamnation, méthode et date de l’évasion, livre et film de Robert Bresson, prix à Cannes en 1957.", ...WP("André Devigny", "Andr%C3%A9_Devigny") },
  { claim: "Jean Moulin : Conseil national de la Résistance, arrestation à Caluire le 21 juin 1943, Montluc, avenue Berthelot, mort officielle le 8 juillet 1943, Panthéon en 1964.", ...WP("Jean Moulin", "Jean_Moulin") },
  { claim: "Marc Bloch : « Annales », « L’Étrange Défaite », Franc-Tireur, arrestation le 8 mars 1944, Montluc, exécution le 16 juin 1944.", ...WP("Marc Bloch", "Marc_Bloch") },
  { claim: "Massacre de Saint-Genis-Laval (20 août 1944, environ 120 détenus de Montluc), lettre du cardinal Gerlier, menace de représailles d’Yves Farge, clés de la prison remises le 23 août, Montluc libérée onze jours avant Lyon.", ...WP("Massacre de Saint-Genis-Laval", "Massacre_de_Saint-Genis-Laval") },
  { claim: "Libération de Lyon le 3 septembre 1944.", ...WP("Libération de Lyon", "Lib%C3%A9ration_de_Lyon") },
  { claim: "Raymond Aubrac : arrestation à Caluire le 21 juin 1943, cellule 77 de Montluc, évasion du 21 octobre 1943, arrivée à Londres en février 1944.", ...WP("Raymond Aubrac", "Raymond_Aubrac") },
  { claim: "Lucie Aubrac : démarches auprès de Barbie sous un faux nom, attaque du 21 octobre 1943 avenue Berthelot, quatorze résistants libérés, récits discutés par les historiens.", ...WP("Lucie Aubrac", "Lucie_Aubrac") },
  { claim: "René Leynaud : journaliste au Progrès, « Clair » dans Combat, Albert Camus rue Vieille-Monnaie, arrestation le 16 mai 1944, Montluc, exécution le 13 juin 1944 à Villeneuve, poèmes posthumes (1947), rue René-Leynaud.", ...WP("René Leynaud", "Ren%C3%A9_Leynaud") },
  { claim: "Enfants d’Izieu : rafle du 6 avril 1944, 44 enfants et 7 adultes, Montluc les 6 et 7 avril, Perrache, Drancy, Léa Feldblum.", ...WP("Enfants d’Izieu", "Enfants_d%27Izieu") },
];
