# Boutique React (Atelier 2)

Application e-commerce modulaire développée avec **React**, **TypeScript** (`verbatimModuleSyntax`) et **Vite**, intégrant un catalogue filtrable, un panier interactif et une persistance locale via `localStorage`.

## Comparaison Atelier 1 vs Atelier 2

* **Combien de fois écriviez-vous `afficherPanier()` ou `afficherCatalogue()` ?**
  * **Atelier 1** : **à chaque événement** (après chaque ajout, retrait, recherche ou changement de filtre), il fallait rappeler manuellement les fonctions de rendu pour garder le DOM synchronisé avec l'état.
  * **Atelier 2** : **0 fois** (elles n'existent plus sous cette forme). React gère le rendu de manière déclarative : dès que `panier`, `recherche` ou `categorie` change via `setState`, l'arbre des composants (`Entete`, `BarreFiltres`, `Catalogue`, `CarteProduit`, `Panier`) se met à jour automatiquement.

* **Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?**
  * Les modules métier et utilitaires purs : `src/types.ts`, `src/catalogue.ts`, `src/outils.ts` et `src/panier.ts` (ainsi que la configuration de base du projet comme `package.json` / `index.html` selon l'initialisation).
  * **Pourquoi** : ces fichiers ne dépendent pas du framework d'affichage. Les types, les données, le formatage des prix et les fonctions pures du panier (`ajouterAuPanier`, `retirerDuPanier`, `nombreArticles`, `totalPanier`) restent réutilisables sans réécriture.

* **Avantage et difficulté ressentis avec React**
  * **Avantage** : la séparation claire en composants réutilisables (`BarreFiltres`, `CarteProduit`, `Panier`) et la synchronisation automatique de l'interface (compteur d'en-tête, filtrage dérivé, persistance `localStorage` via `useEffect`).
  * **Difficulté** : la rigueur du typage et des contrats de props en TypeScript (notamment `verbatimModuleSyntax` avec `import type`, la remontée d'état vers `App.tsx`, et les bugs subtils de casse/filtrage comme `"Toutes"` vs `"toutes"`).

