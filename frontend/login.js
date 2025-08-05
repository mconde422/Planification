// planification/frontend/login.js
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.username);
      // Correction : Stockage du rôle de l'utilisateur
      localStorage.setItem('role', data.role);
      document.getElementById('message').textContent = "Connexion réussie !";
      window.location.href = 'dashboard.html';
    } else {
      document.getElementById('message').textContent = data.error;
    }
  } catch (err) {
    document.getElementById('message').textContent = 'Erreur de connexion';
  }
});