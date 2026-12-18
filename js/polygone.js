import { composerMatrices, identite, transformerPoint } from "./matrices.js";

// Receiver : connaît les sommets et sait appliquer une matrice au polygone.
export class Polygone {
  #points = [];
  #matriceCumulee = identite();
  #pointsTransformes = [];

  get points() {
    return this.#points;
  }

  get pointsTransformes() {
    return this.#pointsTransformes;
  }

  ajouterPoint(point) {
    this.#points.push(point);
    this.reinitialiser();
  }

  effacerPoints() {
    this.#points.length = 0;
    this.reinitialiser();
  }

  reinitialiser() {
    this.#matriceCumulee = identite();
    this.#pointsTransformes = this.#points;
  }

  appliquerTransformation(matrice) {
    const precedente = this.#matriceCumulee;
    // La nouvelle transformation agit après les précédentes, donc à gauche.
    const suivante = composerMatrices(matrice, precedente);
    this.restaurerMatrice(suivante);
    return precedente;
  }

  restaurerMatrice(matrice) {
    // On calcule tous les sommets avant de modifier l'état.
    const resultat = this.#points.map((point) => transformerPoint(matrice, point));
    this.#matriceCumulee = matrice;
    this.#pointsTransformes = resultat;
  }
}
