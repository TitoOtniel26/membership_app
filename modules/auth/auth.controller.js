import passport from 'passport';
import bcrypt from 'bcrypt';
import { promisify } from 'util';
import User from '../../models/User.js';

export const getRegister = (req, res) => {
  res.render('register');
};

export const postRegister = async (req, res) => {
  try {
    const { name, email, password, confirmPassword, membershipType } = req.body;

    if (password !== confirmPassword) {
      req.flash('error', 'Passwords do not match.');
      return res.redirect('/auth/register');
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      req.flash('error', 'Email already exists.');
      return res.redirect('/auth/register');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      membershipType
    });

    const savedUser = await newUser.save();

    const loginAsync = promisify(req.login.bind(req));
    await loginAsync(savedUser);

    res.redirect('/content/dashboard');

  } catch (err) {
    console.error(err);
    req.flash('error', 'Something went wrong. Try again.');
    res.redirect('/auth/register');
  }
};

export const getLogin = (req, res) => {
  res.render('login');
};

export const postLogin = passport.authenticate('local', {
  successRedirect: '/content/dashboard',
  failureRedirect: '/auth/login',
  failureFlash: true
});

export const googleAuth = passport.authenticate('google', { scope: ['profile', 'email'] });

export const googleCallback = passport.authenticate('google', {
  successRedirect: '/content/dashboard',
  failureRedirect: '/auth/login',
  failureFlash: true
});

export const facebookAuth = passport.authenticate('facebook', { scope: ['email'] });

export const facebookCallback = passport.authenticate('facebook', {
  successRedirect: '/content/dashboard',
  failureRedirect: '/auth/login',
  failureFlash: true
});

export const logout = (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    res.redirect('/auth/login');
  });
};
