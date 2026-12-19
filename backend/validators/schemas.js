const { Joi } = require('celebrate');
const { validateURL } = require('./validation');

const cardSchema = Joi.object().keys({
  name: Joi.string().required().min(2).max(30),
  link: Joi.string().required().custom(validateURL),
});

const userSchema = Joi.object().keys({
  name: Joi.string().min(2).max(30),
  about: Joi.string().min(2).max(30),
  avatar: Joi.string().custom(validateURL),
});

const authSchema = Joi.object().keys({
  email: Joi.string().required().email(),
  password: Joi.string().required(),
});

module.exports = {
  cardSchema,
  userSchema,
  authSchema,
};