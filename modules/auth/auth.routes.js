/**
* Uses controller and middleware from the module.
*/

import express from 'express';
import * as authController from './auth.controller.js';
import { ensureGuest, ensureAuth } from './auth.middleware.js';

const router = express.Router();

// Register
router.get('/register', ensureGuest, authController.getRegister);
router.post('/register', ensureGuest, authController.postRegister);

// Login
router.get('/login', ensureGuest, authController.getLogin);
router.post('/login', ensureGuest, authController.postLogin);

// Social auth
router.get('/google', authController.googleAuth);
router.get('/google/callback', authController.googleCallback);
router.get('/facebook', authController.facebookAuth);
router.get('/facebook/callback', authController.facebookCallback);

// Logout
router.get('/logout', authController.logout);

export default router;