
const router = require('express').Router();
const { celebrate, Segments } = require('celebrate');

const {
  getCards,
  createCard,
  deleteCard,
  likeCard,
  dislikeCard,
} = require('../controllers/cards');

const {
  cardSchema,
  cardIdSchema,
} = require('../validators/schemas');

router.get('/', getCards);

router.post(
  '/',
  celebrate({
    [Segments.BODY]: cardSchema,
  }),
  createCard,
);

router.delete(
  '/:cardId',
  celebrate({
    [Segments.PARAMS]: cardIdSchema,
  }),
  deleteCard,
);

router.put(
  '/:cardId/likes',
  celebrate({
    [Segments.PARAMS]: cardIdSchema,
  }),
  likeCard,
);

router.delete(
  '/:cardId/likes',
  celebrate({
    [Segments.PARAMS]: cardIdSchema,
  }),
  dislikeCard,
);

module.exports = router;
