# Damna · le bon donneur, au bon moment

ESSECT · Licence 2 E-Business · Marketing Digital · 2026 · Sara Ouada · Démo : damna.vercel.app

> **Damna (دمنا) = « notre sang ».** Damna est un système de demande de sang en urgence et de réservation de donneurs compatibles pour la Tunisie. **Le centre de transfusion valide la demande**, puis **l'IA classe les donneurs** compatibles, éligibles et proches, et seuls les plus pertinents sont prévenus. Principe directeur : **les règles médicales restent du code, et le centre garde toujours la décision.**

## Étape 1 : du problème à l'idée

| Élément | Réponse |
|---|---|
| Problème | En cas de besoin urgent d'un groupe sanguin peu fréquent (O−, B−, AB−…), les familles cherchent des donneurs **sur les réseaux sociaux**, sans organisation ni vérification. Les appels se perdent, certaines informations sont fausses ou périmées, et des **numéros personnels** sont exposés publiquement. |
| Cible principale | Patients et familles ; donneurs volontaires. |
| Cible secondaire | Centres de transfusion, hôpitaux, médecins. |
| Solution | Une plateforme qui relie, en quelques minutes, une **demande vérifiée** par le centre de transfusion aux **donneurs compatibles, éligibles et proches**, puis suit le don jusqu'au bout. |
| Nom | **Damna** : *dam* = sang, *-na* = notre. Court, facile à prononcer en arabe et en français. |
| Format | Application mobile pour les donneurs, interface web pour les médecins, les familles et le centre (prototype en ligne). |

**Phrase clé :** « Damna relie, en quelques minutes, une demande de sang vérifiée par le centre de transfusion aux donneurs compatibles, éligibles et proches. »

## Étape 2 : fonctionnalités et originalité

### Trois fonctionnalités clés

1. **Demande vérifiée.** Le médecin ou la famille saisit le groupe sanguin, le nombre de poches, l'hôpital et la référence du bon de demande. Le centre de transfusion **valide avant toute alerte**.
2. **Alerte ciblée.** Les donneurs **compatibles**, **éligibles** (délai depuis le dernier don respecté) et **proches** sont classés, puis prévenus **par vagues** (notification, puis SMS), sans publier aucun numéro.
3. **Suivi jusqu'au don.** Créneau au centre, rappel, **arrêt automatique des alertes** quand le besoin est couvert, et mise à jour du délai avant le prochain don.

### Solutions existantes et différence

| Solution existante | Ce qu'elle fait | Ce que Damna fait autrement |
|---|---|---|
| Publications et groupes sur les réseaux sociaux | Diffusion très large et rapide d'un appel. | Damna **vérifie** la demande et **cible** les bons donneurs au lieu de tout le monde. Pas de numéro public. |
| Bénévoles et associations de donneurs | Listes de contacts, appels téléphoniques. | Damna automatise le tri (compatibilité, délai, distance) et ne dépend pas de quelques personnes. |
| Applications de don de sang à l'étranger (par exemple celles de la Croix-Rouge américaine ou du NHS au Royaume-Uni) | Trouver une collecte, prendre rendez-vous, suivre ses dons. | Damna part d'une **urgence précise** et va chercher les donneurs compatibles, avec **validation du centre**. |
| Fonction « don de sang » de Facebook (lancée dans certains pays) | Prévenir les donneurs inscrits quand un centre a besoin de sang. | Damna ajoute la **gestion des délais entre dons**, le **classement par IA** et le **suivi** jusqu'au créneau. |

**Nuance importante :** l'idée n'est pas forcément unique. **À vérifier avant de l'affirmer :**

- les outils numériques actuels du **Centre National de Transfusion Sanguine** (site, campagnes, éventuelle application) ;
- les applications tunisiennes existantes (recherche « don de sang Tunisie » sur Play Store et App Store) ;
- si la fonction « don de sang » de Facebook est disponible en Tunisie.

Ce qui rend Damna **différent**, c'est la combinaison : **validation par le centre + ciblage intelligent + gestion des délais entre deux dons + suivi de la demande.**

## Étape 3 : choisir et justifier l'approche IA

Damna utilise **trois petits modèles**, chacun avec un rôle précis. Les règles médicales (compatibilité, délai entre deux dons) ne sont **pas** de l'IA : ce sont des règles fixes, écrites dans le code et paramétrées par le centre.

| Modèle IA | Rôle | Type | Entrées |
|---|---|---|---|
| Recommandation des donneurs | Classer les donneurs **déjà autorisés** par les règles selon leur probabilité de répondre vite. | Classement supervisé (apprentissage sur l'historique des réponses) | Distance, historique de réponse, disponibilité déclarée, repos depuis la dernière alerte |
| Prévision des pénuries | Prévoir le stock de chaque groupe sur 7 jours et lancer une campagne **avant** l'urgence. | Prévision de séries temporelles | Stocks, consommation passée, collectes, périodes (été, Ramadan, examens) |
| Détection des fausses demandes | Repérer une demande anormale et l'envoyer en **vérification humaine**. | Détection d'anomalies + score de risque | Référence du bon, fréquence par numéro, hôpital partenaire ou non, quantité |

### Pourquoi l'IA est utile ici

- Un simple filtre donne parfois **des centaines** de donneurs compatibles. Les prévenir tous **fatigue les volontaires**, qui finissent par ignorer les alertes.
- L'IA prévient **d'abord les plus pertinents**, anticipe les pénuries et filtre les abus.
- **Pourquoi pas un chatbot ou un agent autonome ?** La décision est médicale et sensible : il faut des résultats **explicables** (score et raisons affichés) et une **validation humaine**. Un agent qui agit seul n'est pas adapté.

Dans la démo, le score de recommandation est une **formule de démonstration** qui imite un modèle entraîné : 40 % proximité, 35 % probabilité de réponse, 15 % disponibilité, 10 % repos.

## Étape 4 : données, connaissances et outils

| Donnée | Provenance | Collecte |
|---|---|---|
| Groupe sanguin du donneur | Carte de donneur ou centre | Confirmé par le centre au premier don |
| Localisation approximative | Donneur | Zone ou quartier choisi, pas de suivi GPS permanent |
| Date du dernier don, éligibilité | Centre de transfusion | Mise à jour après chaque don |
| Disponibilité, pause temporaire | Donneur | Réglage dans l'application |
| Demande (groupe, poches, hôpital, référence) | Médecin ou famille | Formulaire, validé par le centre |
| Stocks par groupe | Centre de transfusion | Tableau de bord ou export régulier |
| Historique des réponses aux alertes | Plateforme | Avec consentement, anonymisé pour l'entraînement |

### Connaissances nécessaires

- Tableau de **compatibilité des globules rouges** (par exemple : un patient O− ne reçoit que du O− ; un patient AB+ peut recevoir de tous les groupes).
- **Règles d'éligibilité** (âge, poids, délai entre deux dons, contre-indications) : **fixées par le centre**. Dans la démo, le délai est de 90 jours, simple paramètre de démonstration **à vérifier** auprès du centre.

### Outils

- Base de données **PostgreSQL** ; calcul de distance à partir de zones approximatives.
- **Notifications push** et **SMS** (pour ceux qui n'ont pas l'application).
- **Tableau de bord** du centre (validation, stocks, prévisions).
- Modèles de classement, de prévision et d'anomalies en **Python** (scikit-learn).
- Interface en **arabe et en français**.

## Étape 5 : schéma de fonctionnement

```
ENTRÉES
  Médecin / famille : groupe, poches, hôpital, référence du bon
        ↓
  IA anti-fraude : score de risque de la demande
        ↓   (risque élevé → vérification manuelle, aucune alerte)
  Centre de transfusion : valide ou refuse (décision humaine)
        ↓
  Règles médicales (code) : compatibilité + délai entre dons
        ↓   (liste des donneurs autorisés)
  IA de recommandation : classe les donneurs autorisés
        ↓
  Alertes par vagues : notification, puis SMS
        ↓
  Donneurs : « Oui, je viens » (créneau) ou « Pas aujourd'hui »
        ↓
RÉSULTAT
  Besoin couvert → alertes arrêtées, « merci » aux autres
  Famille : suivi étape par étape, sans voir qui sont les donneurs
  Mise à jour : date du don, prochain don possible, stock

EN PARALLÈLE
  IA de prévision des pénuries → campagnes ciblées avant l'urgence
```

| Rôle | Ce qu'il fait |
|---|---|
| Médecin / famille | Crée la demande et suit son avancement. |
| Centre de transfusion | Valide, organise les créneaux, garde la décision finale. |
| Donneurs | Reçoivent l'alerte, acceptent ou refusent, viennent au centre. |
| IA | Contrôle les demandes, classe les donneurs, prévoit les pénuries. |

## Étape 6 : scénario concret d'utilisation

| Heure | Ce qui se passe |
|---|---|
| 8 h 40 | **Amel**, 34 ans, groupe **O−**, est opérée en urgence. L'équipe médicale a besoin de **3 poches**. Sa sœur **Ines** ne publie rien sur Facebook : le médecin saisit la demande sur Damna avec la référence du bon. |
| 8 h 41 | L'IA de contrôle ne voit rien d'anormal (référence valide, hôpital partenaire) : risque **faible**. |
| 8 h 44 | Le centre de transfusion **valide** la demande. |
| 8 h 45 | Parmi 48 donneurs, **9 sont O−** ; **6 sont éligibles** (délai depuis le dernier don respecté). L'IA classe ces 6 donneurs et prévient d'abord **les 5 premiers**. |
| 8 h 47 à 8 h 52 | Un donneur répond « pas aujourd'hui » ; **trois donneurs confirment**. Chacun reçoit un **créneau** au centre (9 h 30, 9 h 50, 10 h 10). |
| 8 h 52 | **Besoin couvert** : les alertes s'arrêtent, le dernier donneur prévenu reçoit « besoin couvert, merci ». |
| Pendant ce temps | Ines suit l'avancement **sans jamais voir qui sont les donneurs**. Le centre sert Amel sur son stock, et les trois dons le reconstituent. |

**Contre-exemple testé dans la démo :** une demande AB− de 6 poches, sans référence, venant d'une clinique non partenaire et d'un numéro qui a déjà fait 5 demandes : **risque élevé**, la demande est **bloquée** et aucun donneur n'est prévenu.

## Étape 7 : contraintes et responsabilité

### Contraintes techniques et économiques

| Contrainte | Mesure |
|---|---|
| Partenariat indispensable avec les centres de transfusion | Lancer un **projet pilote** avec un seul centre, puis élargir. |
| Règles médicales d'éligibilité | Paramétrées **par le centre**, jamais devinées par l'IA. |
| Vitesse de réponse | Alertes **par vagues**, SMS de secours, arrêt automatique quand c'est couvert. |
| Peu de donneurs inscrits au démarrage | Campagnes d'inscription dans les universités, les clubs et les associations. |
| Coût des SMS et de l'hébergement | SMS seulement en deuxième vague ; recherche de partenaires (opérateurs, fondations). |

### Enjeux éthiques

| Enjeu | Mesure |
|---|---|
| Confidentialité de la localisation et des données de santé | Zone approximative seulement, chiffrement, accès réservé au centre. |
| Consentement | Inscription volontaire, choix des alertes, pause possible, suppression du compte à tout moment. |
| Fausses demandes | Référence obligatoire, détection d'anomalies, **validation humaine**. |
| Équité d'accès | Arabe et français, SMS pour ceux sans smartphone, même traitement pour tous les hôpitaux partenaires. |
| Don gratuit | **Aucune rémunération** ni récompense financière : seulement des remerciements et le suivi de ses dons. |
| Biais du modèle | Le classement ne doit pas toujours solliciter les mêmes donneurs : le critère « repos » répartit les alertes. |

## Stratégie marketing digital

- **Message :** « Ton sang peut attendre une alerte. Inscris-toi, on ne te dérangera que quand c'est toi qu'il faut. »
- **Canaux :** Instagram et TikTok (témoignages, « une alerte, un don » en 30 secondes) ; campagnes dans les universités et les clubs (Interact, Rotaract, scouts) ; partenariats à proposer (centre de transfusion, hôpitaux, Croissant-Rouge) ; SEO (« donneur O− Tunis », « don de sang urgent »).
- **Indicateurs :** donneurs inscrits et vérifiés par groupe ; délai médian entre la validation et le premier donneur confirmé ; taux de réponse aux alertes ; demandes couvertes ; fausses demandes bloquées.

## Checklist finale

| Point demandé | Où le trouver | Fait |
|---|---|---|
| Problème, cible, solution, nom | Étape 1 | ✔ |
| 3 fonctionnalités + originalité + solutions existantes | Étape 2 | ✔ |
| Approche IA justifiée | Étape 3 | ✔ |
| Données, connaissances, outils | Étape 4 | ✔ |
| Schéma : entrées, rôles, interactions, résultat | Étape 5 | ✔ |
| Scénario concret | Étape 6 + démo en ligne | ✔ |
| Contraintes et éthique | Étape 7 | ✔ |
| Résumé oral en 5 lignes | Dernière section | ✔ |

## Préparation à l'oral : réponses courtes

| Question possible | Réponse courte |
|---|---|
| Pourquoi pas juste Facebook ? | Facebook diffuse à tout le monde sans vérifier. Damna vérifie la demande, prévient seulement les bons donneurs et ne publie aucun numéro. |
| Où est l'IA exactement ? | Dans trois modèles : classement des donneurs, prévision des pénuries, détection des fausses demandes. La compatibilité et l'éligibilité restent des règles fixes. |
| Et si l'IA se trompe ? | Elle ne décide pas seule : le centre valide chaque demande, et le classement ne fait que choisir l'ordre des alertes. |
| Comment protéger les donneurs ? | Zone approximative, aucun numéro public, consentement révocable, pause possible. |
| Comment éviter de déranger toujours les mêmes ? | Le critère « repos » baisse le score de ceux qui ont été sollicités récemment, et le délai entre deux dons est respecté. |
| Pourquoi par vagues ? | Pour ne pas fatiguer les donneurs : on prévient d'abord les plus pertinents, et on arrête dès que le besoin est couvert. |
| L'idée existe-t-elle déjà ? | Des outils proches existent (réseaux sociaux, applications à l'étranger). Damna combine validation du centre, ciblage et gestion des délais ; c'est à vérifier pour la Tunisie. |
| Comment se financer ? | Partenariats (centres, opérateurs, fondations), sans jamais faire payer le don ni les familles. |

## Résumé pour l'oral (5 lignes)

1. En urgence, les familles cherchent du sang sur les réseaux sociaux, sans vérification ni organisation.
2. Damna relie une demande validée par le centre de transfusion aux donneurs compatibles, éligibles et proches.
3. L'IA classe les donneurs, prévoit les pénuries et détecte les fausses demandes ; les règles médicales restent du code.
4. Les donneurs sont prévenus par vagues, reçoivent un créneau, et les alertes s'arrêtent dès que le besoin est couvert.
5. Vie privée, consentement, don gratuit et validation humaine sont au cœur du projet.
