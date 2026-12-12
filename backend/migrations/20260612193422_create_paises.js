exports.up = function(knex) {
  return knex.schema.createTable('paises', function(table) {
    table.increments('id').primary();
    table.string('nombre', 100).notNullable();
    table.string('codigo', 10).notNullable();
    table.string('capital', 100);
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('paises');
};
