// planification/frontend/reset_password.js
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    const form = document.getElementById('resetPasswordForm');
    const loadingMessage = document.getElementById('loadingMessage');
    const messageElement = document.getElementById('message');

    if (!token) {
        loadingMessage.textContent = 'Lien de réinitialisation invalide.';
        return;
    }
    
    // Si un token est présent, on affiche le formulaire
    loadingMessage.style.display = 'none';
    form.style.display = 'block';

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            messageElement.textContent = 'Les mots de passe ne correspondent pas.';
            return;
        }

        if (password.length < 8) {
            messageElement.textContent = 'Le mot de passe doit contenir au moins 8 caractères.';
            return;
        }

        messageElement.textContent = 'Réinitialisation en cours...';

        try {
            const res = await fetch('http://localhost:5000/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, password })
            });

            const data = await res.json();
            
            if (res.ok) {
                messageElement.style.color = 'green';
                messageElement.textContent = data.message + ' Vous pouvez maintenant vous connecter.';
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 3000);
            } else {
                messageElement.style.color = 'red';
                messageElement.textContent = data.error || 'Erreur lors de la réinitialisation.';
            }
        } catch (err) {
            messageElement.style.color = 'red';
            messageElement.textContent = 'Erreur de connexion au serveur.';
        }
    });
});