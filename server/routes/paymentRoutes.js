const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const { protect, adminOnly } = require('../middleware/auth');

// Create payment
router.post('/', protect, async (req, res) => {
  try {
    const { orderId, amount } = req.body;
    const payment = await Payment.create({ orderId, amount });
    res.status(201).json({ message: 'Payment created!', payment });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update payment status (Admin only)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json({ message: 'Payment updated!', payment });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;