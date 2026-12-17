ADMIN_USER const= "admin";
const ADMIN_PASS = "1234";

function getEpreuves() {
  return JSON.parse(localStorage.getItem("epreuves229") || "[]");
}
function saveEpreuves(l) { localStorage.setItem("epreuves229", JSON.stringify(l)); }

function loginAdmin() {
  let u = document.getElementById("admin-user").value;
  let p = document.getElementById("admin-pass").value;
  if (u === ADMIN_USER && p === ADMIN_PASS) {
    localStorage.setItem("admin229", "connecte");
    afficherPanel();
  } else document.getElementById("msg-admin").innerText = "Mauvais identifiant";
}
function logoutAdmin() { localStorage.removeItem("admin229"); location.reload(); }
function afficherPanel() {
  document.getElementById("login-admin").style.display = "none";
  document.getElementById("panel-admin").style.display = "block";
  afficherListeAdmin();
}
function ajouterEpreuve() {
  let titre = document.getElementById("titre").value.trim();
  let classe = document.getElementById("classe").value.trim();
  let matiere = document.getElementById("matiere").value.trim();
  let annee = document.getElementById("annee").value.trim();
  let fichier = document.getElementById("fichier").value.trim();
  if (!titre || !classe || !matiere || !fichier) {
    document.getElementById("msg-ajout").innerText = "Remplis Titre, Classe, Matière et Fichier";
    return;
  }
  let liste = getEpreuves();
  liste.unshift({ titre, classe, matiere, annee, fichier, cat: classe });
  saveEpreuves(liste);
  document.getElementById("msg-ajout").innerText = "✅ Ajouté : " + titre;
  document.getElementById("titre").value = "";
  document.getElementById("fichier").value = "";
  afficherListeAdmin();
}
function supprimerEpreuve(i) {
  let liste = getEpreuves();
  liste.splice(i, 1);
  saveEpreuves(liste);
  afficherListeAdmin();
}
function afficherListeAdmin() {
  let liste = getEpreuves();
  let recherche = (document.getElementById("recherche-admin")?.value || "").toLowerCase();
  document.getElementById("nb-epreuves").innerText = liste.length;
  let zone = document.getElementById("liste-admin");
  zone.innerHTML = "";
  liste.forEach((e, i) => {
    if (recherche && !(e.titre + e.classe + e.matiere).toLowerCase().includes(recherche)) return;
    zone.innerHTML += `<div class="carte"><b>${e.titre}</b><br>📚 ${e.classe} - ${e.matiere} - ${e.annee}<br>📄 ${e.fichier}<br><button class="btn-rouge" onclick="supprimerEpreuve(${i})">Supprimer</button></div>`;
  });
  if (zone.innerHTML === "") zone.innerHTML = "<p>Aucune épreuve pour le moment. Ajoute la première ci-dessus.</p>";
}
if (localStorage.getItem("admin229") === "connecte") 
