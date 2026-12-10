# Planning du dossier Green IT (blocs 1 et 4)

Vert = validé · Bleu = en cours · Rouge = critique · Gris = à faire

<!-- Pour valider une tâche : ajouter `done,` juste après les `:` de sa ligne. -->

```mermaid
%%{init: {'theme':'base', 'themeVariables': {
  'doneTaskBkgColor':'#4caf50', 'doneTaskBorderColor':'#2e7d32',
  'activeTaskBkgColor':'#90caf9', 'activeTaskBorderColor':'#1565c0',
  'critBkgColor':'#ef5350', 'critBorderColor':'#b71c1c',
  'taskBkgColor':'#e0e0e0', 'taskBorderColor':'#9e9e9e',
  'taskTextColor':'#000000', 'taskTextDarkColor':'#000000'
}}}%%
gantt
    dateFormat YYYY-MM-DD
    axisFormat %d/%m
    todayMarker stroke-width:2px,stroke:#000

    section Préparation
    Lecture du guide et des règles          :done, 2026-12-07, 2026-12-10
    Collecte des infos Ligue                :done, 2026-12-08, 2026-12-10
    Analyse technique de TESTAFORM          :done, 2026-12-08, 2026-12-10
    Plan détaillé en 9 parties              :done, 2026-12-09, 2026-12-10
    Répartition des parties et référent     :done, 2026-12-10, 2026-12-11
    Envoi du plan à Bastien                 :milestone, crit, 2026-12-11, 0d

    section Données
    Questions à la Ligue et réponses        :2026-12-11, 2026-12-19
    Mesures EcoIndex Base44 (Adrien)        :active, 2026-12-10, 2026-12-19
    Benchmark sectoriel                     :2026-12-14, 2026-12-21

    section Rédaction
    1 Cadrage (C1.1) (Luka)                 :active, 2026-12-10, 2026-12-19
    2 Stratégie RSE (C1.2)                  :2026-12-14, 2026-12-21
    3 SI et services (C1.3, C1.4)           :2026-12-19, 2026-12-24
    4 Habitudes et matériel (C1.5, C1.6)    :2026-12-19, 2026-12-24
    5 Coût écologique (C1.7, C4.2)          :2026-12-19, 2026-12-28
    6 Diagnostic technique (C4.1, 4.3, 4.7) :2026-12-19, 2026-12-28
    7 Amélioration continue (C4.4, C4.5)    :2026-12-24, 2027-01-02
    8 Recommandations (C4.6)                :2026-12-28, 2027-01-04
    9 Restitution (C1.8, C4.8, C4.9)        :2026-12-28, 2027-01-05

    section Finalisation
    Relecture croisée et tableau compétences :2027-01-04, 2027-01-07
    Mise en page et export PDF               :2027-01-06, 2027-01-08
    Remise du dossier                        :milestone, crit, 2027-01-08, 0d
    Préparation de l'oral                    :2027-01-11, 2027-02-01
    Oraux blocs 1 et 4                       :milestone, crit, 2027-02-01, 0d
```
