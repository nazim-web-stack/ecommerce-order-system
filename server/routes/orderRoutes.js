const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');

// Place order
router.post('/', protect, async (req, res) => {
  try {
    const { products, totalAmount } = req.body;
    const order = await Order.create({
      userId: req.user.id,
      products,
      totalAmount
    });
    res.status(201).json({ message: 'Order placed!', order });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get my orders
router.get('/', protect, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;