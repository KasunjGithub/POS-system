// backend/routes/itemRoutes.js
const express = require("express");
const Item = require("../models/Item");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

/**
 * PUBLIC: list items (for POS screen)
 * No auth → anyone on LAN can see item code/price to bill
 */
router.get("/", async (req, res) => {
  try {
    const items = await Item.find().sort({ name: 1 });
    res.json(items);
  } catch (err) {
    console.error("ITEM LIST ERROR:", err);
    res.status(500).json({ message: "Error fetching items" });
  }
});

/**
 * ADMIN ONLY: create new item
 */
router.post("/", protect, adminOnly, async (req, res) => {
  const { code, name, price } = req.body;
  if (!code || !name || price == null) {
    return res.status(400).json({ message: "code, name, price required" });
  }

  try {
    const exists = await Item.findOne({ code });
    if (exists) {
      return res.status(400).json({ message: "Item code already exists" });
    }

    const item = await Item.create({ code, name, price });
    res.status(201).json(item);
  } catch (err) {
    console.error("ITEM CREATE ERROR:", err);
    res.status(400).json({ message: "Error creating item" });
  }
});

/**
 * ADMIN ONLY: delete item
 */
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted" });
  } catch (err) {
    console.error("ITEM DELETE ERROR:", err);
    res.status(400).json({ message: "Error deleting item" });
  }
});

module.exports = router;
