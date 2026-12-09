# Statut du projet et besoins – Dossier Green IT (blocs 1 et 4)

État au 09/12/2026 · Projet : Ligue de Normandie d'Athlétisme / TESTAFORM
Documents liés : `plan.md` (plan en 9 parties), `ligue.md` (infos Ligue), `objectif.md`, `tram.md`, `Guide_dossier_apprenantsV2.pdf`.

## 1. Échéances

| Date | Échéance |
|---|---|
| **Ven 11/12/2026** | Envoyer à Bastien : plan détaillé, répartition des 9 parties, référent dossier |
| Sem. du 04/01/2027 | Dernière semaine école avant la remise |
| **Ven 08/01/2027** | Remise du dossier (PDF unique, 20-24 p binôme / 26-30 p trinôme) |
| Sem. du 01/02/2027 | Oraux blocs 1 et 4 (30 min individuel) ; démo n°1 à la Ligue le 01/02 |
| 05/07/2027 | Oraux blocs 2 et 3 + QCM (dates CODA à confirmer) |

## 2. Où on en est

### Fait
- Format, règles et dates du dossier compris (guide V2 + tram).
- `plan.md` : squelette des 9 parties avec bannières « Compétences visées » et tableau de correspondance (non commité).
- Infos Ligue collectées : cahier des charges, brief école, présentations 2021, échanges Discord, Plan de développement 2025-2029 (graphiques chiffrés inclus) → `ligue.md`.
- État technique de TESTAFORM analysé (v0.4.0, 74 commits, 15/09 → 07/12/2026) :
  - 3 conteneurs Docker (nginx + React 19, API Go 1.22, MySQL 8), démo statique sur GitHub Pages ;
  - fonctionnel : auth et rôles, sessions, participants, groupes, import CSV/Excel, barèmes, calcul du niveau, fiche de résultats, exports PDF/Excel/CSV, saisie hors ligne ;
  - bonnes pratiques Green IT déjà appliquées (`documents/dev/conventions.html`) : pas de tiers, WebP, 1 page = 1 chunk, gzip, cache 1 an, pas de polling, listes courtes, peu de dépendances ;
  - RGPD : table de consentements (résultat / newsletter), jetons hachés, RGAA revu le 07/12.

### État par partie du dossier

| Partie | Compétences | Matière disponible | Niveau |
|---|---|---|---|
| 1 Cadrage | C1.1 | Cadre FFA / Région / ANS, RGPD (PESTEL du plan), parties prenantes, CDC | Bon |
| 2 Stratégie RSE | C1.2 | Axe RSO du plan 2025-2029, référente RSO identifiée | Partiel : pas d'indicateurs, pas de bilan carbone |
| 3 SI et services | C1.3, C1.4 | Seulement outils FFA, Drive, app Base44 | Faible |
| 4 Habitudes et matériel | C1.5, C1.6 | Rien | Vide |
| 5 Positionnement et coût écologique | C1.7, C4.2 | Repo TESTAFORM ; chiffres de contexte (licenciés, clubs) | Faible : aucune mesure ni benchmark |
| 6 Diagnostic technique | C4.1, C4.3, C4.7 | Ancienne app Base44 accessible, notre repo | Faible : audit à réaliser |
| 7 Amélioration continue | C4.4, C4.5 | Bonnes pratiques déjà appliquées, notions du guide | Partiel : dépend des mesures |
| 8 Innovations et recommandations | C4.6 | Dette technique connue (migrations, journal d'actions, rate-limit…) | Partiel : dépend des mesures |
| 9 Restitution et communication | C1.8, C4.8, C4.9 | Notions du guide | Dépend des parties 5 à 8 |

## 3. Besoins

### A. À demander à la Ligue (parties 2 à 4, bloquant)
1. La démarche RSO a-t-elle des objectifs et des indicateurs de suivi écrits ? Où sont-ils ? (partie 2)
2. Un bilan carbone a-t-il été réalisé, numérique inclus ? Sinon, est-il prévu ? (parties 2, 5)
3. Existe-t-il une politique de numérique responsable ou des actions déjà menées (sobriété, durée de vie du matériel, sensibilisation) ? (partie 2)
4. Quels outils numériques la Ligue utilise-t-elle (messagerie, stockage, site web, hébergeur, outils fédéraux FFA, comptabilité) ? Par service ou par commission ? (partie 3)
5. Quels flux de données entre ces outils, notamment pour le dispositif BVAN ? (partie 3)
6. Quel parc matériel (postes, téléphones, imprimantes), âge, fournisseur, politique d'achat et de renouvellement, reprise ou don des anciens équipements ? (partie 4)
7. Quelles habitudes de travail des salariés et bénévoles (télétravail, déplacements, deux sites) ? Qui interroger pour des personas ? (partie 4)
8. Hébergement cible de la nouvelle application : domaine, hébergeur, localisation des données ? (parties 5, 6)
9. Durée de conservation des données et règle d'anonymisation après délai ? (RGPD, parties 1 et 8)
10. Peut-on obtenir un échange ou un questionnaire avec 2 ou 3 utilisateurs (Ligue, délégué, participant) ?

### B. À récupérer
- Fichiers ajoutés au Drive le 07/12 : brochure, liste des clubs, tableau récapitulatif des tests, logos, charte graphique (non visibles dans ma lecture, à ouvrir directement).
- « Cahier des charges tests physiques » (barèmes) et formule du score global : toujours non fournis.
- Notes complètes du point du 14/09 (fichier `.txt` collé en partie seulement).

### C. À mesurer par nous (parties 5 et 6)
- EcoIndex et GreenIT Analysis, poids des pages et nombre de requêtes sur : l'app Base44 existante, notre démo TESTAFORM, éventuellement la plateforme d'émargement (provenance indiquée).
- Hébergement actuel de Base44 (localisation, énergie), taille des images sources (`assets/images` : 2,7 Mo en PNG, à vérifier si servies telles quelles).
- Benchmark sectoriel : autres ligues ou applications de tests physiques, à choisir.

### D. À régler en interne
- Désigner le référent dossier et répartir les 9 parties (avant le 11/12).
- Confirmer avec Bastien l'écart de numérotation des compétences entre le brief (sept. 2026) et le Guide V2 (le plan suit le Guide V2), et l'accord de CODA sur l'usage de la plateforme d'émargement en complément.
- Fixer nos sources : tout chiffre vérifié par nous (règle IA du guide).
- Commiter `plan.md`, `ligue.md`, `status.md` (commits en anglais).

## 4. Risques
- Parties 2 à 4 sans données si la Ligue ne répond pas avant la fin de la semaine : prévoir un plan B (hypothèses signalées comme telles, entretiens courts).
- Peu de temps entre le 11/12 et le 08/01 (Noël en entreprise) : mesures et rédaction à lancer maintenant.
- Les données de la Ligue sur le numérique sont absentes du plan de développement : le diagnostic repose sur notre travail de terrain.
