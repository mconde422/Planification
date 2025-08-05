// planification/backend/middleware/authMiddleware.js

const jwt = require('jsonwebtoken');

function auth(req, res, next) {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Accès refusé, pas de token' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Correction : Ajout du rôle de l'utilisateur dans l'objet req.user
    req.user = { id: decoded.id, role: decoded.role }; 
    next();
  } catch {
    res.status(400).json({ error: 'Token invalide' });
  }
}

module.exports = auth;