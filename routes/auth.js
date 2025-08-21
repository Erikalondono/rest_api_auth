const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../models/User');

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'username y password son requeridos' });

    const exists = await User.findOne({ username });
    if (exists) return res.status(409).json({ message: 'Usuario ya existe' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, passwordHash });

    return res.status(201).json({ id: user._id, username: user.username, message: 'Registro exitoso' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'username y password son requeridos' });

    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ message: 'Error en la autenticación' });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Error en la autenticación' });

    return res.json({ message: 'Autenticación satisfactoria' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;
