// planification/backend/routes/admin.js

const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Le modèle est importé, pas redéfini
const auth = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');

// Obtenir tous les utilisateurs (sauf le mot de passe)
router.get('/members', auth, adminOnly, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Supprimer un membre
router.delete('/members/:id', auth, adminOnly, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Utilisateur supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la suppression' });
  }
});

// Modifier le rôle d'un utilisateur
router.put('/members/:id/role', auth, adminOnly, async (req, res) => {
  const { role } = req.body;
  if (!['admin', 'membre'].includes(role)) {
    return res.status(400).json({ error: 'Rôle invalide' });
  }

  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;