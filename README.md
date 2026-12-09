# Damna (دمنا) · le bon donneur, au bon moment

Projet de **Marketing Digital et IA** · ESSECT · Licence 2 E-Business · 2026
Réalisé par **Sara Ouada**

> Système de demande de sang en urgence et de réservation de donneurs compatibles pour la Tunisie.
> Le centre de transfusion **valide** la demande, l'IA **classe** les donneurs compatibles, éligibles et proches, et seuls les plus pertinents sont **prévenus**.

## Liens en ligne

| Quoi | Lien |
|---|---|
| Site du projet + démo interactive | https://damna.vercel.app |
| Portfolio | https://sara-ouada.vercel.app |
| CV (PDF) | https://sara-ouada.vercel.app/assets/CV_Sara_Ouada.pdf |

## Contenu du dépôt

```
damna/        site du projet Damna (HTML, CSS, JavaScript) avec la démo « salle de contrôle »
portfolio/    portfolio personnel (à propos, projets, parcours, compétences, contact)
cv/           CV en HTML et en PDF
projet/       dossier en 7 étapes (version complète et version courte de 2 pages), en Markdown et en PDF
```

## La démo en bref

Dans la section **« Démo »** du site Damna :

1. **▶ Lancer le scénario** : une urgence O− de 3 poches. On voit la vérification anti-fraude, la validation par le centre, le classement des donneurs par l'IA, les alertes par vagues, les confirmations et l'arrêt des alertes quand le besoin est couvert.
2. **Tester une fausse demande** : une demande sans référence, venant d'un établissement non partenaire. Elle est **bloquée** et aucun donneur n'est prévenu.
3. On peut aussi créer sa propre demande (groupe, poches, hôpital) et répondre depuis le **téléphone du donneur**.

Toutes les données sont **fictives** et le calcul se fait dans le navigateur. Aucune donnée n'est envoyée.

## Les 7 étapes du projet

1. **Problème → idée** : en urgence, les familles cherchent du sang sur les réseaux sociaux, sans vérification.
2. **Fonctionnalités** : demande vérifiée, alerte ciblée par vagues, suivi jusqu'au don.
3. **Approche IA** : recommandation des donneurs, prévision des pénuries, détection des fausses demandes. Les règles médicales restent du code.
4. **Données et outils** : groupe sanguin, dernier don, zone approximative, stocks ; PostgreSQL, notifications, SMS, Python.
5. **Schéma** : demande → contrôle IA → validation du centre → règles → classement → alertes → don.
6. **Scénario** : Amel, O−, 3 poches, besoin couvert en 12 minutes.
7. **Contraintes et éthique** : partenariat avec un centre, vie privée, consentement, don gratuit, validation humaine.

Le détail complet se trouve dans `projet/Damna_7_etapes.pdf`.

## Lancer en local

Aucune installation n'est nécessaire : ce sont des pages statiques.

```bash
# Site du projet
cd damna
python -m http.server 8000
# puis ouvrir http://localhost:8000

# Portfolio
cd portfolio
python -m http.server 8001
# puis ouvrir http://localhost:8001
```

## Déploiement (Vercel)

```bash
cd damna
vercel deploy --prod

cd ../portfolio
vercel deploy --prod
```

## Technologies

HTML5, CSS3 (animations, grilles responsives), JavaScript sans framework, SVG (carte, roue de compatibilité, schéma), Vercel.

---

*Projet pédagogique. Damna n'est pas un service médical réel : les règles d'éligibilité de la démo (par exemple 90 jours entre deux dons) sont des paramètres de démonstration, à fixer par le centre de transfusion.*
