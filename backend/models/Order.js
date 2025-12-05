// backend/models/Order.js
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    billNo: { type: String, required: true, unique: true }, // e.g. KS-1733399999999

    customerName: { type: String }, // optional, can be empty

    items: [
      {
        itemCode: String,
        name: String,
        price: Number,
        qty: Number,
        lineTotal: Number,
      },
    ],

    subTotal: { type: Number, required: true },
    discount: { type: Number, required: true, default: 0 },
    total: { type: Number, required: true },

    paymentMethod: {
      type: String,
      enum: ["Cash", "Card", "Online"],
      default: "Cash",
    },
    paidAmount: { type: Number, default: 0 },
    balance: { type: Number, default: 0 },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
