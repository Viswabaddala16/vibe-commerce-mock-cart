const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products
router.get('/', async (req, res, next) => {
  try {
    const products = await Product.find().limit(20);
    res.json(products);
  } catch (err) { next(err); }
});

module.exports = router;
