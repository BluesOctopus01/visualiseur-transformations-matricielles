// Les matrices linéaires agissent sur la colonne [x, y]ᵀ.
export function identite() {
  return [
    [1, 0],
    [0, 1],
  ];
}

export function echelleX(k) {
  return [
    [k, 0],
    [0, 1],
  ];
}

export function echelleY(k) {
  return [
    [1, 0],
    [0, k],
  ];
}

export function symetrieX() {
  return [
    [1, 0],
    [0, -1],
  ];
}

export function symetrieY() {
  return [
    [-1, 0],
    [0, 1],
  ];
}

// Les angles sont positifs dans le sens antihoraire.
export function rotation90() {
  return [
    [0, -1],
    [1, 0],
  ];
}

export function rotation180() {
  return [
    [-1, 0],
    [0, -1],
  ];
}

export function rotation270() {
  return [
    [0, 1],
    [-1, 0],
  ];
}

export function homothetie(k) {
  return [
    [k, 0],
    [0, k],
  ];
}

export function translation(a, b) {
  // La troisième coordonnée vaut 1. La dernière colonne ajoute a et b.
  return [
    [1, 0, a],
    [0, 1, b],
    [0, 0, 1],
  ];
}

function enCoordonneesHomogenes(matrice) {
  if (matrice.length === 3) return matrice;

  return [
    [matrice[0][0], matrice[0][1], 0],
    [matrice[1][0], matrice[1][1], 0],
    [0, 0, 1],
  ];
}

function multiplierMatrices(gauche, droite) {
  const produit = [];
  const nombreColonnes = droite[0].length;
  const nombreTermes = droite.length;

  // Pour chaque case C[i][j], on additionne les produits A[i][k] × B[k][j].
  for (let i = 0; i < gauche.length; i++) {
    const ligne = [];
    for (let j = 0; j < nombreColonnes; j++) {
      let somme = 0;
      for (let k = 0; k < nombreTermes; k++) {
        somme += gauche[i][k] * droite[k][j];
      }
      if (!Number.isFinite(somme)) {
        throw new RangeError("Le résultat dépasse les limites du calcul. Réduis les coordonnées ou les paramètres.");
      }
      ligne.push(somme);
    }
    produit.push(ligne);
  }

  return produit;
}

export function composerMatrices(gauche, droite) {
  if (gauche.length === droite.length) {
    return multiplierMatrices(gauche, droite);
  }

  // Avec une translation, les deux transformations doivent être en 3 × 3.
  const gaucheHomogene = enCoordonneesHomogenes(gauche);
  const droiteHomogene = enCoordonneesHomogenes(droite);
  return multiplierMatrices(gaucheHomogene, droiteHomogene);
}

export function transformerPoint(matrice, point) {
  const vecteurColonne = [[point.x], [point.y]];
  if (matrice.length === 3) {
    vecteurColonne.push([1]);
  }

  const resultat = multiplierMatrices(matrice, vecteurColonne);
  return { x: resultat[0][0], y: resultat[1][0] };
}
