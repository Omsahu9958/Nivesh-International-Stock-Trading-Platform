// models/Fund.js
// One-to-one with User. Tracks the user's virtual trading balance so
// buy/sell orders can be validated against available cash.

const { Schema, model } = require("mongoose");

const FundSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    availableBalance: {
      type: Number,
      required: true,
      default: 100000, // every new account starts with virtual $100,000
      min: 0,
    },
    usedMargin: {
      type: Number,
      default: 0,
      min: 0,
    },
    currency: {
      type: String,
      default: "USD",
    },
  },
  { timestamps: true }
);

module.exports = model("Fund", FundSchema);
