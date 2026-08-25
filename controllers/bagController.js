const Bag = require('../models/Bag');

exports.allBags = async (req, res) => {
  try {
    const { category, sort, search } = req.query;
    let query = { isAvailable: true };

    if (category) query.category = category;
    if (search)   query.name = { $regex: search, $options: 'i' };

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc')  sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };

    const bags = await Bag.find(query).sort(sortOption);
    const categories = ['Handbag', 'Backpack', 'Wallet', 'Clutch', 'Tote', 'Sling'];

    res.render('user/shop', { title: 'Shop Bags', bags, categories, category, sort, search });
  } catch (err) {
    console.error(err);
    res.render('user/shop', { title: 'Shop Bags', bags: [], categories: [], category: '', sort: '', search: '' });
  }
};

exports.bagDetail = async (req, res) => {
  try {
    const bag = await Bag.findById(req.params.id);
    if (!bag) { req.flash('error_msg', 'Bag not found'); return res.redirect('/bag'); }
    const related = await Bag.find({ category: bag.category, _id: { $ne: bag._id }, isAvailable: true }).limit(4);
    res.render('user/bagDetail', { title: bag.name, bag, related });
  } catch (err) {
    res.redirect('/bag');
  }
};
