const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const methodOverride = require('method-override');
const path = require('path');
require('dotenv').config();

const app = express();

// ─── DB Connection ────────────────────────────────────────────
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => {
    console.error(' MongoDB Connection Error:', err.message);
    console.log('\n .env file mein MONGODB_URI check karo');
    process.exit(1);
  });

// ─── Middleware ────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));

app.use(session({
  secret: process.env.SESSION_SECRET || 'bagshop_secret',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
}));

app.use(flash());

// ─── Global Variables (flash messages & user) ──────────────────
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg   = req.flash('error_msg');
  res.locals.currentUser = req.session.user || null;
  res.locals.isAdmin     = req.session.admin || null;
  next();
});

// ─── Routes ───────────────────────────────────────────────────
app.use('/',       require('./routes/userRoutes'));
app.use('/admin',  require('./routes/adminRoutes'));
app.use('/bag',    require('./routes/bagRoutes'));
app.use('/cart',   require('./routes/cartRoutes'));

// ─── 404 Handler ──────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found' });
});

// ─── Start Server ─────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
  console.log(` User Login  → http://localhost:${PORT}/login`);
  console.log(` Admin Login → http://localhost:${PORT}/admin/login`);
});
