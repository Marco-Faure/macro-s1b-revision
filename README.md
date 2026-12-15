# Réviser la comptabilité nationale, Macroéconomie S1B

Site de révision pour le cours de macroéconomie S1B (licence 1, Paris-Dauphine) : des fiches par séance, des exercices dont les chiffres changent à chaque tirage, un générateur de TES et de TEE, deux cas de synthèse sur des économies inventées, des cartes, un QCM et un sujet type au format de l'examen.

Site : https://marco-faure.github.io/macro-s1b-revision/

## Contenu

| Page | Contenu |
|---|---|
| `fiches.html` | Fiches des cinq séances : définitions, formules, méthodes, pièges |
| `seance1.html` à `seance5.html` | Jeux de classement et exercices de chaque séance |
| `tableaux.html` | Générateur d'économies fictives : TES, séquences et TEE à reconstruire case par case |
| `cas1.html`, `cas2.html` | Cas de synthèse (Valdorne, Port-Ambre), du classement des agents au TEE et aux ratios |
| `cartes.html` | Cartes et QCM (banque de questions dans `questions.js`) |
| `examen.html` | Sujet type chronométré |
| `exercices.html` | Feuilles d'exercices imprimables, avec ou sans corrigé |
| `lexique.html` | Sigles du cours |

## Modifier le site

- Plan du site et menus : liste `SITE` en tête de `commun.js`.
- Exercices : un générateur par thème dans `exercices.js`, chacun rattaché à sa séance ; l'ordre d'affichage est donné par `GEN_ORDRE`.
- Questions des cartes et du QCM : `questions.js`.
- Économies fictives : `eco.js` calcule le TES, les séquences et le TEE à partir d'une liste d'opérations ; `cas.js` assemble les cas de synthèse, dont les opérations sont dans `cas1.html` et `cas2.html`.

Le site est statique, sans dépendance ni compilation : il suffit de déposer les fichiers sur la branche `main`, GitHub Pages les publie.

Fondé sur le cours de Macroéconomie S1B de l'Université Paris Dauphine-PSL, dirigé par Céline Lasnier, Fabien Tripier et Romain Galgani. Les cas et les chiffres des exercices sont fictifs.

© 2026 Marc-Antoine Faure Colonna d'Istria. Polices Instrument Sans et STIX Two Text sous licence SIL Open Font License (fichiers `*-OFL.txt`).
