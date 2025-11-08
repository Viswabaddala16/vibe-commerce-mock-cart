const mongoose = require('mongoose');

async function connectDB(uri) {
  if (!uri) throw new Error('MONGO_URI missing');
  await mongoose.connect(uri, {
    // modern mongoose options are default in v6+
  });
  console.log('Connected to MongoDB');
}

module.exports = connectDB;
