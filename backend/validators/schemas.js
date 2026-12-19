const { Joi } = require('celebrate');
const { validateURL } = require('./validation');

const cardSchema = Joi.object().keys({
  name: Joi.string().required().min(2).max(30),
  link: Joi.string().required().custom(validateURL),
});

const cardIdSchema = Joi.object().keys({
  cardId: Joi.string().hex().length(24).required(),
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

// Validar el ID de usuario en los parámetros de la URL
const userIdSchema = Joi.object().keys({
  userId: Joi.string().hex().length(24).required(),
});

// Validar la actualización del perfil
const updateUserSchema = Joi.object().keys({
  name: Joi.string().required().min(2).max(30),
  about: Joi.string().required().min(2).max(30),
});

// Validar la actualización del avatar
const updateAvatarSchema = Joi.object().keys({
  avatar: Joi.string().required().custom(validateURL),
});

module.exports = {
  cardSchema,
  cardIdSchema,
  userSchema,
  authSchema,
  userIdSchema,
  updateUserSchema,
  updateAvatarSchema,
};
