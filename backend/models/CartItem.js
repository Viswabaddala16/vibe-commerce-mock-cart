const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  qty: { type: Number, default: 1 },
  // optional: associate to a user id for persistence per user
  user: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('CartItem', CartItemSchema);
