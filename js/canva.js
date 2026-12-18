export function dessinerPoints(canvas, points, pixelsParUnite, pointsTransformes = []) {
  const contexte = canvas.getContext("2d");
  contexte.clearRect(0, 0, canvas.width, canvas.height);

  contexte.save();
  dessinerRepere(contexte, canvas, pixelsParUnite);
  dessinerForme(contexte, canvas, points, pixelsParUnite, "#172433");
  dessinerForme(contexte, canvas, pointsTransformes, pixelsParUnite, "#1263ac");
  contexte.restore();
}

function convertirEnPixels(canvas, point, pixelsParUnite) {
  const origineX = canvas.width / 2;
  const origineY = canvas.height / 2;

  // Les y du repère montent, alors que les pixels sont comptés vers le bas.
  return {
    x: origineX + point.x * pixelsParUnite,
    y: origineY - point.y * pixelsParUnite,
  };
}

function dessinerRepere(contexte, canvas, pixelsParUnite) {
  const origineX = canvas.width / 2;
  const origineY = canvas.height / 2;

  // Une ligne par unité tant que les lignes restent espacées d'au moins 10 pixels.
  const unitesParLigne = Math.ceil(10 / pixelsParUnite);
  const pixelsParLigne = unitesParLigne * pixelsParUnite;
  const distanceEntreChiffres = unitesParLigne >= 100 ? 60 : 40;
  const lignesEntreChiffres = Math.ceil(distanceEntreChiffres / pixelsParLigne);
  const colonnes = Math.floor(origineX / pixelsParLigne);
  const lignes = Math.floor(origineY / pixelsParLigne);

  contexte.strokeStyle = "#dce4ec";
  contexte.fillStyle = "#4a5b70";
  contexte.font = "12px sans-serif";
  contexte.textAlign = "left";
  contexte.beginPath();

  for (let colonne = -colonnes; colonne <= colonnes; colonne++) {
    if (colonne === 0) continue;

    const x = origineX + colonne * pixelsParLigne;
    contexte.moveTo(x, 0);
    contexte.lineTo(x, canvas.height);
    if (colonne % lignesEntreChiffres === 0 && x < canvas.width - 15) {
      const valeur = colonne * unitesParLigne;
      contexte.fillText(formaterGraduation(valeur), x + 3, origineY + 15);
    }
  }

  contexte.textAlign = "right";
  for (let ligne = -lignes; ligne <= lignes; ligne++) {
    if (ligne === 0) continue;

    const y = origineY - ligne * pixelsParLigne;
    contexte.moveTo(0, y);
    contexte.lineTo(canvas.width, y);
    if (ligne % lignesEntreChiffres === 0 && y < canvas.height - 14) {
      const valeur = ligne * unitesParLigne;
      contexte.fillText(formaterGraduation(valeur), origineX - 6, y + 13);
    }
  }

  contexte.stroke();

  contexte.strokeStyle = "#64748b";
  contexte.beginPath();
  contexte.moveTo(0, origineY);
  contexte.lineTo(canvas.width, origineY);
  contexte.moveTo(origineX, 0);
  contexte.lineTo(origineX, canvas.height);
  contexte.stroke();

  contexte.fillText("0", origineX - 6, origineY + 15);
  contexte.textAlign = "left";
  contexte.fillText("X", canvas.width - 15, origineY - 6);
  contexte.fillText("Y", origineX + 6, 14);
}

function formaterGraduation(valeur) {
  if (!Number.isFinite(valeur)) return "";
  if (Math.abs(valeur) >= 10000) return valeur.toExponential(2);
  return String(valeur);
}

function dessinerForme(contexte, canvas, points, pixelsParUnite, couleur) {
  if (points.length === 0) return;

  const sommets = [];
  for (const point of points) {
    sommets.push(convertirEnPixels(canvas, point, pixelsParUnite));
  }

  contexte.strokeStyle = couleur;
  contexte.fillStyle = couleur;
  contexte.lineWidth = 2;

  if (sommets.length >= 2) {
    const premier = sommets[0];
    contexte.beginPath();
    contexte.moveTo(premier.x, premier.y);

    for (let i = 1; i < sommets.length; i++) {
      const sommet = sommets[i];
      contexte.lineTo(sommet.x, sommet.y);
    }

    if (sommets.length >= 3) contexte.closePath();
    contexte.stroke();
  }

  for (const sommet of sommets) {
    contexte.beginPath();
    contexte.arc(sommet.x, sommet.y, 4, 0, 2 * Math.PI);
    contexte.fill();
  }
}
