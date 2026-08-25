const Admin = require('../models/Admin');
const User  = require('../models/User');
const Bag   = require('../models/Bag');

// ─── Setup (Create First Admin) ────────────────────────────────
exports.setupPage = async (req, res) => {
  const count = await Admin.countDocuments();
  if (count > 0) return res.redirect('/admin/login');
  res.render('admin/setup', { title: 'Admin Setup' });
};

exports.setup = async (req, res) => {
  try {
    const count = await Admin.countDocuments();
    if (count > 0) {
      req.flash('error_msg', 'Admin already exists');
      return res.redirect('/admin/login');
    }
    const { name, email, password } = req.body;
    const admin = new Admin({ name, email, password });
    await admin.save();
    req.flash('success_msg', 'Admin created! Please login.');
    res.redirect('/admin/login');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Setup failed.');
    res.redirect('/admin/setup');
  }
};

// ─── Login ─────────────────────────────────────────────────────
exports.loginPage = (req, res) => {
  res.render('admin/login', { title: 'Admin Login' });
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });
    if (!admin || !(await admin.comparePassword(password))) {
      req.flash('error_msg', 'Invalid credentials');
      return res.redirect('/admin/login');
    }
    req.session.admin = { id: admin._id, name: admin.name, email: admin.email };
    res.redirect('/admin/dashboard');
  } catch (err) {
    req.flash('error_msg', 'Login failed.');
    res.redirect('/admin/login');
  }
};

exports.logout = (req, res) => {
  req.session.admin = null;
  req.flash('success_msg', 'Logged out successfully');
  res.redirect('/admin/login');
};

// ─── Dashboard ─────────────────────────────────────────────────
exports.dashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalBags  = await Bag.countDocuments();
    const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5);
    const recentBags  = await Bag.find().sort({ createdAt: -1 }).limit(5);

    // Count total orders across all users
    const allUsers = await User.find();
    let totalOrders = 0;
    allUsers.forEach(u => { totalOrders += u.orders.length; });

    res.render('admin/dashboard', {
      title: 'Admin Dashboard',
      totalUsers, totalBags, totalOrders, recentUsers, recentBags
    });
  } catch (err) {
    console.error(err);
    res.redirect('/admin/login');
  }
};

// ─── Users ─────────────────────────────────────────────────────
exports.allUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.render('admin/users', { title: 'All Users', users });
  } catch (err) {
    res.redirect('/admin/dashboard');
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    req.flash('success_msg', 'User deleted');
    res.redirect('/admin/users');
  } catch (err) {
    req.flash('error_msg', 'Delete failed');
    res.redirect('/admin/users');
  }
};

// ─── Bags (Products) ───────────────────────────────────────────
exports.allBags = async (req, res) => {
  try {
    const bags = await Bag.find().sort({ createdAt: -1 });
    res.render('admin/bags', { title: 'All Bags', bags });
  } catch (err) {
    res.redirect('/admin/dashboard');
  }
};

exports.addBagPage = (req, res) => {
  res.render('admin/addBag', { title: 'Add New Bag' });
};

exports.addBag = async (req, res) => {
  try {
    const { name, description, price, category, brand, stock, image } = req.body;
    const bag = new Bag({ name, description, price, category, brand, stock, image });
    await bag.save();
    req.flash('success_msg', 'Bag added successfully!');
    res.redirect('/admin/bags');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Failed to add bag.');
    res.redirect('/admin/bags/add');
  }
};

exports.editBagPage = async (req, res) => {
  try {
    const bag = await Bag.findById(req.params.id);
    if (!bag) { req.flash('error_msg', 'Bag not found'); return res.redirect('/admin/bags'); }
    res.render('admin/editBag', { title: 'Edit Bag', bag });
  } catch (err) {
    res.redirect('/admin/bags');
  }
};

exports.editBag = async (req, res) => {
  try {
    const { name, description, price, category, brand, stock, image, isAvailable } = req.body;
    await Bag.findByIdAndUpdate(req.params.id, {
      name, description, price, category, brand, stock, image,
      isAvailable: isAvailable === 'on'
    });
    req.flash('success_msg', 'Bag updated!');
    res.redirect('/admin/bags');
  } catch (err) {
    req.flash('error_msg', 'Update failed.');
    res.redirect('/admin/bags');
  }
};

exports.deleteBag = async (req, res) => {
  try {
    await Bag.findByIdAndDelete(req.params.id);
    req.flash('success_msg', 'Bag deleted');
    res.redirect('/admin/bags');
  } catch (err) {
    req.flash('error_msg', 'Delete failed');
    res.redirect('/admin/bags');
  }
};

// ─── Orders ────────────────────────────────────────────────────
exports.allOrders = async (req, res) => {
  try {
    const users = await User.find({ 'orders.0': { $exists: true } }).populate('orders.items.bag');
    let allOrders = [];
    users.forEach(user => {
      user.orders.forEach(order => {
        allOrders.push({ user: { name: user.name, email: user.email, _id: user._id }, order });
      });
    });
    allOrders.sort((a, b) => b.order.orderedAt - a.order.orderedAt);
    res.render('admin/orders', { title: 'All Orders', allOrders });
  } catch (err) {
    res.redirect('/admin/dashboard');
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { uid, oid } = req.params;
    const { status } = req.body;
    await User.updateOne(
      { _id: uid, 'orders._id': oid },
      { $set: { 'orders.$.status': status } }
    );
    req.flash('success_msg', 'Order status updated');
    res.redirect('/admin/orders');
  } catch (err) {
    req.flash('error_msg', 'Update failed');
    res.redirect('/admin/orders');
  }
};
