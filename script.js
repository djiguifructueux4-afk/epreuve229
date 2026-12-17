// Liste des épreuves - Tu peux modifier ici
const epreuves = [
  { titre: "Maths BEPC 2024", classe: "BEPC", matiere: "Maths", annee: "2024", prix: 500, fichier: "#" },
  { titre: "Français BAC A2 2024", classe: "BAC", matiere: "Français", annee: "2024", prix: 500, fichier: "#" },
  { titre: "Physique BAC D 2023", classe: "BAC", matiere: "Physique", annee: "2023", prix: 500, fichier: "#" },
  { titre: "Anglais BEPC 2023", classe: "BEPC", matiere: "Anglais", annee: "2023", prix: 500, fichier: "#" },
  { titre: "Histoire-Géo CEPE 2024", classe: "CEPE", matiere: "Histoire-Géo", annee: "2024", prix: 300, fichier: "#" },
  { titre: "SVT BAC D 2024", classe: "BAC", matiere: "SVT", annee: "2024", prix: 500, fichier: "#" },
];

const list = document.getElementById('epreuves-list');
const searchInput = document.getElementById('search');
let currentFilter = 'all';

function afficher(filter = 'all', search = '') {
  list.innerHTML = '';
  const filtered = epreuves.filter(e => {
    const matchFilter = filter === 'all' || e.classe === filter;
    const matchSearch = (e.titre + e.matiere + e.classe).toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });
  if (filtered.length === 0) {
    list.innerHTML = '<p style="text-align:center;padding:20px;">Aucune épreuve trouvée.</p>';
    return;
  }
  filtered.forEach(e => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <div>
        <h3>${e.titre}</h3>
        <p>${e.matiere} • ${e.classe} • ${e.annee} • ${e.prix} FCFA</p>
      </div>
      <a class="btn" href="paiement.html?titre=${encodeURIComponent(e.titre)}&prix=${e.prix}">Télécharger</a>
    `;
    list.appendChild(div);
  });
}

if (searchInput) {
  searchInput.addEventListener('input', (e) => afficher(currentFilter, e.target.value));
}
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    afficher(currentFilter, searchInput ? searchInput.value : '');
  });
});

afficher();
