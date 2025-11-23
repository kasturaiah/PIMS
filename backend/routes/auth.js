const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Simple auth (hardcoded for demo)
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'password') {
    const token = jwt.sign({ user: 'admin' }, process.env.JWT_SECRET);
    res.json({ token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

module.exports = router;