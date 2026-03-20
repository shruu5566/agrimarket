// backend/routes/auth.js
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Import our User Blueprint

const router = express.Router();

// 1. REGISTER NEW USER
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, location, land_size } = req.body;

    // Check if the user already exists in MongoDB
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'Email already exists' });

    // Hash the password securely so hackers can't see the real password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create the new User
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      location,
      land_size
    });
    
    // Save to Database
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully!' });

  } catch (err) {
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// 2. LOGIN USER
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find the user by their email
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'User not found' });

    // Compare typed password with hashed password in database
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid password' });

    // Generate JWT (Secret Digital Ticket)
    const token = jwt.sign(
        { id: user._id, role: user.role }, 
        process.env.JWT_SECRET || 'agrimarket_secret', 
        { expiresIn: '1d' }
    );

    res.json({ 
        message: 'Login successful!', 
        token, 
        user: { id: user._id, name: user.name, role: user.role } 
    });

  } catch (err) {
    res.status(500).json({ error: 'Server error during login' });
  }
});

// 3. GET USER PROFILE
router.get('/profile', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'No token provided' });
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'agrimarket_secret');
    const user = await User.findById(decoded.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// 4. UPDATE USER PROFILE
router.put('/profile', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'No token provided' });
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'agrimarket_secret');
    
    // We expect these fields to be optionally updated
    const { name, email, description, phone, location, role } = req.body;
    
    const updatedUser = await User.findByIdAndUpdate(
      decoded.id,
      { $set: { name, email, description, phone, location, role } },
      { new: true, runValidators: true }
    ).select('-password');
    
    if (!updatedUser) return res.status(404).json({ error: 'User not found' });
    
    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

module.exports = router;
