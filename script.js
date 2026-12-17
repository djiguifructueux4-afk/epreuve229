// script.js - VERSION EN LIGNE SANS DEMO
// let epreuvesDemo = [];

function getEpreuvesSite() {
  let ajoutees = JSON.parse(localStorage.getItem("epreuves229") || "[]");
  return [...ajoutees, ...epreuvesDemo];
}

function estAbonne() {
  let user = JSON.parse(localStorage.getItem("user229") || "null");
  if (!user || !user.abonne) return false;
  return new Date() < new Date(user.finAbo);
}

function remplirFiltres() {
  let liste = getEpreuvesSite();
  let classes = [...new Set(liste.map(e => e.classe))];
  let matieres = [...new Set(liste.map(e => e.matiere))];
  let selC = document.getElementById("filtre-classe");
  let selM = document.getElementById("filtre-matiere");
  if (!selC) return;
  let valC = selC.value, valM = selM.value;
  selC.innerHTML = '<option value="tout">Toutes les classes</option>' + classes.map(c => `<option value="${c}">${c}</option>`).join("");
  selM.innerHTML = '<option value="tout">Toutes les matières</option>' + matieres.map(m => `<option value="${m}">${m}</option>`).join("");
  selC.value = valC; selM.value = valM;
}

function afficherEpreuves() {
  let liste = getEpreuvesSite();
  let recherche = (document.getElementById("recherche")?.value || "").toLowerCase();
  let fClasse = document.getElementById("filtre-classe")?.value || "tout";
  let fMatiere = document.getElementById("filtre-matiere")?.value || "tout";
  let zone = document.getElementById("liste-epreuves");
  if (!zone) return;
  let abo = estAbonne();
  remplirFiltres();
  let filtre = liste.filter(e => {
    if (fClasse !== "tout" && e.classe !== fClasse) return false;
    if (fMatiere !== "tout" && e.matiere !== fMatiere) return false;
    if (recherche && !(e.titre + e.classe + e.matiere).toLowerCase().includes(recherche)) return false;
    return true;
  });
  if (filtre.length === 0) {
    zone.innerHTML = "<div style='text-align:center;padding:30px;background:white;border-radius:12px;margin:15px'><h3>🚀 Les épreuves arrivent très bientôt !</h3><p>Topologie, Logique, Electromagnétisme, OMP, TEEO...<br>Inscris-toi déjà pour être le premier informé.</p><button class='btn-vert' onclick=\"allerCompte()\">Créer mon compte gratuit</button></div>";
    return;
  }
  zone.innerHTML = "";
  filtre.forEach(e => {
    let bouton = abo
      ? `<a href="${e.fichier}" download><button class="btn-vert">⬇ Télécharger PDF</button></a>`
      : `<button class="btn-vert" onclick="voirAbonnement()">🔒 S'abonner 1000F pour télécharger</button>`;
    zone.innerHTML += `<div class="carte"><b>${e.titre}</b><br>📚 ${e.classe} - ${e.matiere} - ${e.annee}<br>${bouton}</div>`;
  });
}

function choisirType(t) {
  document.getElementById("btn-eleve").classList.toggle("active", t === "eleve");
  document.getElementById("btn-etudiant").classList.toggle("active", t === "etudiant");
  document.getElementById("form-eleve").style.display = t === "eleve" ? "block" : "none";
  document.getElementById("form-etudiant").style.display = t === "etudiant" ? "block" : "none";
}
function inscrireEleve() {
  let tel = document.getElementById("tel-eleve").value;
  let pass = document.getElementById("pass-eleve").value;
  if (tel.length < 8 || pass.length !== 4) { document.getElementById("msg-compte").innerText = "Numéro invalide ou mot de passe 4 chiffres"; return; }
  localStorage.setItem("user229", JSON.stringify({ type: "eleve", identifiant: tel, pass, abonne: false, finAbo: null }));
  document.getElementById("msg-compte").innerText = "Compte créé !";
  setTimeout(() => { fermerCompte(); voirAbonnement(); }, 800);
}
function inscrireEtudiant() {
  let email = document.getElementById("email-etudiant").value;
  let pass = document.getElementById("pass-etudiant").value;
  if (!email.includes("@") || pass.length !== 4) { document.getElementById("msg-compte").innerText = "Email ou NPI invalide"; return; }
  localStorage.setItem("user229", JSON.stringify({ type: "etudiant", identifiant: email, pass, abonne: false, finAbo: null }));
  document.getElementById("msg-compte").innerText = "Compte créé !";
  setTimeout(() => { fermerCompte(); voirAbonnement(); }, 800);
}
function seConnecterEleve() {
  let tel = document.getElementById("tel-eleve").value;
  let pass = document.getElementById("pass-eleve").value;
  let user = JSON.parse(localStorage.getItem("user229") || "null");
  if (user && user.identifiant === tel && user.pass === pass) { fermerCompte(); afficherEpreuves(); }
  else document.getElementById("msg-compte").innerText = "Identifiant incorrect";
}
function seConnecterEtudiant() {
  let email = document.getElementById("email-etudiant").value;
  let pass = document.getElementById("pass-etudiant").value;
  let user = JSON.parse(localStorage.getItem("user229") || "null");
  if (user && user.identifiant === email && user.pass === pass) { fermerCompte(); afficherEpreuves(); }
  else document.getElementById("msg-compte").innerText = "Identifiant incorrect";
}
function allerCompte() {
  let user = JSON.parse(localStorage.getItem("user229") || "null");
  if (user) { alert("Connecté : " + user.identifiant + "\nAbonné : " + (estAbonne() ? "OUI" : "NON")); if (!estAbonne()) voirAbonnement(); }
  else document.getElementById("modal-compte").style.display = "flex";
}
function fermerCompte() { document.getElementById("modal-compte").style.display = "none"; }
function voirAbonnement() {
  let user = JSON.parse(localStorage.getItem("user229") || "null");
  if (!user) { document.getElementById("modal-compte").style.display = "flex"; return; }
  document.getElementById("modal-abo").style.display = "flex";
}
function fermerAbonnement() { document.getElementById("modal-abo").style.display = "none"; }
function demanderAbonnement() {
  let nom = document.getElementById("nom-paiement").value;
  if (!nom) { document.getElementById("msg-abo").innerText = "Mets ton nom"; return; }
  let user = JSON.parse(localStorage.getItem("user229"));
  let fin = new Date(); fin.setMonth(fin.getMonth() + 3);
  user.abonne = true; user.finAbo = fin.toISOString(); user.nomPaiement = nom;
  localStorage.setItem("user229", JSON.stringify(user));
  document.getElementById("msg-abo").innerText = "Abonnement activé !";
  setTimeout(() => { fermerAbonnement(); afficherEpreuves(); }, 1000);
}
function seDeconnecter() { localStorage.removeItem("user229"); location.reload(); }
function ouvrirOublie() { fermerCompte(); document.getElementById("modal-oublie").style.display = "flex"; }
function fermerOublie() { document.getElementById("modal-oublie").style.display = "none"; }
function envoyerCodeReset() {
  let id = document.getElementById("oublie-identifiant").value;
  let user = JSON.parse(localStorage.getItem("user229") || "null");
  if (!user || user.identifiant !== id) { document.getElementById("msg-oublie").innerText = "Aucun compte trouvé"; return; }
  let code = Math.floor(1000 + Math.random() * 9000).toString();
  localStorage.setItem("codeReset229", code);
  document.getElementById("msg-oublie").innerText = "Code démo : " + code;
  document.getElementById("oublie-code").style.display = "block";
  document.getElementById("oublie-nouveau").style.display = "block";
  document.getElementById("btn-reset").style.display = "block";
}
function validerReset() {
  let codeSaisi = document.getElementById("oublie-code").value;
  let nouveau = document.getElementById("oublie-nouveau").value;
  if (codeSaisi !== localStorage.getItem("codeReset229")) { document.getElementById("msg-oublie").innerText = "Code incorrect"; return; }
  if (nouveau.length !== 4) { document.getElementById("msg-oublie").innerText = "4 chiffres"; return; }
  let user = JSON.parse(localStorage.getItem("user229"));
  user.pass = nouveau; localStorage.setItem("user229", JSON.stringify(user));
  document.getElementById("msg-oublie").innerText = "Mot de passe changé !";
  setTimeout(() => { fermerOublie(); }, 1000);
}
afficherEpreuves();
