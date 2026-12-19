
const { errorLogger } = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  console.error('ERROR COMPLETO:', err);

  errorLogger.error({
    message: err.message,
    method: req.method,
    url: req.originalUrl,
    statusCode: err.statusCode || 500,
  });

  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).send({
      message: err.message,
      details: err.errors,
    });
  }

  if (err.isJoi || err.name === 'CelebrateError') {
    return res.status(400).send({
      message: err.message,
    });
  }

  if (err.statusCode === 403) {
    return res.status(403).send({ message: err.message });
  }

  if (err.statusCode === 404 || err.name === 'DocumentNotFoundError') {
    return res.status(404).send({ message: err.message });
  }

  if (err.code === 11000) {
    return res.status(409).send({
      message: 'Ya existe un usuario con esos datos',
    });
  }

  return res.status(500).send({
    message: 'Error interno del servidor',
  });
};

module.exports = errorHandler;
