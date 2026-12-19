const { requestLogger } = require('../utils/logger');

const requestLoggerMiddleware = (req, res, next) => {
  res.on('finish', () => {
    requestLogger.info({
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
    });
  });

  next();
};

module.exports = requestLoggerMiddleware;
