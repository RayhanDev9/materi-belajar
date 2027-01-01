const mongoose = require('mongoose');
const validator = require('validator');
const bcrypt = require('bcryptjs');
const { parse } = require('dotenv');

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
  role: {
    type: String,
    enum: ['user', 'guide', 'lead-guide', 'admin'],
    default: 'user',
  },
  password: {
    type: String,
    require: [true, 'Please privade a password'],
    minLength: 8,
    select: false,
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
  passwordChangedAt: Date,
});

userSchema.pre('save', async function () {
  // Only run this function if password was acctualy modified
  if (!this.isModified('password')) return;

  // Proses hashing password di sini
  this.password = await bcrypt.hash(this.password, 12);

  this.passwordConfirm = undefined;
});

userSchema.methods.correctPassword = async function (
  candidatePassword,
  userPassword,
) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

userSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(
      this.passwordChangedAt.getTime() / 1000,
      10,
    );
    console.info('changedPasswordAfter', changedTimestamp, JWTTimestamp);

    return JWTTimestamp < changedTimestamp;
  }

  // Please means NOT changed
  return false;
};

const User = mongoose.model('User', userSchema);

module.exports = User;
