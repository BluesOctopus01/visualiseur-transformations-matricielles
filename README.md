# Visualiseur de transformations matricielles en 2D

Ce projet de cours affiche un polygone et le résultat de ses transformations dans le même repère cartésien. Il utilise HTML, CSS, JavaScript et Canvas.

## Lancer l’application

Depuis la racine du dépôt, lance un serveur local avec Python 3.

```sh
python3 -m http.server 8000
```

Ouvre ensuite `http://localhost:8000` dans le navigateur.

## Utilisation

1. Saisis au moins trois sommets. Le contour suit l’ordre de saisie.
2. Renseigne le facteur ou le déplacement si nécessaire, puis clique sur une transformation. Elle s’applique immédiatement et rejoint l’historique.
3. Clique sur d’autres transformations pour les composer. Le repère s’ajuste pour garder les deux formes visibles.
4. **Annuler** et **Rétablir** parcourent les étapes. L’étape courante est en gras et les étapes grisées peuvent être rétablies. Si tu appliques une nouvelle transformation après une annulation, elle remplace les étapes qui suivaient.
5. **Revenir à l’original** conserve les sommets et efface l’historique. **Effacer les points** permet de saisir un autre polygone. Ajouter un sommet réinitialise également les transformations.

## Structure du projet

| Fichier | Rôle |
| --- | --- |
| `index.html` | Formulaire, canvas et boutons. |
| `css/style.css` | Mise en page et styles. |
| `js/app.js` | Lit la saisie, crée les commandes et met l’affichage à jour. |
| `js/commandes.js` | Définit le contrat des commandes, la commande de transformation et le gestionnaire d’historique. |
| `js/polygone.js` | Conserve les sommets et applique ou restaure la matrice cumulée. |
| `js/matrices.js` | Construit les matrices du cours, les multiplie et les applique aux points. |
| `js/canva.js` | Dessine le repère et les deux polygones. |

## Historique et pattern Command

`app.js` joue le rôle de **Client**. À chaque clic, il crée une `CommandeTransformation` (**ConcreteCommand**) avec la fonction du cours et une copie de ses paramètres. Le `CommandManager` (**Invoker**) utilise le contrat `execute()` et `undo()` et déplace l’étape courante après une action réussie.

Le `Polygone` (**Receiver**) calcule tous les nouveaux sommets avant de modifier son état. La commande mémorise la matrice cumulée précédente pour la restaurer lors d’une annulation, même après une homothétie de rapport zéro. Un rétablissement réexécute la commande avec ses paramètres d’origine.

## Explication des calculs

| Transformation | Matrice | Point obtenu |
| --- | --- | --- |
| Échelle X | `[k 0 / 0 1]` | `(kx, y)` |
| Échelle Y | `[1 0 / 0 k]` | `(x, ky)` |
| Symétrie autour de X | `[1 0 / 0 −1]` | `(x, −y)` |
| Symétrie autour de Y | `[−1 0 / 0 1]` | `(−x, y)` |
| Rotation de 90° | `[0 −1 / 1 0]` | `(−y, x)` |
| Rotation de 180° | `[−1 0 / 0 −1]` | `(−x, −y)` |
| Rotation de 270° | `[0 1 / −1 0]` | `(y, −x)` |
| Homothétie | `[k 0 / 0 k]` | `(kx, ky)` |
| Translation | `[1 0 a / 0 1 b / 0 0 1]` | `(x + a, y + b)` |

Le signe `/` sépare les lignes. Les rotations sont antihoraires autour de l’origine. Les matrices 2 × 2 agissent sur la colonne `[x, y]ᵀ`. La translation utilise la colonne homogène `[x, y, 1]ᵀ`. Pour composer une matrice linéaire et une translation, on ajoute une ligne et une colonne à la matrice linéaire, avec un 1 dans le coin inférieur droit.

Dans `multiplierMatrices`, les indices `i` et `j` choisissent une case du résultat. La boucle `k` additionne les produits de la ligne `i` et de la colonne `j`. Pour appliquer d’abord `T₁`, puis `T₂`, le programme calcule `T₂ × T₁`. La matrice cumulée est appliquée aux sommets d’origine après chaque clic.

Dans Canvas, les ordonnées augmentent vers le bas. La conversion `centreY − y × échelle` dessine donc les ordonnées positives vers le haut.

### Coût du calcul

Pour deux matrices carrées de taille `d`, on calcule `d²` cases de `d` termes chacune. Le produit coûte `O(d³)` en temps et le résultat occupe `O(d²)` en mémoire. Ici, `d` vaut 2 ou 3, donc chaque produit matriciel a un coût constant. Chaque étape fait un produit de matrices et vérifie que le résultat reste calculable pour chacun des sommets. Cadrer et dessiner les formes demande aussi un parcours de leurs sommets.

### À expliquer à l’oral

Pour `P = (2,1)`, une rotation de 90° donne `(−1,2)`. Une translation de `(3,−2)` donne ensuite `(2,0)`. La matrice cumulée est le produit `T × R`. Comme le point est une colonne, la rotation agit en premier, à droite du produit.

## Exemples pour la démonstration

| Cas | Sommets saisis | Transformations dans l’ordre | Sommets attendus |
| --- | --- | --- | --- |
| Triangle | `(0,0), (2,0), (0,1)` | Échelle horizontale `k = 2` → rotation de 90° → translation `(1,2)` | `(1,2), (1,6), (0,2)` |
| Quadrilatère | `(0,0), (2,0), (2,1), (0,1)` | Symétrie par rapport à l’axe des abscisses → échelle verticale `k = 2` | `(0,0), (2,0), (2,-2), (0,-2)` |
| Translation et rotation | `(0,0), (2,0), (0,1)` | Translation `(2,1)` → rotation de 90° | `(-1,2), (-1,4), (-2,2)` |

Dans le dernier exemple, en appliquant la rotation avant la translation au même triangle, on obtient `(2,1), (2,3), (1,1)`. Les deux séquences illustrent l’effet de l’ordre des transformations.

## Remise

Le deuxième livrable est attendu le **18 décembre 2026** sous la forme d’un lien vers le dépôt GitHub. Le dépôt doit contenir le code source HTML, CSS et JavaScript, des commentaires sur les calculs matriciels et la documentation. La démonstration doit couvrir les trois cas illustrés ci-dessus.

[Consulter l’énoncé du deuxième livrable](docs/enonce_deuxieme_livrable.pdf)
