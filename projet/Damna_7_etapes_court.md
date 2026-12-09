# Damna · le bon donneur, au bon moment

Sara Ouada · Marketing Digital · ESSECT 2026 · damna.vercel.app

| Étape | Essentiel |
|---|---|
| **1. Problème → idée** | En urgence, les familles cherchent un groupe sanguin rare sur les réseaux sociaux : pas de vérification, appels perdus, numéros exposés. **Cible :** patients et familles, donneurs volontaires ; centres de transfusion et hôpitaux. **Solution :** relier une demande **vérifiée par le centre** aux donneurs **compatibles, éligibles et proches**. **Nom :** Damna (دمنا) = « notre sang ». |
| **2. Fonctionnalités** | ① **Demande vérifiée** (groupe, poches, hôpital, référence du bon), validée par le centre. ② **Alerte ciblée** par vagues (notification puis SMS), sans numéro public. ③ **Suivi jusqu'au don** : créneau, rappel, arrêt des alertes quand c'est couvert, délai avant le prochain don. **Existant :** réseaux sociaux, associations, applications à l'étranger (Croix-Rouge américaine, NHS), fonction « don de sang » de Facebook dans certains pays. **Différence :** validation du centre + ciblage IA + gestion des délais. **À vérifier :** outils du Centre National de Transfusion Sanguine et applications tunisiennes. |
| **3. Approche IA** | Trois modèles : **recommandation** (classer les donneurs autorisés par probabilité de réponse), **prévision des pénuries** (stock à 7 jours), **détection des fausses demandes** (anomalies). Les règles médicales (compatibilité, délai entre dons) restent **du code**. Pas d'agent autonome : décision sensible, besoin d'explications et de validation humaine. |
| **4. Données & outils** | Groupe sanguin et date du dernier don (centre), zone approximative et disponibilité (donneur), demande (médecin ou famille), stocks (centre), historique des réponses (anonymisé, avec consentement). PostgreSQL, calcul de distance, notifications push, SMS, tableau de bord du centre, modèles Python, interface arabe et français. |
| **5. Schéma** | Demande → IA anti-fraude → **validation du centre** → règles médicales → IA de recommandation → alertes par vagues → réponses des donneurs → **besoin couvert**, suivi de la famille, mise à jour des délais et du stock. En parallèle : prévision des pénuries → campagnes. |
| **6. Scénario** | 8 h 40 : Amel (O−) a besoin de 3 poches. Le médecin saisit la demande ; risque faible ; le centre valide à 8 h 44. Sur 48 donneurs, 9 sont O−, 6 éligibles. Les 5 premiers sont prévenus ; 3 confirment et reçoivent un créneau. À 8 h 52, le besoin est couvert et les alertes s'arrêtent. Sa sœur Ines suit tout sans voir les donneurs. |
| **7. Contraintes & éthique** | **Contraintes :** partenariat avec un centre (pilote), règles d'éligibilité fixées par le centre, vitesse, peu de donneurs au départ, coût des SMS. **Éthique :** zone approximative, aucun numéro public, consentement révocable, validation humaine contre les fausses demandes, SMS et arabe pour l'équité, **don gratuit** (aucune récompense financière), répartition des alertes. |
| **Marketing** | « Ton sang peut attendre une alerte. » Instagram et TikTok, universités et clubs, partenariats, SEO. Indicateurs : donneurs inscrits, délai jusqu'au premier donneur confirmé, taux de réponse, demandes couvertes. |

## Résumé pour l'oral (5 lignes)

1. En urgence, les familles cherchent du sang sur les réseaux sociaux, sans vérification ni organisation.
2. Damna relie une demande validée par le centre de transfusion aux donneurs compatibles, éligibles et proches.
3. L'IA classe les donneurs, prévoit les pénuries et détecte les fausses demandes ; les règles médicales restent du code.
4. Les donneurs sont prévenus par vagues, reçoivent un créneau, et les alertes s'arrêtent dès que le besoin est couvert.
5. Vie privée, consentement, don gratuit et validation humaine sont au cœur du projet.
