const Joi = require('joi');

// Reglas para crear o modificar un país.
// Con label() el mensaje dice "código" con tilde, aunque el campo se llame codigo.
const esquemaPais = Joi.object({
  nombre: Joi.string().trim().min(2).max(100).required().label('nombre'),
  codigo: Joi.string().trim().uppercase().min(2).max(10).required().label('código'),
  capital: Joi.string().trim().max(100).allow('', null).label('capital'),
});

// Mensajes en español para que la vista pueda mostrarlos tal cual
const MENSAJES = {
  'any.required': 'El campo {#label} es obligatorio',
  'string.base': 'El campo {#label} debe ser texto',
  'string.empty': 'El campo {#label} no puede estar vacío',
  'string.min': 'El campo {#label} debe tener al menos {#limit} caracteres',
  'string.max': 'El campo {#label} no puede pasar de {#limit} caracteres',
};

// Devuelve { valor } si todo está bien, o { errores } con el detalle por campo
function validarPais(cuerpo) {
  const { value, error } = esquemaPais.validate(cuerpo || {}, {
    abortEarly: false,
    stripUnknown: true,
    messages: MENSAJES,
    errors: { wrap: { label: false } },
  });

  if (error) {
    const errores = error.details.map((d) => ({
      campo: d.path.join('.'),
      mensaje: d.message,
    }));
    return { errores };
  }

  return { valor: value };
}

module.exports = { validarPais };
