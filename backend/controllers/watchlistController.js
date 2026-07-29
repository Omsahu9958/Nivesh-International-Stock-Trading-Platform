// controllers/watchlistController.js
// CRUD for a logged-in user's watchlist. Every route here sits behind the
// `protect` middleware, so req.user is always available.

const Watchlist = require("../models/Watchlist");
const marketstackService = require("../services/marketstackService");

// @route  GET /api/watchlist
// @access Private
const getWatchlist = async (req, res, next) => {
  try {
    const items = await Watchlist.find({ user: req.user._id }).sort({ createdAt: -1 });

    // Enrich each saved symbol with a live (or dummy) quote.
    const symbols = items.map((i) => i.symbol);
    const quotes = await marketstackService.getQuotes(symbols);
    const quoteBySymbol = Object.fromEntries(quotes.map((q) => [q.symbol, q]));

    const data = items.map((item) => ({
      id: item._id,
      symbol: item.symbol,
      exchange: item.exchange,
      quote: quoteBySymbol[item.symbol] || null,
    }));

    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/watchlist   { symbol, exchange }
// @access Private
const addToWatchlist = async (req, res, next) => {
  try {
    const { symbol, exchange } = req.body;

    if (!symbol) {
      res.status(400);
      throw new Error("A stock symbol is required");
    }

    const existing = await Watchlist.findOne({
      user: req.user._id,
      symbol: symbol.toUpperCase(),
    });

    if (existing) {
      res.status(409);
      throw new Error(`${symbol.toUpperCase()} is already on your watchlist`);
    }

    const item = await Watchlist.create({
      user: req.user._id,
      symbol: symbol.toUpperCase(),
      exchange,
    });

    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// @route  DELETE /api/watchlist/:id
// @access Private
const removeFromWatchlist = async (req, res, next) => {
  try {
    const item = await Watchlist.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id, // ensures a user can only delete their own entries
    });

    if (!item) {
      res.status(404);
      throw new Error("Watchlist item not found");
    }

    res.json({ success: true, message: "Removed from watchlist" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getWatchlist, addToWatchlist, removeFromWatchlist };
