// Una sola conexión de Knex que comparten el modelo y el resto del código.
const { Model } = require('objection');
const knex = require('knex')(require('./knexfile'));

Model.knex(knex);

module.exports = knex;
