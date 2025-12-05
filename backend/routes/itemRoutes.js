// backend/routes/itemRoutes.js
const express = require("express");
const Item = require("../models/Item");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// Get all active items (for POS)
router.get("/", protect, async (req, res) => {
  const items = await Item.find({ active: true });
  res.json(items);
});

// Create new item (admin only)
router.post("/", protect, adminOnly, async (req, res) => {
  const { code, name, price } = req.body;
  try {
    const item = await Item.create({ code, name, price });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: "Error creating item", error: err.message });
  }
});

// Delete item (admin only)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(400).json({ message: "Error deleting item" });
  }
});

module.exports = router;
