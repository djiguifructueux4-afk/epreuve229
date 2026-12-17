function ajouter() {
  const titre = document.getElementById('titre').value;
  const classe = document.getElementById('classe').value;
  const matiere = document.getElementById('matiere').value;
  const annee = document.getElementById('annee').value;
  const prix = document.getElementById('prix').value;
  const lien = document.getElementById('lien').value;

  if (!titre || !matiere || !prix) {
    alert('Remplis au moins Titre, Matière et Prix');
    return;
  }

  // Pour l'instant on sauvegarde en local
  let saved = JSON.parse(localStorage.getItem('mes_epreuves') || '[]');
  saved.push({ titre, classe, matiere, annee, prix, fichier: lien || '#' });
  localStorage.setItem('mes_epreuves', JSON.stringify(saved));

  document.getElementById('
