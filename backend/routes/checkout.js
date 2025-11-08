const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// POST /api/checkout { cartItems: [ { productId, qty } ], name, email }
router.post('/', async (req, res, next) => {
  try {
    const { cartItems = [], name = 'Guest', email = '' } = req.body;
    if (!Array.isArray(cartItems) || cartItems.length === 0) return res.status(400).json({ message: 'Cart empty' });

    // resolve items to prices
    const productIds = cartItems.map(ci => ci.productId);
    const products = await Product.find({ _id: { $in: productIds } }).lean();
    const byId = Object.fromEntries(products.map(p => [p._id.toString(), p]));

    let total = 0;
    const items = cartItems.map(ci => {
      const p = byId[ci.productId];
      const price = p ? p.price : 0;
      const qty = Number(ci.qty) || 1;
      total += price * qty;
      return { productId: ci.productId, name: p?.name || 'Unknown', qty, price, subTotal: price * qty };
    });

    // mock receipt
    const receipt = { id: (Date.now()).toString(36), name, email, items, total, timestamp: new Date() };

    // In a real app we would persist the order here.
    res.json({ receipt });
  } catch (err) { next(err); }
});

module.exports = router;
