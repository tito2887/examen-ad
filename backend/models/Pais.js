const { Model } = require('objection');

class Pais extends Model {
  static get tableName() {
    return 'paises';
  }
}

module.exports = Pais;
