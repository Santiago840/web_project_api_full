
const router = require('express').Router();
const { celebrate, Segments } = require('celebrate');

const {
  getUsers,
  getUser,
  getUserInfo,
  createUser,
  updateUser,
  updateAvatar,
} = require('../controllers/users');

const {
  userIdSchema,
  updateUserSchema,
  updateAvatarSchema,
} = require('../validators/schemas');

router.get('/', getUsers);

router.get(
  '/me',
  getUserInfo,
);

router.get(
  '/:userId',
  celebrate({
    [Segments.PARAMS]: userIdSchema,
  }),
  getUser,
);

router.patch(
  '/me',
  celebrate({
    [Segments.BODY]: updateUserSchema,
  }),
  updateUser,
);

router.patch(
  '/me/avatar',
  celebrate({
    [Segments.BODY]: updateAvatarSchema,
  }),
  updateAvatar,
);

module.exports = router;
