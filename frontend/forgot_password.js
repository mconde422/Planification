// planification/frontend/forgot_password.js
document.getElementById('forgotPasswordForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const messageElement = document.getElementById('message');

    messageElement.textContent = 'Envoi en cours...';

    try {
        const res = await fetch('http://localhost:5000/api/auth/forgot-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });

        const data = await res.json();
        
        if (res.ok) {
            messageElement.style.color = 'green';
            messageElement.textContent = 'Si cet email existe, un lien de réinitialisation vous a été envoyé.';
        } else {
            messageElement.style.color = 'red';
            messageElement.textContent = data.error || 'Erreur lors de l\'envoi du lien.';
        }
    } catch (err) {
        messageElement.style.color = 'red';
        messageElement.textContent = 'Erreur de connexion au serveur.';
    }
});