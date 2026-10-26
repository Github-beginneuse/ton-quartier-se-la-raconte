# Charte d’écriture des balades

Une balade se lit (ou s’écoute) en marchant. Le texte est écrit **pour l’oreille**, pas pour l’œil : on ne peut ni revenir en arrière, ni regarder une date deux fois.

## 0. Le ton

- **Version adulte (actuelle) : la conteuse.** On raconte une scène, un personnage, comme une histoire. Voir l’exemple en fin de charte.
- **Version enfant (à venir) : la conteuse + des devinettes** (« À votre avis… ? », « Un indice… »). Les devinettes sont réservées à cette version.

## 1. Deux étapes séparées

1. **La fiche de recherche** : tous les faits trouvés, chacun avec sa source (lien, licence, date de consultation). Exhaustive, sans souci de style. C’est le réservoir.
2. **Le texte** : on ne prend dans le réservoir que ce qui sert une histoire. Un fait qui ne sert pas l’histoire reste dans la fiche, ou passe dans l’encadré écrit « Repères ».

Règle inchangée : **aucun fait sans source**. Ce qui est incertain est dit comme tel (« la tradition raconte », « on ne sait pas »).

## 2. La structure de chaque arrêt

Chaque rue, chaque lieu suit le même déroulé :

1. **Accroche** : ce que l’on voit, ou une question. *« Levez les yeux… », « Pourquoi cette rue porte-t-elle le nom de… ? »*
2. **Récit** : une scène, un personnage, un moment. Pas une biographie.
3. **Sens** : pourquoi ça compte, quel lien avec le lieu où l’on se trouve.
4. **Transition** : une phrase qui mène à la rue suivante et tient le fil rouge de la balade.

## 3. Les dates

- **Une ou deux dates par histoire**, au plus : celles qui comptent.
- Les autres deviennent des **repères parlants** : un âge (« il a vingt-six ans »), une durée (« pendant trente-cinq ans »), un ordre de grandeur (« il y a plus de cent cinquante ans »).
- Une comparaison (« à cette époque, … ») n’est permise que si elle est elle-même sourcée.
- Les dates précises vont **à l’écrit** : encadré « Repères » ou liste des sources.

## 4. Écrire pour l’oreille

- **Phrases courtes**. Une idée par phrase.
- **Annoncer** ce qui vient (« Deux choses à savoir sur ce fort. »), **rappeler** ce qui a été dit.
- **Répéter** volontairement un mot-clé plutôt que de varier les synonymes : l’auditeur suit mieux.
- **Questions** et **invitations à regarder** : elles donnent du rythme, et de la mélodie à la voix de synthèse.
- **Pas de parenthèses** ni de listes à l’oral : elles ne s’entendent pas.
- Noms propres difficiles : les noter dans le lexique de prononciation.
- Pas de tiret cadratin. Apostrophe typographique.

## 5. Le calage sur la marche

- Vitesse de marche : 4,5 km/h. Vitesse de lecture : environ 145 mots par minute (mesurée sur les audios déjà fabriqués : de 133 à 156 selon les textes).
- Pour chaque rue : nombre de mots ≈ minutes de marche × 145 (outil : `scripts/walks/streets-along-route.mjs`).
- Le texte d’une rue est entendu **dans cette rue** : on ne parle pas d’un bâtiment déjà dépassé.
- **Mise en espace** : un paragraphe qui parle d’un lieu commence par un repère `{@identifiant}`, déclaré avec ses coordonnées dans `anchors` (walk.mjs). Autres repères : `{arrêt}` (on demande de s’arrêter pour écouter), `{reprise}` (on repart), `{attendre}` (l’audio a été mis sur pause jusqu’à ce lieu). Les repères ne sont ni affichés, ni lus, ni enregistrés en base. Coordonnées proposées par `node scripts/walks/anchors-along-route.mjs <slug>` ; contrôle par `node scripts/walks/mise-en-espace.mjs <slug>`, qui dit pour chaque paragraphe où l’on se trouve quand il commence (trop tôt, trop tard, ordre inversé) et écrit `mise-en-espace.md` dans le dossier de la balade.
- **Pauses d’observation** : quand il y a quelque chose à regarder (une façade, un toit, une plaque), on invite l’auditeur à **mettre l’audio sur pause**, à prendre le temps de regarder, puis à reprendre. Formule type : « Mettez l’audio sur pause, prenez le temps de regarder, puis reprenez l’écoute. » À l’écrit, la même invitation dit « Prenez le temps de regarder ».

## 6. Ce que l’on montre

- Uniquement ce qui se voit **depuis la rue** : façades, plaques, toits, angles. Si l’on ne voit pas grand-chose, dire ce que l’on longe (« derrière ce mur, il y avait… »).
- Repérer en chemin ce qui mérite un arrêt : monuments, plaques, écoles, œuvres (outil : `scripts/walks/pois-along-route.mjs`).

## 7. Avant de fabriquer l’audio

- [ ] Chaque fait du texte a sa source.
- [ ] Pas plus de deux dates par histoire.
- [ ] Chaque arrêt a son accroche et sa transition.
- [ ] La longueur de chaque rue correspond à son temps de marche.
- [ ] Le rapport de mise en espace ne signale plus de problème (ou ceux qui restent sont assumés).
- [ ] Le texte a été lu à voix haute et validé par l’autrice.

## Exemple

**Avant** (liste) :
> Alphonse Daudet naît le 13 mai 1840 à Nîmes. Il meurt le 16 décembre 1897 à Paris. En 1849, sa famille déménage à Lyon. En 1855, la faillite de son père met fin à ses projets de baccalauréat. En 1868, il publie « Le Petit Chose ».

**Après** (récit, une date) :
> Imaginez un jeune garçon, né à Nîmes neuf ans plus tôt. Nous sommes en 1849, et la famille Daudet s’installe à Lyon. Ce garçon, c’est Alphonse. Des années plus tard, il racontera cette arrivée dans un roman, « Le Petit Chose ». Il y parle d’un « exil à Lyon ».
