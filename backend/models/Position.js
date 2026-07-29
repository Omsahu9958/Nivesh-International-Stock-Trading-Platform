// models/Position.js
// An "intraday" style open position - opened and (usually) closed within
// the same trading day, mirroring Zerodha's Positions tab.

const { Schema, model } = require("mongoose");

const PositionSchema = new Schema(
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
    product: {
      type: String,
      enum: ["INTRADAY", "DELIVERY"],
      default: "INTRADAY",
    },
    quantity: {
      type: Number,
      required: true,
    },
    avgPrice: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports = model("Position", PositionSchema);
