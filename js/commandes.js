/**
 * Contrat des commandes manipulées par CommandManager.
 * @typedef {object} Command
 * @property {string} nom
 * @property {() => void} execute
 * @property {() => void} undo
 */

/** @implements {Command} */
export class CommandeTransformation {
  #polygone;
  #creerMatrice;
  #parametres;
  #matricePrecedente;

  constructor(nom, polygone, creerMatrice, parametres) {
    this.nom = nom;
    this.#polygone = polygone;
    this.#creerMatrice = creerMatrice;
    this.#parametres = [...parametres];
  }

  execute() {
    const matrice = this.#creerMatrice(...this.#parametres);
    this.#matricePrecedente = this.#polygone.appliquerTransformation(matrice);
  }

  undo() {
    // La matrice précédente reste disponible même après une homothétie de rapport zéro.
    this.#polygone.restaurerMatrice(this.#matricePrecedente);
  }
}

// Invoker : ne connaît que le contrat Command.
export class CommandManager {
  /** @type {Command[]} */
  #historique = [];
  #etape = 0;

  get etape() {
    return this.#etape;
  }

  get noms() {
    return this.#historique.map((commande) => commande.nom);
  }

  get peutAnnuler() {
    return this.#etape > 0;
  }

  get peutRetablir() {
    return this.#etape < this.#historique.length;
  }

  /** @param {Command} commande */
  execute(commande) {
    // Si l'exécution échoue, l'historique et les commandes à rétablir restent intacts.
    commande.execute();
    this.#historique.length = this.#etape;
    this.#historique.push(commande);
    this.#etape++;
  }

  undo() {
    if (!this.peutAnnuler) return;

    this.#historique[this.#etape - 1].undo();
    this.#etape--;
  }

  redo() {
    if (!this.peutRetablir) return;

    this.#historique[this.#etape].execute();
    this.#etape++;
  }

  reinitialiser() {
    this.#historique.length = 0;
    this.#etape = 0;
  }
}
