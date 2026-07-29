// models/Order.js
// Every buy/sell request a user places. Holdings/Positions are derived
// from executed orders (see orderController.js).

const { Schema, model } = require("mongoose");

const OrderSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    symbol: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },
    name: {
      type: String,
      trim: true,
    },
    orderType: {
      type: String,
      enum: ["BUY", "SELL"],
      required: true,
    },
    product: {
      type: String,
      enum: ["INTRADAY", "DELIVERY"],
      default: "DELIVERY",
    },
    mode: {
      type: String,
      enum: ["MARKET", "LIMIT"],
      default: "MARKET",
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ["PENDING", "EXECUTED", "CANCELLED", "REJECTED"],
      default: "EXECUTED", // simulated - orders execute immediately at given price
    },
  },
  { timestamps: true }
);

OrderSchema.index({ user: 1, createdAt: -1 });

module.exports = model("Order", OrderSchema);
