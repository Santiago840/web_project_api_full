
const { Joi } = require('celebrate');
const validator = require('validator');

// Validar URLs utilizando validator
const validateURL = (value, helpers) => {
  if (validator.isURL(value)) {
    return value;
  }

  return helpers.error('string.uri');
};

module.exports = {
  validateURL,
};
