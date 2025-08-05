// planification/frontend/dashboard.js
const token = localStorage.getItem('token');
const username = localStorage.getItem('username') || 'utilisateur';
const role = localStorage.getItem('role');

if (!token) {
  window.location.href = 'login.html';
} else {
  document.getElementById('bienvenue').textContent = `Bienvenue, ${username} 👋`;
}

let page = 1;
const limit = 5;

async function chargerTaches() {
  const priorite = document.getElementById('filtrePriorite').value;
  const statut = document.getElementById('filtreStatut').value;

  // Correction : Utilisation de l'URL absolue pour appeler le backend
  let url = `http://localhost:5000/api/tasks?page=${page}&limit=${limit}`;
  if (priorite) url += `&priorite=${priorite}`;
  if (statut) url += `&statut=${encodeURIComponent(statut)}`;

  const res = await fetch(url, {
    headers: {
      'Authorization': 'Bearer ' + token
    }
  });

  const data = await res.json();
  afficherTaches(data.tasks);
  document.getElementById('pageActuelle').textContent = `Page ${data.page}`;
}

function afficherTaches(taches) {
  const conteneur = document.getElementById('taches');
  conteneur.innerHTML = '';

  if (taches.length === 0) {
    conteneur.innerHTML = '<p>Aucune tâche trouvée.</p>';
    return;
  }

  taches.forEach(tache => {
    const div = document.createElement('div');
    
    // Correction : Ajout de la gestion des guillemets pour éviter une erreur
    const titre = tache.titre.replace(/'/g, "\\'");
    const description = (tache.description || '').replace(/'/g, "\\'");

    div.innerHTML = `
      <h4>${titre}</h4>
      <p>${description}</p>
      <p>Priorité : ${tache.priorite} | Statut : ${tache.statut}</p>
      <button onclick="afficherFormulaireEdition('${tache._id}', '${titre}', '${description}', '${tache.priorite}', '${tache.statut}')">Modifier</button>
      <button onclick="supprimerTache('${tache._id}')">Supprimer</button>
      <hr>
    `;

    conteneur.appendChild(div);
  });
}

function pagePrecedente() {
  if (page > 1) {
    page--;
    chargerTaches();
  }
}

function pageSuivante() {
  page++;
  chargerTaches();
}

function logout() {
  localStorage.clear();
  window.location.href = 'login.html';
}

// Charger au démarrage
chargerTaches();

// Soumission du formulaire
document.getElementById('formTache').addEventListener('submit', async (e) => {
  e.preventDefault();

  const titre = document.getElementById('titre').value;
  const description = document.getElementById('description').value;
  const priorite = document.getElementById('priorite').value;
  const statut = document.getElementById('statut').value;

  const tache = { titre, description, priorite, statut };

  try {
    // Correction : Utilisation de l'URL absolue
    const res = await fetch('http://localhost:5000/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify(tache)
    });

    if (res.ok) {
      document.getElementById('formTache').reset();
      page = 1;
      chargerTaches();
    } else {
      alert('Erreur lors de l\'ajout de la tâche');
    }
  } catch (err) {
    console.error('Erreur', err);
    alert('Erreur de connexion au serveur');
  }
});

async function supprimerTache(id) {
  if (!confirm("Voulez-vous vraiment supprimer cette tâche ?")) return;

  try {
    // Correction : Utilisation de l'URL absolue
    const res = await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': 'Bearer ' + token
      }
    });

    if (res.ok) {
      chargerTaches();
    } else {
      alert('Erreur lors de la suppression');
    }
  } catch (err) {
    alert('Erreur de connexion');
  }
}

let tacheEnEditionId = null;

function afficherFormulaireEdition(id, titre, description, priorite, statut) {
  tacheEnEditionId = id;
  document.getElementById('editTitre').value = titre;
  document.getElementById('editDescription').value = description;
  document.getElementById('editPriorite').value = priorite;
  document.getElementById('editStatut').value = statut;
  document.getElementById('edition').style.display = 'block';
}

function annulerEdition() {
  document.getElementById('edition').style.display = 'none';
  tacheEnEditionId = null;
}

document.getElementById('formEdition').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!tacheEnEditionId) return;

  const tacheModifiee = {
    titre: document.getElementById('editTitre').value,
    description: document.getElementById('editDescription').value,
    priorite: document.getElementById('editPriorite').value,
    statut: document.getElementById('editStatut').value
  };

  try {
    // Correction : Utilisation de l'URL absolue
    const res = await fetch(`http://localhost:5000/api/tasks/${tacheEnEditionId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify(tacheModifiee)
    });

    if (res.ok) {
      annulerEdition();
      chargerTaches();
    } else {
      alert('Erreur lors de la mise à jour');
    }
  } catch (err) {
    alert('Erreur de connexion');
  }
});