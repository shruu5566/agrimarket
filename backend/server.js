// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware (Allows our frontend to talk to our backend securely)
app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Load market routes
const marketRoutes = require('./routes/market');
app.use('/api/market', marketRoutes);

// Load live mandi prices route
const mandiRoutes = require('./routes/mandi');
app.use('/api/mandi-prices', mandiRoutes);

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/agrimarket')
  .then(() => console.log('✅ Connected to MongoDB!'))
  .catch((err) => console.error(' MongoDB Connection Error:', err));

// A simple test route
app.get('/', (req, res) => {
  res.send('🌿 AgriMarket Backend is running!');
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
