// planification/frontend/register.js
document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const messageElement = document.getElementById('message');

    // Validation du mot de passe (confirmation)
    if (password !== confirmPassword) {
        messageElement.textContent = 'Les mots de passe ne correspondent pas.';
        return; // Arrête l'exécution
    }
    
    // Validation de la longueur du mot de passe
    if (password.length < 8) {
        messageElement.textContent = 'Le mot de passe doit contenir au moins 8 caractères.';
        return; // Arrête l'exécution
    }

    const userData = { username, email, password };
    messageElement.textContent = ''; // Efface le message d'erreur précédent

    try {
        const res = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });

        const data = await res.json();

        if (res.ok) {
            messageElement.textContent = 'Inscription réussie ✅';
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        } else {
            messageElement.textContent = data.error || 'Erreur inconnue';
        }
    } catch (err) {
        messageElement.textContent = 'Erreur de connexion';
    }
});