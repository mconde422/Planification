// planification/frontend/admin.js

const token = localStorage.getItem('token');
const role = localStorage.getItem('role');

// Si pas admin → retour au dashboard
if (!token || role !== 'admin') {
  window.location.href = 'dashboard.html';
}

// Correction : Utilisation de l'URL absolue pour toutes les requêtes API
const API_URL = 'http://localhost:5000/api/admin';

fetch(`${API_URL}/members`, {
  headers: { Authorization: `Bearer ${token}` }
})
.then(res => res.json())
.then(data => {
  const tbody = document.getElementById('userTable');
  tbody.innerHTML = '';
  data.forEach(user => {
    const tr = document.createElement('tr');

    const roleSelect = `
      <select onchange="changeRole('${user._id}', this.value)">
        <option value="membre" ${user.role === 'membre' ? 'selected' : ''}>Membre</option>
        <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Admin</option>
      </select>
    `;

    tr.innerHTML = `
      <td>${user.username}</td>
      <td>${user.email}</td>
      <td>${roleSelect}</td>
      <td>
        <button onclick="deleteUser('${user._id}')">Supprimer</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
});

function deleteUser(id) {
  if (!confirm("Supprimer cet utilisateur ?")) return;

  fetch(`${API_URL}/members/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    location.reload();
  });
}

function changeRole(userId, newRole) {
  fetch(`${API_URL}/members/${userId}/role`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ role: newRole })
  })
  .then(res => res.json())
  .then(data => {
    alert(`Rôle mis à jour pour ${data.username} : ${data.role}`);
  });
}


function logout() {
  localStorage.clear();
  window.location.href = 'login.html';
}