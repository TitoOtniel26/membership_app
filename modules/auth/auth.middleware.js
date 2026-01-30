export const ensureGuest = (req, res, next) => {
  if (req.isAuthenticated()) {
    return res.redirect('/content/dashboard');
  }
  next();
};

export const ensureAuth = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/auth/login');
};
