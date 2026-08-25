const express = require('express');
const router  = express.Router();
const { isAdminLoggedIn, redirectAdminIfLoggedIn } = require('../middleware/auth');
const adminController = require('../controllers/adminController');

// Login / Logout
router.get('/login',  redirectAdminIfLoggedIn, adminController.loginPage);
router.post('/login', redirectAdminIfLoggedIn, adminController.login);
router.get('/logout', adminController.logout);

// Setup first admin (only use once!)
router.get('/setup',  adminController.setupPage);
router.post('/setup', adminController.setup);

// Dashboard
router.get('/dashboard', isAdminLoggedIn, adminController.dashboard);

// Manage Users
router.get('/users',          isAdminLoggedIn, adminController.allUsers);
router.delete('/users/:id',   isAdminLoggedIn, adminController.deleteUser);

// Manage Bags (Products)
router.get('/bags',           isAdminLoggedIn, adminController.allBags);
router.get('/bags/add',       isAdminLoggedIn, adminController.addBagPage);
router.post('/bags/add',      isAdminLoggedIn, adminController.addBag);
router.get('/bags/edit/:id',  isAdminLoggedIn, adminController.editBagPage);
router.put('/bags/edit/:id',  isAdminLoggedIn, adminController.editBag);
router.delete('/bags/:id',    isAdminLoggedIn, adminController.deleteBag);

// Manage Orders
router.get('/orders',             isAdminLoggedIn, adminController.allOrders);
router.put('/orders/:uid/:oid',   isAdminLoggedIn, adminController.updateOrderStatus);

module.exports = router;
