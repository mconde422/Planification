//  planification/backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const taskRoutes = require('./routes/tasks');
const adminRoutes = require('./routes/admin');
const path = require('path');

dotenv.config();
const app = express();
// Correction : Ajout de l'origine 'http://127.0.0.1:5500' pour le live server
app.use(cors({
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500'], 
  credentials: true
}));
app.use(express.json());
app.use(helmet());
app.use(express.static(path.join(__dirname, 'frontend')));

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/admin', adminRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connecté'))
  .catch((err) => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT}`));