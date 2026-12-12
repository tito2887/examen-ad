// Códigos que indican que MySQL no está disponible
const CODIGOS_CONEXION = [
  'ECONNREFUSED',
  'ENOTFOUND',
  'ETIMEDOUT',
  'ECONNRESET',
  'EAI_AGAIN',
  'EHOSTUNREACH',
  'EPIPE',
  'PROTOCOL_CONNECTION_LOST',
  'PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR',
  'ER_SERVER_SHUTDOWN',
];

function esErrorDeConexion(error) {
  if (CODIGOS_CONEXION.includes(error.code)) return true;
  // mysql2 marca como fatal el error que cierra la conexión
  if (error.fatal === true) return true;
  return /Timeout acquiring a connection|connection is in closed state|Connection lost/i.test(
    error.message || ''
  );
}

// Rutas que no existen
function rutaNoEncontrada(req, res) {
  res.status(404).json({ error: 'Ruta no encontrada' });
}

// Manejador general de errores. Va al final de todo en index.js
function manejarErrores(error, req, res, next) {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'El cuerpo de la petición no es un JSON válido' });
  }

  if (esErrorDeConexion(error)) {
    console.error('[DB] Sin conexión con MySQL:', error.code || error.message);
    return res.status(503).json({
      error: 'La base de datos no está disponible, intenta de nuevo en unos segundos',
    });
  }

  console.error('[API] Error inesperado:', error.message);
  res.status(500).json({ error: 'Error interno del servidor' });
}

module.exports = { rutaNoEncontrada, manejarErrores };
