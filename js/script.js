// ===== MENU =====
// ===== HEADER =====
const boutonMenu = document.querySelector(".boutonNav");
const navLinks = document.querySelector(".navLinks");
const icon = document.getElementById("menuBtn");
boutonMenu.addEventListener("click", () => {
   navLinks.classList.toggle("active")
   if (icon.classList.contains("fa-bars-staggered")) {
      icon.classList.remove("fa-bars-staggered");
      icon.classList.add("fa-xmark");
   } else {
      icon.classList.add("fa-bars-staggered");
      icon.classList.remove("fa-xmark");

   }

})
// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====

const formulaire = document.getElementById("formulaireSol");
const listeCultures = document.getElementById("culture");
const messageErreur = document.getElementById("messageErreur");
const carteVerdict = document.getElementById("carteVerdict");
const pastilleVerdict = document.getElementById("pastilleVerdict");
const texteVerdict = document.getElementById("texteVerdict");
const pastilleApports = document.getElementById("pastilleApports");
const texteApports = document.getElementById("texteApports");

if (listeCultures) {
  
   for (let i = 0; i < besoinsCultures.length; i++) {
      const option = document.createElement("option");
      option.value = besoinsCultures[i].id;
      option.textContent = besoinsCultures[i].nom;
      listeCultures.appendChild(option);
   }

   
   formulaire.addEventListener("submit", testerSol);
}

function afficherErreur(texte) {
   messageErreur.textContent = texte;
   messageErreur.hidden = false;
}

function testerSol(evenement) {
   evenement.preventDefault();     x
   messageErreur.hidden = true;

   
   let culture = null;
   for (let i = 0; i < besoinsCultures.length; i++) {
      if (besoinsCultures[i].id === listeCultures.value) {
         culture = besoinsCultures[i];
      }
   }
   if (culture === null) {
      afficherErreur("Choisissez une culture.");
      return;
   }

   
   const champs = ["ph", "sable", "argile", "azote", "phosphore", "potassium", "matiereOrganique", "surface"];
   const sol = {};
   for (let i = 0; i < champs.length; i++) {
      const valeur = document.getElementById(champs[i]).value;
      if (valeur === "" || isNaN(Number(valeur))) {
         afficherErreur("Renseignez tous les champs avec des nombres.");
         return;
      }
      sol[champs[i]] = Number(valeur);
   }

   if (sol.sable + sol.argile > 100) {
      afficherErreur("Sable + argile ne peut pas dépasser 100 %.");
      return;
   }
   if (sol.surface <= 0) {
      afficherErreur("La surface doit être supérieure à 0.");
      return;
   }

   afficherResultat(culture, sol);
}

function afficherResultat(culture, sol) {
  
   const phOk = sol.ph >= culture.phMin && sol.ph <= culture.phMax;
   const matiereOk = sol.matiereOrganique >= culture.matiereOrganiqueMin;

   if (!phOk) {
      carteVerdict.className = "carte-resultat verdict-defavorable";
      pastilleVerdict.textContent = "Réussite compromise";
      texteVerdict.innerHTML = "<p>Le pH du sol (" + sol.ph + ") n'est pas adapté : il doit être entre " +
         culture.phMin + " et " + culture.phMax + ".</p>";
   } else if (!matiereOk) {
      carteVerdict.className = "carte-resultat verdict-prudence";
      pastilleVerdict.textContent = "Réussite possible avec précautions";
      texteVerdict.innerHTML = "<p>La matière organique est faible : apportez du compost.</p>";
   } else {
      carteVerdict.className = "carte-resultat verdict-favorable";
      pastilleVerdict.textContent = "Bonne probabilité de réussite";
      texteVerdict.innerHTML = "<p>Le sol convient à cette culture.</p>";
   }

   const azoteHa = Math.max(0, culture.azote - sol.azote);
   const phosphoreHa = Math.max(0, culture.phosphore - sol.phosphore);
   const potassiumHa = Math.max(0, culture.potassium - sol.potassium);
   const surface = sol.surface;

   pastilleApports.textContent = "Apports à prévoir";
   texteApports.innerHTML =
      '<table class="tableau-apports">' +
      "<tr><th>Élément</th><th>kg/ha</th><th>Parcelle (" + surface + " ha), kg</th></tr>" +
      "<tr><td>Azote (N)</td><td>" + azoteHa.toFixed(1) + "</td><td>" + (azoteHa * surface).toFixed(1) + "</td></tr>" +
      "<tr><td>Phosphore (P₂O₅)</td><td>" + phosphoreHa.toFixed(1) + "</td><td>" + (phosphoreHa * surface).toFixed(1) + "</td></tr>" +
      "<tr><td>Potassium (K₂O)</td><td>" + potassiumHa.toFixed(1) + "</td><td>" + (potassiumHa * surface).toFixed(1) + "</td></tr>" +
      "</table>" +
      "<p>Faites valider ces apports par un technicien avant de fertiliser.</p>";
}


// ===== HORIZONS DU SOL (pages/fosse.html) =====



// ===== HORIZONS DU SOL (page fosse) =====

const horizonsSol = [
   { lettre: "O", prof: "0 à 5 cm", debut: 0, hauteur: 7,
     nom: "Horizon O : la litière",
     desc: "Feuilles, tiges et débris végétaux qui se décomposent à la surface.",
     points: ["Matière organique peu décomposée", "Beaucoup de vie : insectes, champignons", "Souvent mince dans les sols tropicaux cultivés"],
     agri: "Protège le sol du soleil et de la pluie. Un paillage joue le même rôle." },
   { lettre: "A", prof: "5 à 30 cm", debut: 7, hauteur: 27,
     nom: "Horizon A : la surface minérale",
     desc: "Mélange de minéraux et d'humus. C'est la couche où vivent les racines des cultures.",
     points: ["Structure grumeleuse", "Racines fines abondantes", "Couleur sombre liée à l'humus"],
     agri: "La couche la plus travaillée par les cultures. Sa fertilité dépend surtout de sa matière organique." },
   { lettre: "E", prof: "30 à 45 cm", debut: 34, hauteur: 15,
     nom: "Horizon E : la couche lessivée",
     desc: "L'eau y a entraîné l'argile et le fer vers le bas. Elle est plus claire et plus pauvre.",
     points: ["Couleur pâle, parfois grisâtre", "Texture souvent plus sableuse", "Absent dans de nombreux sols"],
     agri: "Pauvre en éléments nutritifs. Les racines y trouvent peu à manger." },
   { lettre: "B", prof: "45 à 100 cm", debut: 49, hauteur: 17.5,
     nom: "Horizon B : l'accumulation",
     desc: "L'argile et le fer venus du dessus s'y accumulent. Souvent rouge ou orange.",
     points: ["Plus argileux, plus compact", "Couleur rouge ou jaune (fer)", "Retient l'eau et les nutriments"],
     agri: "Réserve d'eau pour les racines profondes. S'il est trop compact, il freine leur descente." },
   { lettre: "C", prof: "100 à 150 cm", debut: 66.5, hauteur: 15.5,
     nom: "Horizon C : la roche altérée",
     desc: "Roche mère en cours de désagrégation. Elle donnera le sol de demain.",
     points: ["Fragments de roche visibles", "Peu de vie, peu de racines", "Garde les traces de la roche d'origine"],
     agri: "Peu utile aux racines, mais elle détermine les minéraux du sol au-dessus." },
   { lettre: "R", prof: "Au-delà", debut: 82, hauteur: 18,
     nom: "Horizon R : la roche mère",
     desc: "La roche dure, non altérée, sur laquelle le sol s'est formé.",
     points: ["Roche compacte", "Aucune racine", "Limite basse de la fosse"],
     agri: "Quand elle est proche de la surface, le sol est peu profond et les cultures souffrent de la sécheresse." }
];
const zoneHorizons = document.getElementById("fo-bandes-clic");

if (zoneHorizons) {
   function afficherHorizon(i) {
      const h = horizonsSol[i];
      zoneHorizons.classList.add("choix");
      [...zoneHorizons.children].forEach((b, j) => b.setAttribute("aria-pressed", j === i));
      document.getElementById("fo-prof").textContent = h.prof;
      document.getElementById("fo-nom").textContent = h.nom;
      document.getElementById("fo-desc").textContent = h.desc;
      document.getElementById("fo-agri").textContent = h.agri;
      document.getElementById("fo-liste").innerHTML = h.points.map(p => `<li>${p}</li>`).join("");
   }

   horizonsSol.forEach((h, i) => {
      const bouton = document.createElement("button");
      bouton.className = "fo-bande";
      bouton.style.cssText = `top:${h.debut}%;height:${h.hauteur}%`;
      bouton.setAttribute("aria-label", h.nom);
      bouton.innerHTML = `<span class="fo-pastille">${h.lettre}<small>${h.prof}</small></span>`;
      bouton.addEventListener("click", () => afficherHorizon(i));
      zoneHorizons.appendChild(bouton);
   });

   afficherHorizon(1);
}












// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====
