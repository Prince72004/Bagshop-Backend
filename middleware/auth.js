// ─── User Auth Middleware ──────────────────────────────────────
const isUserLoggedIn = (req, res, next) => {
  if (req.session.user) return next();
  req.flash('error_msg', 'Please login to continue');
  res.redirect('/login');
};

// ─── Admin Auth Middleware ─────────────────────────────────────
const isAdminLoggedIn = (req, res, next) => {
  if (req.session.admin) return next();
  req.flash('error_msg', 'Admin access required');
  res.redirect('/admin/login');
};

// ─── Already Logged In (redirect if already logged in) ─────────
const redirectIfLoggedIn = (req, res, next) => {
  if (req.session.user) return res.redirect('/');
  next();
};

const redirectAdminIfLoggedIn = (req, res, next) => {
  if (req.session.admin) return res.redirect('/admin/dashboard');
  next();
};

module.exports = {
  isUserLoggedIn,
  isAdminLoggedIn,
  redirectIfLoggedIn,
  redirectAdminIfLoggedIn
};
