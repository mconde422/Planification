// planification/backend/routes/auth.js

const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();
const nodemailer = require('nodemailer'); // Import de nodemailer
const crypto = require('crypto'); // Pour générer des tokens sécurisés

// Inscription
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const hash = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hash, role: 'membre' });
    await newUser.save();
    res.status(201).json({ message: 'Utilisateur enregistré' });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Cet utilisateur ou email existe déjà' });
    }
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Connexion
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Utilisateur non trouvé' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Mot de passe incorrect' });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );
    res.json({ token, username: user.username, role: user.role });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Route de demande de récupération de mot de passe
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    // Pour des raisons de sécurité, on ne dit pas si l'utilisateur existe ou non
    if (!user) {
      return res.json({ message: 'Si cet email existe, un lien a été envoyé.' });
    }
    
    // Générer un token unique pour la réinitialisation
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenExpiry = Date.now() + 3600000; // Expire dans 1 heure

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = resetTokenExpiry;
    await user.save();

    // Configuration de l'envoi d'email
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false, // true pour le port 465, false pour les autres ports standards
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      to: user.email,
      from: process.env.EMAIL_USER,
      subject: 'Réinitialisation de votre mot de passe',
      text: `Vous avez demandé à réinitialiser votre mot de passe.\n\n` +
            `Veuillez cliquer sur ce lien pour continuer : \n\n` +
            `http://localhost:5500/reset_password.html?token=${resetToken}\n\n` +
            `Ce lien expirera dans une heure. Si vous n'avez pas demandé ceci, veuillez ignorer cet email.`
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: 'Si cet email existe, un lien a été envoyé.' });
    
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Route de réinitialisation du mot de passe
router.post('/reset-password', async (req, res) => {
  const { token, password } = req.body;
  try {
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ error: 'Le lien est invalide ou a expiré.' });
    }
    
    // Hacher le nouveau mot de passe et sauvegarder
    const newPasswordHash = await bcrypt.hash(password, 10);
    user.password = newPasswordHash;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: 'Mot de passe réinitialisé avec succès.' });

  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;