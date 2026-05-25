const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// In-memory cart (simple)
let cart = [];

// Get cart
router.get('/', protect, (req, res) => {
  res.json(cart);
});

// Add to cart
router.post('/', protect, (req, res) => {
  const { productId, quantity } = req.body;
  const existing = cart.find(i => i.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }
  res.json({ message: 'Added to cart', cart });
});

// Clear cart
router.delete('/', protect, (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared' });
});

module.exports = router;