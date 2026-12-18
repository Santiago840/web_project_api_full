const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  about: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  avatar: {
    type: String,
    required: true,
    validate: {
      validator(value) {
        return /^https?:\/\/(www\.)?[\w.-]+\.[a-z]{2,}\/[a-zA-Z0-9._~:/?%#[\]@!$&'()*+,;=-]*#?$/i.test(value);
      },
      message: 'La URL del avatar no es válida',
    },
  },
});

module.exports = mongoose.model('user', userSchema);
