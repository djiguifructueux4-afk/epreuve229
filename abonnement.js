/ paiement.js - Epreuv/e229 + FedaPay
// Mets ta VRAIE clé publique FedaPay ici
const FEDAPAY_PUBLIC_KEY = "pk_live_TA_CLE_ICI"; // ex: pk_live_xxxx
const MONTANT_ABO = 1000;

function payerAbonnement() {
  let user = JSON.parse(localStorage.getItem("user229") || "null");
  if (!user) { document.getElementById("modal-compte").style.display = "flex"; return; }

  // Si tu n'as pas encore mis ta clé, on passe en mode manuel
  if (FEDAPAY_PUBLIC_KEY.includes("TA_CLE")) {
    alert("Mode démo : Envoie 1000F manuellement sur ton numéro, puis clique sur J'ai payé");
    voirAbonnement();
    return;
  }

  // Mode réel FedaPay - Checkout.js
  FedaPay.init({
    public_key: FEDAPAY_PUBLIC_KEY,
    transaction: {
      amount: MONTANT_ABO,
      description: "Abonnement Epreuve229 - 3 mois - " + user.identifiant,
      callback_url: window.location.href,
      customer: {
        email: user.type === "etudiant" ? user.identifiant : user.identifiant + "@epreuve229.bj",
        firstname: user.identifiant,
        lastname: user.type,
        phone_number: { number: user.type === "eleve" ? user.identifiant : "", country: "bj" }
      }
    }
  }).open();
}

// Quand FedaPay confirme le paiement, on active l'abonnement
function activerApresPaiement() {
  let user = JSON.parse(localStorage.getItem("user229"));
  if (!user) return;
  let fin = new Date(); fin.setMonth(fin.getMonth() + 3);
  user.abonne = true; user.finAbo = fin.toISOString();
  localStorage.setItem("user229", JSON.stringify(user));
  alert("Paiement reçu ! Abonnement activé jusqu'au " + fin.toLocaleDateString());
  afficherEpreuves();
}
