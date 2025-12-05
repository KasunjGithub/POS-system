// backend/routes/orderRoutes.js
const express = require("express");
const Order = require("../models/Order");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

/**
 * PUBLIC: create order (bill)
 * Anyone can bill from POS, no login required.
 * If logged-in user exists, we store createdBy, otherwise null.
 */
router.post("/", async (req, res) => {
  const {
    billNo,
    customerName,
    items,
    subTotal,
    discount,
    total,
    paymentMethod,
    paidAmount,
    balance,
  } = req.body;

  if (!billNo) {
    return res.status(400).json({ message: "billNo is required" });
  }

  if (!items || !items.length) {
    return res.status(400).json({ message: "No items in the order" });
  }

  try {
    let createdBy = null;

    // If token middleware was run earlier and added req.user, we keep it.
    if (req.user && req.user._id) {
      createdBy = req.user._id;
    }

    const order = await Order.create({
      billNo,
      customerName,
      items,
      subTotal,
      discount,
      total,
      paymentMethod,
      paidAmount,
      balance,
      createdBy,
    });

    res.status(201).json(order);
  } catch (err) {
    console.error("ORDER CREATE ERROR:", err);
    res
      .status(400)
      .json({ message: "Error creating order", error: err.message });
  }
});

/**
 * ADMIN ONLY: list orders
 */
router.get("/", protect, async (req, res) => {
  let query = {};
  if (req.user.role !== "admin") {
    query.createdBy = req.user._id;
  }

  try {
    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error("ORDER LIST ERROR:", err);
    res.status(500).json({ message: "Error fetching orders" });
  }
});

module.exports = router;
