const User = require('../models/User');
const Bag  = require('../models/Bag');

exports.viewCart = async (req, res) => {
  try {
    const user = await User.findById(req.session.user.id).populate('cart.bag');
    const cartItems = user.cart.filter(item => item.bag); // remove deleted bags
    const total = cartItems.reduce((sum, item) => sum + item.bag.price * item.quantity, 0);
    res.render('user/cart', { title: 'My Cart', cartItems, total });
  } catch (err) {
    res.redirect('/');
  }
};

exports.addToCart = async (req, res) => {
  try {
    const user  = await User.findById(req.session.user.id);
    const bagId = req.params.bagId;

    const existingItem = user.cart.find(item => item.bag && item.bag.toString() === bagId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      user.cart.push({ bag: bagId, quantity: 1 });
    }

    await user.save();
    req.flash('success_msg', 'Item added to cart!');
    res.redirect('/cart');
  } catch (err) {
    req.flash('error_msg', 'Could not add to cart.');
    res.redirect('/bag');
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const user = await User.findById(req.session.user.id);
    user.cart = user.cart.filter(item => item.bag && item.bag.toString() !== req.params.bagId);
    await user.save();
    req.flash('success_msg', 'Item removed from cart.');
    res.redirect('/cart');
  } catch (err) {
    req.flash('error_msg', 'Could not remove item.');
    res.redirect('/cart');
  }
};

exports.checkout = async (req, res) => {
  try {
    const user = await User.findById(req.session.user.id).populate('cart.bag');
    if (user.cart.length === 0) {
      req.flash('error_msg', 'Cart is empty!');
      return res.redirect('/cart');
    }

    const orderItems = user.cart
      .filter(item => item.bag)
      .map(item => ({
        bag:      item.bag._id,
        quantity: item.quantity,
        price:    item.bag.price
      }));

    const totalAmount = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    user.orders.push({ items: orderItems, totalAmount, status: 'Pending' });
    user.cart = [];
    await user.save();

    req.flash('success_msg', '🎉 Order placed successfully!');
    res.redirect('/orders');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Checkout failed. Try again.');
    res.redirect('/cart');
  }
};
