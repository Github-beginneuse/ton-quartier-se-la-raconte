# Cahier des charges : La story du quartier (nom provisoire)

Document préparé avec la porteuse du projet. Il ne contient que ce qui a été décidé ou explicitement marqué comme à confirmer. Ce qui n'est pas connu est écrit "à définir".

## 1. Projet

**Idée.** Proposer des promenades à but éducatif pour inciter les citadins à marcher et à découvrir leur quartier. Constat de départ : personne ne marche sans but, et les guides existants ne parlent pas des quartiers.

**Public.** Les citadins, tout public. Ton didactique, un seul niveau de lecture.

**Existant.** Aucun outil existant dont s'inspirer ou à remplacer.

**Contenu.** L'Histoire locale (habitants, événements, constructions, personnages), toutes époques, à partir de sources ouvertes. Les exemples donnés par la porteuse du projet (une résistante, un immeuble, un fusillé, la construction de l'Opéra Garnier devant un public d'enfants) illustrent la variété du contenu. Ils ne définissent ni un ton unique ni un sujet unique.

**Zones de lancement.** Lyon 7e et Lyon 3e arrondissements.

**Balade de test (exemple).** De la rue Alphonse Daudet vers la prison de Montluc. Aller : présentation générale. Autour du lieu : un tour. Retour : anecdotes. La longueur de la rue (400 m) est annoncée par la porteuse du projet et reste à vérifier.

**Argument santé (si utilisé dans l'application).** Formulation sourcée à employer : des études associent environ 30 minutes de marche par jour, 5 jours par semaine, à une réduction de 19 % du risque de maladie coronarienne (méta-analyse, Eur J Epidemiol 2009, https://pubmed.ncbi.nlm.nih.gov/19306107/). Les autres chiffres envisagés (anxiété, diabète, cancers, poids) ne sont pas sourcés à ce jour et ne doivent pas être affichés avant d'être vérifiés.

## 2. Pages et parcours

**Principe d'une balade.** Un parcours fixe vers 1, 2 ou 3 lieux, avec un texte adapté à la durée de marche.

**Test : tout à l'écrit.** Le texte est validé par la porteuse du projet en le lisant à voix basse. L'audio vient après validation du texte.

**Pages du test.**
- Une page de balade : titre, quartier, durée, distance, consigne de sécurité courte, texte (présentation, lieux, anecdotes), carte du trajet, sources citées, transcription.
- Un lien unique par balade, partageable.
- Pas d'inscription ni de compte pour les visiteurs.

**Champ facultatif.** Une balade peut inclure des "éléments à repérer" (une façade, une plaque). Ce n'est pas obligatoire.

## 3. Design

- Sobre, moderne, un peu flashy : fond sombre neutre, **une seule couleur d'accent vive**, réservée aux actions (bouton principal, durée). Design neutre et modulable : le ton de chaque balade vient de son texte.
- Police : Inter (par défaut dans Hypervibe).
- Mode sombre : oui, réglage "système" par défaut, bouton de bascule.
- Boutons : au moins 24 sur 24 pixels CSS (WCAG 2.2, critère 2.5.8), plus grands pour les actions principales.
- Le contraste du texte est à mesurer sur la version réelle (commande /accessibility), pas à estimer.
- Responsive, pensé d'abord pour téléphone.

## 4. Fonctionnalités du test

- Page de balade en texte avec sources citées par écrit (jamais à l'oral)
- Carte du trajet (module de carte d'Hypervibe)
- Mode sombre
- Lien partageable par balade
- Base de données pour stocker les balades

**Structure de données proposée (à valider).** Une balade : titre, quartier, durée estimée, distance, texte, éléments à repérer (facultatif). Un lieu : nom, position, ordre dans la balade. Une source : affirmation concernée, référence, lien, licence, date de consultation.

**Ajout des balades : décidé.** Pour le test, les balades sont ajoutées par Claude Code directement dans la base, sans interface d'administration. Pas de connexion ni de compte à prévoir à ce stade.

## 5. Contraintes

- **Budget :** tout gratuit pendant le test. Utiliser la commande /quotas pour suivre la consommation.
- **Langue :** français uniquement pour l'instant.
- **Domaine :** pas de nom de domaine pour l'instant, l'adresse fournie par l'hébergeur suffit.
- **Données personnelles :** aucune collecte pendant le test (pas d'inscription).
- **Échéance :** test le plus tôt possible.
- **Accessibilité :** le mieux possible. Référence proposée : WCAG 2.2 niveau AA, à valider.
- **Attention :** avec cette pile technique, la base de données utilisée est la base de production (il n'y a pas de base séparée pour les essais).

## 6. Hors périmètre du test (idées pour plus tard)

- Audio, avec téléphone en poche. Un fichier téléchargeable, lu par le lecteur du téléphone, est envisagé comme alternative à la lecture dans un navigateur. La fiabilité de l'audio écran verrouillé dans une application web n'est pas garantie par les sources consultées et doit être testée sur de vrais téléphones.
- Départ depuis le domicile de la personne, avec texte adapté à la durée du trajet (implique la position, donc le RGPD).
- Interface d'administration protégée pour ajouter et modifier les balades sans passer par Claude Code (module d'authentification d'Hypervibe, à ajouter après le test).
- Comptes utilisateurs.
- Autres langues, nom de domaine.
- Choix et licences des sources ouvertes pour chaque balade (étape de collecte).

## 7. Points ouverts

- Vérification du critère de contraste et des licences des sources.
- Vérification, par /rgpd-audit, des échanges de la carte avec des serveurs externes.
