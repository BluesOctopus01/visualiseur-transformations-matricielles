import { dessinerPoints } from "./canva.js";
import {
  composerMatrices, echelleX, echelleY, homothetie, identite,
  rotation90, rotation180, rotation270, symetrieX, symetrieY,
  transformerPoint, translation,
} from "./matrices.js";

const points = [];
const historique = [];
let matriceCumulee = identite();
let pointsTransformes = [];

const plan = document.getElementById("plan");
const formulaire = document.getElementById("formXY");
const champX = document.getElementById("numX");
const champY = document.getElementById("numY");
const effacer = document.getElementById("btnReset");
const transformations = document.getElementById("transformations");
const original = document.getElementById("reinitialiserTransformations");
const listeHistorique = document.getElementById("transformationsAppliquees");
const message = document.getElementById("messageCalcul");

function afficher() {
  let distanceX = 1;
  let distanceY = 1;
  // Le repère reste centré et s'élargit si une forme dépasse.
  for (const point of [...points, ...pointsTransformes]) {
    distanceX = Math.max(distanceX, Math.abs(point.x));
    distanceY = Math.max(distanceY, Math.abs(point.y));
  }
  const echelle = Math.min(40, (plan.width / 2 - 24) / distanceX, (plan.height / 2 - 24) / distanceY);
  dessinerPoints(plan, points, echelle, pointsTransformes);

  effacer.disabled = points.length === 0;
  transformations.disabled = points.length < 3;
  original.disabled = historique.length === 0;
  listeHistorique.textContent = historique.join(" → ") || "Aucune transformation";
}

function reinitialiser() {
  matriceCumulee = identite();
  pointsTransformes = [];
  historique.length = 0;
  message.textContent = "";
  afficher();
}

formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  points.push({ x: champX.valueAsNumber, y: champY.valueAsNumber });
  formulaire.reset();
  // L'ajout d'un sommet modifie le polygone de départ.
  reinitialiser();
});

effacer.addEventListener("click", () => {
  points.length = 0;
  reinitialiser();
});

original.addEventListener("click", reinitialiser);

function brancherTransformation(id, creerMatrice, champs = []) {
  const bouton = document.getElementById(id);
  bouton.addEventListener("click", () => {
    const valeurs = [];
    for (const champ of champs) {
      if (!champ.reportValidity()) return;
      valeurs.push(champ.valueAsNumber);
    }

    try {
      // La nouvelle transformation agit après les précédentes, donc à gauche.
      const matrice = composerMatrices(creerMatrice(...valeurs), matriceCumulee);
      const resultat = points.map((point) => transformerPoint(matrice, point));
      matriceCumulee = matrice;
      pointsTransformes = resultat;
    } catch (erreur) {
      if (!(erreur instanceof RangeError)) throw erreur;
      message.textContent = erreur.message;
      return;
    }

    let nom = bouton.textContent.trim();
    if (valeurs.length > 0) nom += ` (${valeurs.join(", ")})`;
    historique.push(nom);
    message.textContent = "";
    afficher();
  });
}

const facteur = document.getElementById("facteur");
const deplacementX = document.getElementById("translationX");
const deplacementY = document.getElementById("translationY");

brancherTransformation("echelleX", echelleX, [facteur]);
brancherTransformation("echelleY", echelleY, [facteur]);
brancherTransformation("translation", translation, [deplacementX, deplacementY]);
brancherTransformation("symetrieX", symetrieX);
brancherTransformation("symetrieY", symetrieY);
brancherTransformation("rotation90", rotation90);
brancherTransformation("rotation180", rotation180);
brancherTransformation("rotation270", rotation270);
brancherTransformation("homothetie", homothetie, [facteur]);

afficher();
