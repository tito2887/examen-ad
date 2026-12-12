const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const knex = require('./db');
const paisRoutes = require('./routes/pais');
const { rutaNoEncontrada, manejarErrores } = require('./middleware/errores');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/api', (req, res) => {
  res.json({ mensaje: 'API de paises funcionando' });
});

// Estado del backend y de la conexión con MySQL
app.get('/api/salud', async (req, res) => {
  try {
    await knex.raw('SELECT 1');
    res.json({ backend: 'ok', db: 'conectada' });
  } catch (error) {
    res.status(503).json({
      backend: 'ok',
      db: 'sin conexion',
      detalle: error.code || error.message,
    });
  }
});

app.use('/api/pais', paisRoutes);

// Estos dos van siempre al final
app.use(rutaNoEncontrada);
app.use(manejarErrores);

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// Al arrancar aplico las migraciones y el seed.
// Si MySQL todavía no responde, reintento en lugar de caerme.
async function prepararBD() {
  const intentos = 30;
  for (let i = 1; i <= intentos; i++) {
    try {
      await knex.migrate.latest();
      await knex.seed.run();
      console.log('[DB] Migraciones y seed aplicados');
      return;
    } catch (error) {
      console.log(
        `[DB] Intento ${i}/${intentos} fallido (${error.code || error.message}). Reintento en 3s`
      );
      await esperar(3000);
    }
  }
  console.error('[DB] No se pudo preparar la base de datos');
}

app.listen(PORT, () => {
  console.log(`[API] Escuchando en el puerto ${PORT}`);
  prepararBD();
});
