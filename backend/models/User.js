// backend/models/User.js
const mongoose = require('mongoose');

// This defines the blueprint for a User
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['farmer', 'admin'], 
    default: 'farmer' 
  },
  location: { type: String, required: true },
  land_size: { type: Number, required: false }, // optional, for farmers
  description: { type: String, default: "" },
  phone: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now }
});

// We compile the blueprint into a Model to use it
module.exports = mongoose.model('User', userSchema);
