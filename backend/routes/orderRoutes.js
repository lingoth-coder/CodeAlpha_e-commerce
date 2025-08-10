const express = require('express');
const router = express.Router();
const orderController = require('../controller/orderController');

// POST to create a new order
router.post('/', orderController.createOrder);

// GET to fetch all orders
router.get('/', orderController.getOrders);

module.exports = router;
