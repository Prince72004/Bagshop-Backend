const express = require('express');
const router  = express.Router();
const { redirectIfLoggedIn, isUserLoggedIn } = require('../middleware/auth');
const userController = require('../controllers/userController');

// Home
router.get('/', userController.home);

// Signup
router.get('/signup', redirectIfLoggedIn, userController.signupPage);
router.post('/signup', redirectIfLoggedIn, userController.signup);

// Login
router.get('/login', redirectIfLoggedIn, userController.loginPage);
router.post('/login', redirectIfLoggedIn, userController.login);

// Logout
router.get('/logout', userController.logout);

// Profile
router.get('/profile', isUserLoggedIn, userController.profile);
router.post('/profile/update', isUserLoggedIn, userController.updateProfile);

// Orders
router.get('/orders', isUserLoggedIn, userController.myOrders);

module.exports = router;
