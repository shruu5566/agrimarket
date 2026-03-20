// backend/models/Post.js
const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  // This links the specific Post directly to the User who made it
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  crop: { type: String, required: true },
  quantity: { type: Number, required: true }, // e.g., amount
  unit: { type: String, default: 'Qtl' },
  price: { type: Number, required: true }, // price per unit
  location: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Post', postSchema);
