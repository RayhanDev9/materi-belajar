const mongoose = require('mongoose');
const validator = require('validator');
const bcrypt = require('bcryptjs');

//name, email, photo, password, passwordConfirm

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    require: [true, 'Please tell us your name'],
    unique: true,

    trim: true,
    maxLength: [40, 'A tour must have a less or equal then 40 character'],
    minLength: [10, 'A tour must have a more or equal then 10 character'],
  },

  email: {
    type: String,
    require: [true, 'Please provide your email'],
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, 'Please provide a valid email '],
  },

  photo: String,
  password: {
    type: String,
    require: [true, 'Please privade a password'],
    minLength: 8,
  },
  passwordConfirm: {
    type: String,
    require: [true, 'Please please confirm your password'],
    minLength: 8,
    validate: {
      // this only works on create and save
      validator: function (el) {
        return el === this.password;
      },
      message: 'Password are not the same!',
    },
  },
});

userSchema.pre('save', async function () {
  // Only run this function if password was acctualy modified
  if (!this.isModified('password')) return;

  // Proses hashing password di sini
  this.password = await bcrypt.hash(this.password, 12);

  this.passwordConfirm = undefined
});

const User = mongoose.model('User', userSchema);

module.exports = User;
