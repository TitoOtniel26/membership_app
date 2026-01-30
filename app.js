/**
* Configures middlewares, views, sessions, routes, and error handling.
*/

import express from 'express';
import { dirname, join } from 'path'; 
import { fileURLToPath } from 'url';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import passport from 'passport';
import expressLayouts from 'express-ejs-layouts';
import flash from 'connect-flash';

// Import routes
import authRoutes from './modules/auth/auth.routes.js';
import contentRoutes from './modules/content/content.routes.js';

// Import utils
import errorHandler from './utils/errorHandler.js';

// Define __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// View engine setup with layouts
app.set('view engine', 'ejs');
app.set('views', join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout');

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(join(__dirname, 'public')));

// Session setup
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI })
}));

// Flash messages
app.use(flash());
app.use((req, res, next) => {
  res.locals.error = req.flash('error');
  next();
});

// Passport initialization
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use('/auth', authRoutes);
app.use('/content', contentRoutes);

// Home redirect
app.get('/', (req, res) => {
  if (req.isAuthenticated()) {
    res.redirect('/content/dashboard');
  } else {
    res.redirect('/auth/login');
  }
});

// Error handling
app.use(errorHandler);

export default app;