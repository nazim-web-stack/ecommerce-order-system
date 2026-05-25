const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect, adminOnly } = require('../middleware/auth');

// Total sales report
router.get('/sales', protect, adminOnly, async (req, res) => {
  try {
    const report = await Order.aggregate([
      { $group: { _id: null, totalSales: { $sum: '$totalAmount' } } }
    ]);
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Most purchased product
router.get('/top-product', protect, adminOnly, async (req, res) => {
  try {
    const result = await Order.aggregate([
      { $unwind: '$products' },
      { $group: { _id: '$products.productId', totalQty: { $sum: '$products.quantity' } } },
      { $sort: { totalQty: -1 } },
      { $limit: 1 }
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;