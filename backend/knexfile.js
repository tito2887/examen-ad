// Configuración de Knex para MySQL.
// Todo viene de variables de entorno, nada queda escrito en el código.
// DB_HOST vale "db", que es el nombre del servicio en compose.yaml.
module.exports = {
  client: 'mysql2',
  connection: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  },
  pool: { min: 0, max: 5 },
  // Si no consigue conexión en 5 segundos, falla y la API responde 503
  acquireConnectionTimeout: 5000,
  migrations: {
    directory: './migrations',
  },
  seeds: {
    directory: './seeds',
  },
};
