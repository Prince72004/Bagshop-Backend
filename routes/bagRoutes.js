const express = require('express');
const router  = express.Router();
const bagController = require('../controllers/bagController');

// All bags / shop
router.get('/', bagController.allBags);

// Single bag detail
router.get('/:id', bagController.bagDetail);

module.exports = router;
