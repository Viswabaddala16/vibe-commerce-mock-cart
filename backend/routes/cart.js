const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');

// POST /api/cart -> { productId, qty, user }
router.post('/', async (req, res, next) => {
  try {
    const { productId, qty = 1, user = 'guest' } = req.body;
    if (!productId) return res.status(400).json({ message: 'productId required' });

    // check if already in cart for this user + product -> increase qty
    let item = await CartItem.findOne({ product: productId, user });
    if (item) {
      item.qty += qty;
      await item.save();
    } else {
      item = new CartItem({ product: productId, qty, user });
      await item.save();
    }
    res.status(201).json(item);
  } catch (err) { next(err); }
});

// DELETE /api/cart/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const deleted = await CartItem.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
});

// GET /api/cart?user=guest
router.get('/', async (req, res, next) => {
  try {
    const user = req.query.user || 'guest';
    const items = await CartItem.find({ user }).populate('product');
    const total = items.reduce((s, it) => s + (it.qty * (it.product?.price || 0)), 0);
    res.json({ items, total });
  } catch (err) { next(err); }
});

// PUT /api/cart/:id -> update qty
router.put('/:id', async (req, res, next) => {
  try {
    const { qty } = req.body;
    const item = await CartItem.findById(req.params.id).populate('product');
    if (!item) return res.status(404).json({ message: 'Not found' });
    item.qty = Math.max(1, Number(qty) || 1);
    await item.save();
    res.json(item);
  } catch (err) { next(err); }
});

module.exports = router;
