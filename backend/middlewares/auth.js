
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token || !token.startsWith('Bearer ')) {
    return res.status(403).send({
      message: 'Se requiere autorización',
    });
  }

  try {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error('JWT_SECRET no está configurado');
    }

    const payload = jwt.verify(
      token.replace('Bearer ', ''),
      secret,
    );

    req.user = payload;

    return next();
  } catch (error) {
    return res.status(403).send({
      message: 'Token inválido o expirado',
    });
  }
};

module.exports = auth;
