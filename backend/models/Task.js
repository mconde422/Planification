// planification/backend/models/Task.js
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  description: String,
  priorite: { type: String, enum: ['basse', 'moyenne', 'haute'], default: 'basse' },
  statut: { type: String, enum: ['en cours', 'terminée'], default: 'en cours' },
  creePar: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);