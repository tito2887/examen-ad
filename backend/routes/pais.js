const express = require('express');
const router = express.Router();
const Pais = require('../models/Pais');

router.get('/', async (req, res) => {
  try {
    const paises = await Pais.query();
    res.json(paises);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const nuevo = await Pais.query().insert(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
