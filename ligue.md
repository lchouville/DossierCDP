# Infos Ligue de Normandie d'Athlétisme (LNA)

Sources ([dossier Drive client](https://drive.google.com/drive/folders/1hI4Kxk7fAIEzItesgM6kN2ENfCZPYpj6)) :
- [CDC BVAN 2026.pdf](https://drive.google.com/file/d/1b8Y539KyARdnCHjufsaRswcdkujDbbV2/view)
- [Brief_lancement_projet_annonceur.pdf](https://drive.google.com/file/d/1TemKp6LIoi8mY31zFtaq0Sh_2mfhwQwJ/view)
- [2021.03.15 PRESENTATION CONCEPT BVAN 2021.pptx](https://drive.google.com/file/d/1r8P5tMzxeIjfnfRll4MEIyn089gA91Ox/view)
- [2021.07.13 Formation Logiciel Testaform.pptx](https://drive.google.com/file/d/1A43wRKtMFsC6hHUkMWMM--ihldlRxlbD/view)
- [Accès application existante](https://docs.google.com/document/d/1vFXKb900xXLDcuZfnoc4deaHdFJDhR28TatpEag50dg/edit)

Le Drive ne contient que ces 5 fichiers (le « Cahier des charges tests physiques » avec les barèmes n'y est pas : à demander à la Ligue).

## Le dispositif
- « Bougez Vous Avec Nous » (BVAN) / TESTAFORM® : outil breveté par la Ligue, site bougezvousavecnous.fr.
- Mission : prévention santé par l'activité physique (« acteur de sa propre santé »), orientation vers les clubs (2 séances d'initiation offertes via coupons), nouvelles ressources pour les clubs conventionnés.
- 37 tests physiques : vitesse, coordination, souplesse, adresse, endurance, force.
- Tranches d'âge : 6-10, 11-18, 19-39, 40-65, 65+.
- Formules : Éducation (6-18 ans), Professionnel (salariés), Événementiel (foires, fêtes du sport…), Association/LNA (clubs, CDA 27/76/14/50/61, CROS/CDOS).
- Ancienne application obsolète (Symfony/Doctrine), plus maintenue. Accès à la base et au code non garanti : le moteur de calcul peut devoir être redéfini.
- Une application existante est consultable via le lien du document « Accès application existante » (Drive).

## Cahier des charges (CDC BVAN 2026)
- **Catégories de session** : Événementiel, Groupe, Éducation.
- **Rôles** : admin Ligue ; délégué (structure partenaire, périmètre limité, pas de suppression après validation) ; participant (lecteur ou actif, scores « en attente de validation ») ; comptable (lecture + statuts de facturation).
- **Participants** : import Excel/CSV (aperçu, contrôle d'erreurs, doublons), formulaire par lien/QR.
- **Tests/barèmes** : nom, consignes, matériel, unité, qualité physique, tranche d'âge, barèmes H/F, sens de lecture, niveaux, recommandations. Vidéos de démonstration par test.
- **Résultats** : fiche individuelle (PDF, image, e-mail, QR code), zone de promotion des clubs.
- **Consentements** : 2 niveaux distincts (réception du résultat / newsletter facultative).
- **Statistiques** : par saison (01/09-31/08), type d'action, âge, sexe, territoire, structure ; exports Excel/CSV/PDF.
- **Facturation** : forfaits par structure, statuts (non facturé, à facturer, facture envoyée, payé, relance, annulé).
- **RGPD / traçabilité** : durée de conservation à définir, anonymisation, suppression/export sur demande, historique des connexions, imports, validations, exports, e-mails, modifications compta et barèmes.
- **Hébergement** : idéalement sur normandieathletisme.fr (sous-domaine à étudier : testaform., bougezvousavecnous., forme., test.) ; réflexion sur sécurité, sauvegardes, maintenance, accès admin, RGPD, continuité.
- **Contraintes** : web responsive (PC, tablette, smartphone), documentation technique et utilisateur.
- **Priorités** : P1 socle (connexion, rôles, structures, sessions, groupes, import, saisie, barèmes principaux, fiche, export Excel) ; P2 stats, e-mail, QR, accès participant, vidéos, compta ; P3 suivi longitudinal, comparaison, recommandations, espace participant, géolocalisation clubs.
- **Points non arbitrés** : liste finale des tests, barèmes complets, calcul des niveaux, synthèse globale, modèle de fiche, identité graphique, règles de facturation, durée de conservation, niveau d'accès participant, hébergement final, maintenance.

## Brief école (Zone01 Rouen, projet annonceur 2026-27)
- Groupes de 2-3, chaque groupe développe sa propre version complète ; la Ligue choisit à la fin.
- Planning : S1 14/09/2026 · S2 12/10 · S3 09/11 · S4 07/12 (moteur de calcul, 8-10 tests) · S5 04/01/2027 · S6 01/02 (démo n°1) · S7 01/03 · S8 29/03 · S9 05/04 (démo n°2) · S10 10/05 · S11 01/06 · S12 28/06 (soutenance finale).
- Pas de déploiement avant S6.

## Échanges Discord (apprenants / école / Ligue), 14/09 → 07-09/12/2026

**Application existante**
- Une app récente, faite avec Base44 ([bvan-testa-form.base44.app](https://bvan-testa-form.base44.app/), « TESTAFORM® by BVAN », 26 pages), a été créée par la Ligue pour pallier l'ancienne. Connexion par compte Google, droits admin sur demande. Les supports du Drive (présentation/interface) ne la concernent pas, mais l'usage est quasi identique. Fonction « observateur » ajoutée par la Ligue pour voir les accès des admins d'autres structures et du super admin.

**Contexte Ligue** (notes du point du 14/09, fichier `note Ligue Athlétisime projet.txt` non collé en entier)
- Structure hors fédération, axée recherche & développement club + aide aux clubs.
- Financement : subvention Normandie / Agence régionale du sport + licenciés.
- Sports : trail running + autres disciplines de l'athlétisme classique.

**Définitions (Ligue, 14/09)**
- Structure = entité qui bénéficie d'un accès à l'app pour faire des tests elle-même ; session = événement / jour de tests ; groupe = personnes inscrites à une session.

**Facturation**
- App déléguée aujourd'hui à 1 seule structure extérieure, 1 € par personne testée, facturation ultérieure sur relevé du nombre de tests (trimestre / semestre / année). Principe conservable pour les structures déléguées, tarif variable selon les accords. Pas de tunnel de paiement évoqué (question posée sur service externe, réponse implicite : facturation a posteriori).

**RGPD / données**
- La Ligue veut conserver les tests sur plusieurs années pour des statistiques par catégorie d'âge, niveau de pratique et évolution des personnes. Question posée par les apprenants, sans réponse : anonymisation après un délai (la personne ne voit plus ses tests, la Ligue garde les données) ; durée de conservation toujours à définir.

**RSO / RSE (07-09/12/2026) → parties 1, 2, 5 du dossier**
- La démarche RSO est inscrite dans le projet associatif : [Plan de développement 2025-2029](https://gamma.app/docs/Plan-de-developpement-2025-2029-4hvbpm7v9gguori) (lu, voir section dédiée plus bas ; page FFA : https://www.athle.fr/contenu/plan-de-developpement-2025-2029/5763, plan national).
- Référente : Victorine Lepresle, agent de développement RSO.
- La fédération nationale a impulsé la réflexion mais sans directives précises à ce jour (pas de cadre fédéral à suivre).
- Bilan carbone : question posée (existence, présence du numérique), pas de réponse donnée → probablement aucun.

**Plan de développement 2025-2029 de la Ligue (lu le 09/12/2026 via Chrome ; [source Gamma](https://gamma.app/docs/Plan-de-developpement-2025-2029-4hvbpm7v9gguori))**
- Statut : organisme déconcentré de la FFA (délégataire de service public), en cohérence avec le Conseil régional de Normandie, l'ANS et le ministère des Sports. Équipe de **5 salariés**, comité directeur + bureau exécutif + **17 commissions** (dont « Forme santé » qui porte le dispositif, running, formation, finances…).
- Chiffres : licenciés 13 046 (2020/21) → 18 869 (2024/25) ; **125 clubs** au 31/08/2025 ; 17 championnats régionaux piste, 9 hors stade, 65 courses hors stade labellisées, +800 participations de Normands aux compétitions nationales ; Normandie ≈ 3,34 M d'habitants.
- Modèle économique : surtout licences + subventions → vulnérabilité, diversification visée (partenariats privés, services). Contexte de « carence de bénévoles » pour la présidence → phase de reconstruction interne.
- 4 enjeux : (1) reconstruire et structurer la Ligue (gouvernance, RH, **moderniser les outils numériques et sécuriser les données**, locaux sur deux sites), (2) Ligue ressource pour clubs et comités, (3) développer le hors stade / attractivité (trail, running, marche nordique ; Uni'Vert Trail), (4) accès au haut niveau. Priorités : 1 et 2, puis 3, puis 4. **2 axes transversaux : Formation et RSO.**
- RSO dans le plan (par enjeu) : qualité de vie au travail (1), insertion par le sport / service civique / BAFAthlé (2), événements écoresponsables et sensibilisation à l'environnement (3), parcours durables des athlètes (4). La **transition écologique** est citée parmi les grands thèmes (prise en compte des enjeux environnementaux et de l'impact des pratiques).
- Analyse PESTEL : *Technologique* = digitalisation (inscriptions, résultats, licences, données), outils FFA, marketing digital, outils collaboratifs ; *Environnemental* = organisation responsable des événements (déchets, mobilité), gestion durable des parcours naturels, biodiversité, climat ; *Légal* = **RGPD** (données des licenciés), sécurité des manifestations. Analyse de Porter et matrice McKinsey également présentes.
- Santé : « santé et sport sur ordonnance » = opportunité majeure ; commission Athlétisme Forme et Santé en lien avec le hors stade ; Parcours de Prévention Santé (PPS) de la FFA.
- **Graphiques du plan** (valeurs lues sur les barres, précision ≈ ±30 licenciés par barre ; seuls les totaux annuels sont écrits dans le plan) :

  | Catégorie | 2021/22 | 2022/23 | 2023/24 | 2024/25 |
  |---|---|---|---|---|
  | U7 | ~330 | ~300 | ~300 | ~410 |
  | U8 | ~1 920 | ~1 790 | ~1 600 | ~1 810 |
  | U10 | ~1 760 | ~1 680 | ~1 530 | ~1 630 |
  | U12 | ~1 370 | ~1 290 | ~1 290 | ~1 290 |
  | U14 | ~1 240 | ~1 290 | ~1 210 | ~1 340 |
  | U18 | ~800 | ~900 | ~1 010 | ~1 030 |
  | U20 | ~510 | ~510 | ~560 | ~690 |
  | U23 | ~480 | ~430 | ~430 | ~540 |
  | Senior | ~1 190 | ~1 290 | ~1 810 | ~2 180 |
  | Master | ~6 210 | ~6 710 | ~7 200 | ~7 830 |

  Les sommes estimées (≈15 800 en 2021/22, ≈18 750 en 2024/25) concordent avec les totaux écrits (15 885 et 18 869). Lecture : les Masters représentent ≈ 41 % des licenciés en 2024/25 et progressent le plus en volume ; les Seniors ≈ +80 % sur 3 ans ; les jeunes (U7-U14) sont stables.
  - Total licenciés (valeurs écrites) : 13 046 (2020/21), 15 885, 16 300, 17 037, 18 869 (2024/25), soit +45 % en 4 ans.
  - Habitants de Normandie (valeurs écrites) : 3 305 200 → 3 341 000 (+1,1 %). Les licenciés progressent donc bien plus vite que la population.
  - Clubs par taille au 31/08/2025 (barres, ± 1 club) : moins de 50 licenciés ≈ 31 ; 51-150 ≈ 49 ; 151-300 ≈ 27 ; 301-500 ≈ 8 ; 501-700 ≈ 2 ; 701+ ≈ 3. Total lu ≈ 120 contre 125 annoncés (écart de lecture). Constat : ≈ 2/3 des clubs ont moins de 150 licenciés, donc peu de moyens humains et techniques pour chacun.
- **Absent du plan** : aucune mention de Testaform / Bougez Vous Avec Nous, aucun indicateur chiffré de RSO, aucun bilan carbone, aucune politique de numérique responsable ni de parc matériel.

**Nouveaux éléments ajoutés au Drive le 07/12 (non encore lus)** : brochure de présentation, liste et adresses des clubs normands, tableau récapitulatif des tests physiques, logos, charte graphique. Ils n'apparaissaient pas dans le Drive lors de ma lecture (le Drive vu ne contenait que 5 fichiers) : à re-vérifier.

**Calendrier** : démo des maquettes à la Ligue le 17/09/2026 ; points avec la Ligue le 07/12.

## Lacunes pour le dossier Green IT
- Stratégie RSO : seulement le plan de développement 2025-2029 (à lire) ; pas d'info sur le numérique responsable, ni sur le parc matériel, les habitudes de travail ou les indicateurs de reporting : à demander à la Ligue (parties 2 à 4), notamment à la référente RSO.
- Écart de numérotation des compétences par partie entre le brief (sept. 2026) et le Guide V2 : à confirmer auprès de Bastien (voir `plan.md`, basé sur le Guide V2).
