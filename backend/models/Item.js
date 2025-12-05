// backend/models/Item.js
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  code: { type: String, unique: true, required: true }, // item number
  name: { type: String, required: true },
  price: { type: Number, required: true },
  active: { type: Boolean, default: true }
});

module.exports = mongoose.model("Item", itemSchema);
