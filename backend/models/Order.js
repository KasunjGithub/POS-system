// backend/models/Order.js
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    items: [
      {
        itemCode: String,
        name: String,
        price: Number,
        qty: Number,
        lineTotal: Number
      }
    ],
    subTotal: Number,
    discount: Number,
    total: Number,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
