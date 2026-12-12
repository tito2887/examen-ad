// Seed de países. Solo inserta si la tabla está vacía,
// así un reinicio del backend no borra lo que el usuario haya creado.
exports.seed = async function (knex) {
  const [{ total }] = await knex('paises').count({ total: '*' });

  if (Number(total) > 0) {
    console.log('[Seed] La tabla paises ya tiene datos, no se inserta nada');
    return;
  }

  await knex('paises').insert([
    { nombre: 'Ecuador', codigo: 'EC', capital: 'Quito' },
    { nombre: 'Colombia', codigo: 'CO', capital: 'Bogotá' },
    { nombre: 'Perú', codigo: 'PE', capital: 'Lima' },
    { nombre: 'Chile', codigo: 'CL', capital: 'Santiago' },
    { nombre: 'Argentina', codigo: 'AR', capital: 'Buenos Aires' },
    { nombre: 'Brasil', codigo: 'BR', capital: 'Brasilia' },
    { nombre: 'Uruguay', codigo: 'UY', capital: 'Montevideo' },
    { nombre: 'Paraguay', codigo: 'PY', capital: 'Asunción' },
    { nombre: 'Bolivia', codigo: 'BO', capital: 'Sucre' },
    { nombre: 'Venezuela', codigo: 'VE', capital: 'Caracas' },
    { nombre: 'México', codigo: 'MX', capital: 'Ciudad de México' },
    { nombre: 'España', codigo: 'ES', capital: 'Madrid' },
  ]);

  console.log('[Seed] 12 países insertados');
};
