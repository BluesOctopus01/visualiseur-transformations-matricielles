# Visualiseur de transformations matricielles en 2D

Ce projet scolaire, réalisé dans le cadre de mon bachelier, vise à visualiser en temps réel l’effet de transformations matricielles sur un polygone. Le repère cartésien gradué affiche à la fois le polygone original et le résultat des transformations appliquées.

L’application est à réaliser. Ce README décrit son fonctionnement prévu et les résultats attendus pour la démonstration.

## Technologies

- **HTML5 et CSS3** pour la structure et la présentation de l’interface.
- **JavaScript natif** pour la saisie, l’historique et les calculs matriciels.
- **Canvas API** pour dessiner les axes gradués et les deux polygones.

Math.js est facultative dans l’énoncé. Les multiplications matrice-vecteur et matrice-matrice seront implémentées en JavaScript. Le code séparera les calculs matriciels, la gestion de l’interface et le rendu Canvas.

## Utilisation prévue

1. Saisir les coordonnées `(x, y)` d’au moins trois sommets. Les sommets sont reliés dans l’ordre de saisie, puis le dernier est relié au premier. L’énoncé suppose que le polygone est valide.
2. Sélectionner une transformation et renseigner ses paramètres si nécessaire. Une fois la transformation appliquée, le résultat s’affiche immédiatement à côté du tracé original dans le même repère. Le cadrage s’ajuste pour garder les deux tracés visibles.
3. Appliquer d’autres transformations pour les composer. L’historique indique leur ordre d’application et leurs paramètres.
4. Réinitialiser pour retrouver le polygone original et repartir avec un historique vide.

## Modèle mathématique

Chaque sommet est représenté par un vecteur-colonne homogène `p = [x, y, 1]ᵀ`. Chaque transformation est représentée par une matrice 3 × 3, ce qui permet d’inclure la translation dans les compositions. Les lignes des matrices sont séparées par des points-virgules dans le tableau.

| Transformation | Matrice | Coordonnées obtenues |
| --- | --- | --- |
| Échelle horizontale de facteur `k` | `[k 0 0; 0 1 0; 0 0 1]` | `(kx, y)` |
| Échelle verticale de facteur `k` | `[1 0 0; 0 k 0; 0 0 1]` | `(x, ky)` |
| Translation de vecteur `(a, b)` | `[1 0 a; 0 1 b; 0 0 1]` | `(x + a, y + b)` |
| Symétrie par rapport à l’axe des abscisses | `[1 0 0; 0 -1 0; 0 0 1]` | `(x, -y)` |
| Symétrie par rapport à l’axe des ordonnées | `[-1 0 0; 0 1 0; 0 0 1]` | `(-x, y)` |
| Rotation de 90° autour de l’origine | `[0 -1 0; 1 0 0; 0 0 1]` | `(-y, x)` |
| Rotation de 180° autour de l’origine | `[-1 0 0; 0 -1 0; 0 0 1]` | `(-x, -y)` |
| Rotation de 270° autour de l’origine | `[0 1 0; -1 0 0; 0 0 1]` | `(y, -x)` |
| Homothétie de rapport `k` centrée à l’origine | `[k 0 0; 0 k 0; 0 0 1]` | `(kx, ky)` |

Les rotations sont antihoraires dans le repère cartésien. Lors du dessin, la conversion vers les pixels inverse le sens de l’axe vertical puisque les coordonnées Canvas augmentent vers le bas.

On part d’une matrice cumulée `M` égale à l’identité. À chaque nouvelle transformation `T`, on calcule `M ← T × M`, puis on applique `M × p` à chaque sommet original. Pour appliquer `T₁` puis `T₂`, la matrice composée est donc `T₂ × T₁`.

## Exemples pour la démonstration

| Cas | Sommets saisis | Transformations dans l’ordre | Sommets attendus |
| --- | --- | --- | --- |
| Triangle | `(0,0), (2,0), (0,1)` | Échelle horizontale `k = 2` → rotation de 90° → translation `(1,2)` | `(1,2), (1,6), (0,2)` |
| Quadrilatère | `(0,0), (2,0), (2,1), (0,1)` | Symétrie par rapport à l’axe des abscisses → échelle verticale `k = 2` | `(0,0), (2,0), (2,-2), (0,-2)` |
| Translation et rotation | `(0,0), (2,0), (0,1)` | Translation `(2,1)` → rotation de 90° | `(-1,2), (-1,4), (-2,2)` |

Dans le dernier exemple, en appliquant la rotation avant la translation au même triangle, on obtient `(2,1), (2,3), (1,1)`. Les deux séquences illustrent l’effet de l’ordre des transformations.

## Remise

Le deuxième livrable est attendu le **18 décembre 2026** sous la forme d’un lien vers le dépôt GitHub. Le dépôt doit contenir le code source HTML, CSS et JavaScript, des commentaires sur les calculs matriciels et la documentation. La démonstration doit couvrir les trois cas illustrés ci-dessus.

[Consulter l’énoncé du deuxième livrable](enonce_deuxieme_livrable.pdf)
