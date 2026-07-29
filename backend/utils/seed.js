// utils/seed.js
// Optional helper: creates one demo user with a couple of holdings/positions
// so you can log in and see a populated dashboard immediately.
// Run with: npm run seed

require("dotenv").config();
const connectDB = require("../config/db");
const User = require("../models/User");
const Fund = require("../models/Fund");
const Holding = require("../models/Holding");
const Position = require("../models/Position");
const Watchlist = require("../models/Watchlist");

const run = async () => {
  await connectDB();

  const email = "demo@nivesh.app";
  await User.deleteOne({ email });

  const user = await User.create({
    fullName: "Demo User",
    email,
    password: "demo1234",
    country: "US",
  });

  await Fund.create({ user: user._id, availableBalance: 100000 });

  await Holding.insertMany([
    { user: user._id, symbol: "AAPL", name: "Apple Inc.", quantity: 10, avgBuyPrice: 180.5 },
    { user: user._id, symbol: "MSFT", name: "Microsoft Corporation", quantity: 5, avgBuyPrice: 400.2 },
  ]);

  await Position.insertMany([
    { user: user._id, symbol: "TSLA", name: "Tesla Inc.", product: "INTRADAY", quantity: 3, avgPrice: 245.0 },
  ]);

  await Watchlist.insertMany([
    { user: user._id, symbol: "GOOGL", exchange: "NASDAQ" },
    { user: user._id, symbol: "NVDA", exchange: "NASDAQ" },
    { user: user._id, symbol: "AMZN", exchange: "NASDAQ" },
  ]);

  console.log("Seed complete. Login with demo@nivesh.app / demo1234");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
