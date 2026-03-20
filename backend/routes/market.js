// backend/routes/market.js
const express = require('express');
const Post = require('../models/Post'); 

const router = express.Router();

// 1. ADD A CROP TO MARKETPLACE
router.post('/sell', async (req, res) => {
  try {
    const { user_id, crop, quantity, unit, price, location } = req.body;
    
    const newPost = new Post({ user_id, crop, quantity, unit, price, location });
    await newPost.save();
    
    res.status(201).json({ message: 'Crop listed for sale successfully!' });
  } catch (err) {
    res.status(500).json({ error: 'Server error while listing crop' });
  }
});

// 2. VIEW ENTIRE MARKETPLACE
router.get('/posts', async (req, res) => {
  try {
    // .populate() is pure magic. It swaps the raw user_id with the actual User's name and email!
    // .sort({ createdAt: -1 }) shows newest posts at the top
    const posts = await Post.find()
      .populate('user_id', 'name email location')
      .sort({ createdAt: -1 });
      
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching marketplace' });
  }
});

module.exports = router;
