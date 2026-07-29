// models/Watchlist.js
// A single ticker on a user's watchlist. Kept as one document per
// (user, symbol) pair rather than an array inside User, so it can be
// queried/indexed independently and grows cleanly over time.

const { Schema, model } = require("mongoose");

const WatchlistSchema = new Schema(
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
    exchange: {
      type: String,
      default: "NASDAQ",
      trim: true,
    },
  },
  { timestamps: true }
);

// A user cannot add the same symbol twice.
WatchlistSchema.index({ user: 1, symbol: 1 }, { unique: true });

module.exports = model("Watchlist", WatchlistSchema);
