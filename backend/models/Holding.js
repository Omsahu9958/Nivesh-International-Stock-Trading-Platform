// models/Holding.js
// A "delivery" style long-term holding - shares the user actually owns,
// mirroring Zerodha's Holdings tab. Created/updated when a BUY order
// under product = DELIVERY is executed.

const { Schema, model } = require("mongoose");

const HoldingSchema = new Schema(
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
    exchange: {
      type: String,
      default: "NASDAQ",
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
    },
    avgBuyPrice: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timestamps: true }
);

HoldingSchema.index({ user: 1, symbol: 1 }, { unique: true });

module.exports = model("Holding", HoldingSchema);
