require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const products = require('./routes/products');
const cart = require('./routes/cart');
const checkout = require('./routes/checkout');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDB(process.env.MONGO_URI);
  } catch (err) {
    console.error('DB connection failed', err);
    process.exit(1);
  }

  app.use('/api/products', products);
  app.use('/api/cart', cart);
  app.use('/api/checkout', checkout);

  app.get('/', (req, res) => res.send('Mock Ecom Backend Running'));

  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: err.message || 'Server error' });
  });

  app.listen(PORT, () => console.log(`Server listening ${PORT}`));
})();
