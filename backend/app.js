if (process.env.NODE_ENV !== 'production') {
  if (!process.env.MONGODB_URI) {
    process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/aroundb';
  }

  if (!process.env.JWT_SECRET) {
    process.env.JWT_SECRET = 'dev-secret';
  }
}

const express = require('express');
const mongoose = require('mongoose');
const { celebrate, errors, Segments } = require('celebrate');
const cors = require('cors');
const auth = require('./middlewares/auth');
const errorHandler = require('./middlewares/error-handler');
const { authSchema } = require('./validators/schemas');
const requestLogger = require('./middlewares/request-logger');

const userRouter = require('./routes/users');
const cardRouter = require('./routes/cards');

const { PORT = 3000 } = process.env;

const app = express();

const { login, createUser } = require('./controllers/users');

const allowedOrigins = [
  'https://web-project-api-full-frontend-70l5.onrender.com',
  'http://localhost:3001',
];

app.use(cors({
  origin: allowedOrigins,
}));

// Procesar solicitudes JSON
app.use(express.json());

// Registrar todas las solicitudes
app.use(requestLogger);

// Registro
app.post(
  '/signup',
  celebrate({
    [Segments.BODY]: authSchema,
  }),
  createUser,
);

// Inicio de sesión
app.post(
  '/signin',
  celebrate({
    [Segments.BODY]: authSchema,
  }),
  login,
);

// Proteger las rutas siguientes
app.use(auth);

// Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB');
  })
  .catch((err) => {
    console.log('Error connecting to MongoDB:', err);
  });

// Rutas protegidas
app.use('/users', userRouter);
app.use('/cards', cardRouter);

// Middleware para rutas inexistentes
app.use((req, res, next) => {
  const error = new Error('Recurso solicitado no encontrado');
  error.statusCode = 404;
  next(error);
});

// Manejo de errores de Celebrate
app.use(errors());

// Middleware centralizado de errores
app.use(errorHandler);

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
