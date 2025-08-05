// planification/backend/routes/tasks.js

const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const auth = require('../middleware/authMiddleware');

// Créer une tâche
router.post('/', auth, async (req, res) => {
  try {
    const task = new Task({ ...req.body, creePar: req.user.id });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la création' });
  }
});

// Lire les tâches avec pagination et filtre
router.get('/', auth, async (req, res) => {
  const { page = 1, limit = 5, priorite, statut } = req.query;
  const filtre = { creePar: req.user.id };

  if (priorite) filtre.priorite = priorite;
  if (statut) filtre.statut = statut;

  try {
    const total = await Task.countDocuments(filtre);
    const tasks = await Task.find(filtre)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ total, page: parseInt(page), tasks });
  } catch {
    res.status(500).json({ error: 'Erreur lors du chargement des tâches' });
  }
});

// Modifier une tâche
router.put('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, creePar: req.user.id },
      req.body,
      { new: true }
    );
    res.json(task);
  } catch {
    res.status(500).json({ error: 'Erreur de mise à jour' });
  }
});

// Supprimer une tâche
router.delete('/:id', auth, async (req, res) => {
  try {
    await Task.findOneAndDelete({ _id: req.params.id, creePar: req.user.id });
    res.json({ message: 'Tâche supprimée' });
  } catch {
    res.status(500).json({ error: 'Erreur de suppression' });
  }
});

module.exports = router;
