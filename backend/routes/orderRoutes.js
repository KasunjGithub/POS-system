// backend/routes/orderRoutes.js
const express = require("express");
const Order = require("../models/Order");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Create order (any logged-in user)
router.post("/", protect, async (req, res) => {
  const { items, subTotal, discount, total } = req.body;
  try {
    const order = await Order.create({
      items,
      subTotal,
      discount,
      total,
      createdBy: req.user._id
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: "Error creating order" });
  }
});

// Get orders (admin = all, cashier = only own)
router.get("/", protect, async (req, res) => {
  let query = {};
  if (req.user.role !== "admin") {
    query.createdBy = req.user._id;
  }
  const orders = await Order.find(query).sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = router;
