// backend/routes/authRoutes.js
const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// Use env secret if available, otherwise safe dev secret
const getJwtSecret = () => process.env.JWT_SECRET || "dev-secret-kasun-pos";

// Generate JWT
const generateToken = (id, role) => {
  const secret = getJwtSecret();
  return jwt.sign({ id, role }, secret, { expiresIn: "7d" });
};

// LOGIN
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    console.log("LOGIN ATTEMPT:", username);

    // 1. Find user by username
    const user = await User.findOne({ username });
    if (!user) {
      console.log("LOGIN FAILED: user not found");
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 2. Compare password
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      console.log("LOGIN FAILED: wrong password");
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 3. Generate token
    const token = generateToken(user._id, user.role);

    console.log("LOGIN SUCCESS:", username, "role:", user.role);

    return res.json({
      _id: user._id,
      username: user.username,
      role: user.role,
      token,
    });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// SEED ADMIN (one-time use)
router.post("/seed-admin", async (req, res) => {
  try {
    const exists = await User.findOne({ username: "admin" });
    if (exists) {
      return res.json({ message: "Admin already exists" });
    }

    const admin = await User.create({
      username: "admin",
      password: "admin123",
      role: "admin",
    });

    return res.json({ message: "Admin created", username: admin.username });
  } catch (err) {
    console.error("SEED ADMIN ERROR:", err);
    return res.status(500).json({ message: "Error creating admin" });
  }
});

module.exports = router;
