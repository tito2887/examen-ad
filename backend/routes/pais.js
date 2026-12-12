const express = require('express');
const router = express.Router();
const Pais = require('../models/Pais');
const { validarPais } = require('../validators/pais');

// Revisa que el id de la URL sea un entero positivo
function leerId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    res.status(400).json({ error: 'El id debe ser un número entero positivo' });
    return null;
  }
  return id;
}

// Lista todos los países
router.get('/', async (req, res) => {
  const paises = await Pais.query().orderBy('id');
  res.json(paises);
});

// Detalle de un país
router.get('/:id', async (req, res) => {
  const id = leerId(req, res);
  if (id === null) return;

  const pais = await Pais.query().findById(id);
  if (!pais) {
    return res.status(404).json({ error: 'País no encontrado' });
  }
  res.json(pais);
});

// Crea un país
router.post('/', async (req, res) => {
  const { valor, errores } = validarPais(req.body);
  if (errores) {
    return res.status(400).json({ error: 'Datos inválidos', detalle: errores });
  }

  const repetido = await Pais.query().findOne({ codigo: valor.codigo });
  if (repetido) {
    return res.status(409).json({ error: `Ya existe un país con el código ${valor.codigo}` });
  }

  const nuevo = await Pais.query().insertAndFetch({
    ...valor,
    capital: valor.capital || null,
  });
  res.status(201).json(nuevo);
});

// Modifica un país
router.put('/:id', async (req, res) => {
  const id = leerId(req, res);
  if (id === null) return;

  const existente = await Pais.query().findById(id);
  if (!existente) {
    return res.status(404).json({ error: 'País no encontrado' });
  }

  const { valor, errores } = validarPais(req.body);
  if (errores) {
    return res.status(400).json({ error: 'Datos inválidos', detalle: errores });
  }

  const repetido = await Pais.query().findOne({ codigo: valor.codigo }).whereNot('id', id);
  if (repetido) {
    return res.status(409).json({ error: `Ya existe un país con el código ${valor.codigo}` });
  }

  const actualizado = await Pais.query().patchAndFetchById(id, {
    ...valor,
    capital: valor.capital || null,
    updated_at: new Date(),
  });
  res.json(actualizado);
});

// Elimina un país
router.delete('/:id', async (req, res) => {
  const id = leerId(req, res);
  if (id === null) return;

  const borrados = await Pais.query().deleteById(id);
  if (borrados === 0) {
    return res.status(404).json({ error: 'País no encontrado' });
  }
  res.json({ mensaje: 'País eliminado', id });
});

module.exports = router;
