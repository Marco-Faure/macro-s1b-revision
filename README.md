# Réviser la comptabilité nationale, Macroéconomie S1B

Site de révision pour le cours de macroéconomie S1B (licence 1, Paris-Dauphine) : une fiche par séance (notions, formules, pièges, méthodes), des jeux de classement, des exercices dont les chiffres changent à chaque tirage, des cartes et un QCM, un générateur de feuilles d'exercices imprimables et un sujet type au format de l'examen.

Site : https://marco-faure.github.io/macro-s1b-revision/

## Contenu

| Page | Contenu |
|---|---|
| `seance1.html` à `seance5.html` | Fiche de la séance, jeux de classement, exercices |
| `cartes.html` | Cartes et QCM (banque de questions dans `questions.js`) |
| `exercices.html` | Générateur de feuilles d'exercices, avec ou sans corrigé |
| `examen.html` | Sujet type chronométré : questions de cours, exercice, analyse de comptes |
| `lexique.html` | Sigles du cours |

## Modifier le site

- Plan du site et menus : liste `SITE` en tête de `commun.js`.
- Exercices : un générateur par thème dans `exercices.js`, chacun rattaché à sa séance ; l'ordre d'affichage est donné par `GEN_ORDRE`.
- Questions des cartes et du QCM : `questions.js`.

Le site est statique, sans dépendance ni compilation : il suffit de déposer les fichiers sur la branche `main`, GitHub Pages les publie.

Les cas et les chiffres des exercices sont fictifs.

© 2026 Marc-Antoine Faure Colonna d'Istria. Polices Instrument Sans et STIX Two Text sous licence SIL Open Font License (fichiers `*-OFL.txt`).
