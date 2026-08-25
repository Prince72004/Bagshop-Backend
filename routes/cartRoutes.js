const express = require('express');
const router  = express.Router();
const { isUserLoggedIn } = require('../middleware/auth');
const cartController = require('../controllers/cartController');

router.get('/',              isUserLoggedIn, cartController.viewCart);
router.post('/add/:bagId',   isUserLoggedIn, cartController.addToCart);
router.post('/remove/:bagId',isUserLoggedIn, cartController.removeFromCart);
router.post('/checkout',     isUserLoggedIn, cartController.checkout);

module.exports = router;
