import { dessinerPoints } from "./canva.js";
import { CommandeTransformation, CommandManager } from "./commandes.js";
import {
  echelleX, echelleY, homothetie,
  rotation90, rotation180, rotation270, symetrieX, symetrieY,
  translation,
} from "./matrices.js";
import { Polygone } from "./polygone.js";

const polygone = new Polygone();
const gestionnaire = new CommandManager();

const plan = document.getElementById("plan");
const formulaire = document.getElementById("formXY");
const champX = document.getElementById("numX");
const champY = document.getElementById("numY");
const effacer = document.getElementById("btnReset");
const transformations = document.getElementById("transformations");
const original = document.getElementById("reinitialiserTransformations");
const annuler = document.getElementById("annulerTransformation");
const retablir = document.getElementById("retablirTransformation");
const listeHistorique = document.getElementById("listeHistorique");
const etapeHistorique = document.getElementById("etapeHistorique");
const message = document.getElementById("messageCalcul");

function afficher() {
  message.textContent = "";
  const points = polygone.points;
  const pointsTransformes = gestionnaire.peutAnnuler ? polygone.pointsTransformes : [];
  const echelle = calculerEchelle([...points, ...pointsTransformes]);
  dessinerPoints(plan, points, echelle, pointsTransformes);

  effacer.disabled = points.length === 0;
  transformations.disabled = points.length < 3;
  afficherHistorique();
}

function calculerEchelle(points) {
  let distanceX = 1;
  let distanceY = 1;
  // Le repère reste centré et s'élargit si une forme dépasse.
  for (const point of points) {
    distanceX = Math.max(distanceX, Math.abs(point.x));
    distanceY = Math.max(distanceY, Math.abs(point.y));
  }

  const echelleX = (plan.width / 2 - 24) / distanceX;
  const echelleY = (plan.height / 2 - 24) / distanceY;
  return Math.min(40, echelleX, echelleY);
}

function afficherHistorique() {
  const noms = gestionnaire.noms;
  const etape = gestionnaire.etape;
  const etapes = ["Polygone original", ...noms];
  const elements = etapes.map((nom, indice) => {
    const element = document.createElement("li");
    element.textContent = nom;
    if (indice === etape) element.setAttribute("aria-current", "step");
    if (indice > etape) element.classList.add("etape-future");
    return element;
  });

  listeHistorique.replaceChildren(...elements);
  etapeHistorique.textContent = `Étape ${etape} sur ${noms.length}`;
  annuler.disabled = !gestionnaire.peutAnnuler;
  retablir.disabled = !gestionnaire.peutRetablir;
  original.disabled = noms.length === 0;
}

function viderHistorique() {
  gestionnaire.reinitialiser();
  afficher();
}

formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  polygone.ajouterPoint({ x: champX.valueAsNumber, y: champY.valueAsNumber });
  formulaire.reset();
  // L'ajout d'un sommet modifie le polygone de départ.
  viderHistorique();
});

effacer.addEventListener("click", () => {
  polygone.effacerPoints();
  viderHistorique();
});

original.addEventListener("click", () => {
  polygone.reinitialiser();
  viderHistorique();
});

function effectuerAction(action) {
  try {
    action();
  } catch (erreur) {
    if (!(erreur instanceof RangeError)) throw erreur;
    message.textContent = erreur.message;
    return;
  }

  afficher();
}

annuler.addEventListener("click", () => effectuerAction(() => gestionnaire.undo()));
retablir.addEventListener("click", () => effectuerAction(() => gestionnaire.redo()));

function brancherTransformation(id, creerMatrice, champs = []) {
  const bouton = document.getElementById(id);
  const nom = bouton.textContent.trim();
  bouton.addEventListener("click", () => appliquerTransformation(nom, creerMatrice, champs));
}

function appliquerTransformation(nom, creerMatrice, champs) {
  const valeurs = [];
  for (const champ of champs) {
    if (!champ.reportValidity()) return;
    valeurs.push(champ.valueAsNumber);
  }

  let libelle = nom;
  if (valeurs.length > 0) libelle += ` (${valeurs.join(", ")})`;
  const commande = new CommandeTransformation(libelle, polygone, creerMatrice, valeurs);
  effectuerAction(() => gestionnaire.execute(commande));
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
