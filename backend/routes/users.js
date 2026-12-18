const router = require('express').Router();
const auth = require('../middlewares/auth');

const {
  getUsers,
  getUser,
  getUserInfo,
  createUser,
  updateUser,
  updateAvatar,
} = require('../controllers/users');

router.get('/', getUsers);

router.get('/users/me', auth, getUserInfo);

router.get('/:userId', getUser);

/* router.post('/', createUser); */

router.patch('/me', updateUser);

router.patch('/me/avatar', updateAvatar);

module.exports = router;
