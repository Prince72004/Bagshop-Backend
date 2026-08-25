const User = require('../models/User');
const Bag  = require('../models/Bag');

// ─── Home Page ─────────────────────────────────────────────────
exports.home = async (req, res) => {
  try {
    const bags = await Bag.find({ isAvailable: true }).limit(8).sort({ createdAt: -1 });
    res.render('user/home', { title: 'BagShop - Home', bags });
  } catch (err) {
    console.error(err);
    res.render('user/home', { title: 'BagShop - Home', bags: [] });
  }
};

// ─── Signup ────────────────────────────────────────────────────
exports.signupPage = (req, res) => {
  res.render('user/signup', { title: 'Sign Up' });
};

exports.signup = async (req, res) => {
  try {
    const { name, email, password, confirmPassword, phone } = req.body;

    if (password !== confirmPassword) {
      req.flash('error_msg', 'Passwords do not match');
      return res.redirect('/signup');
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      req.flash('error_msg', 'Email already registered');
      return res.redirect('/signup');
    }

    const user = new User({ name, email, password, phone });
    await user.save();

    req.flash('success_msg', 'Account created! Please login.');
    res.redirect('/login');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Something went wrong. Try again.');
    res.redirect('/signup');
  }
};

// ─── Login ─────────────────────────────────────────────────────
exports.loginPage = (req, res) => {
  res.render('user/login', { title: 'Login' });
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      req.flash('error_msg', 'Invalid email or password');
      return res.redirect('/login');
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      req.flash('error_msg', 'Invalid email or password');
      return res.redirect('/login');
    }

    req.session.user = { id: user._id, name: user.name, email: user.email };
    req.flash('success_msg', `Welcome back, ${user.name}!`);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Login failed. Try again.');
    res.redirect('/login');
  }
};

// ─── Logout ────────────────────────────────────────────────────
exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};

// ─── Profile ───────────────────────────────────────────────────
exports.profile = async (req, res) => {
  try {
    const user = await User.findById(req.session.user.id);
    res.render('user/profile', { title: 'My Profile', user });
  } catch (err) {
    res.redirect('/');
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    await User.findByIdAndUpdate(req.session.user.id, { name, phone, address });
    req.session.user.name = name;
    req.flash('success_msg', 'Profile updated successfully!');
    res.redirect('/profile');
  } catch (err) {
    req.flash('error_msg', 'Update failed.');
    res.redirect('/profile');
  }
};

// ─── Orders ────────────────────────────────────────────────────
exports.myOrders = async (req, res) => {
  try {
    const user = await User.findById(req.session.user.id).populate('orders.items.bag');
    res.render('user/orders', { title: 'My Orders', orders: user.orders });
  } catch (err) {
    res.redirect('/');
  }
};
