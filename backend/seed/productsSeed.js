const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Product = require('../models/Product');
require('dotenv').config();

const products = [
  { name: "Wireless Headphones", price: 1699, sku: "WH-01", description: "Over-ear, noise-cancelling." },
  { name: "Bluetooth Speaker", price: 899, sku: "SP-01", description: "Portable, 12h playtime." },
  { name: "Mechanical Keyboard", price: 2499, sku: "KB-01", description: "RGB, hot-swappable." },
  { name: "Smart Watch", price: 3499, sku: "SW-01", description: "Heart rate, notifications." },
  { name: "Gaming Mouse", price: 1299, sku: "GM-01", description: "Ergonomic, 16000 DPI." },
  { name: "Laptop Stand", price: 499, sku: "LS-01", description: "Aluminium adjustable." },
  { name: "USB-C Hub", price: 799, sku: "UH-01", description: "HDMI, USB-A, SD." }
];

(async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Seeded products');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
