// controllers/marketController.js
// Read-only market data endpoints, backed by Marketstack (services/marketstackService.js)
// which itself falls back to dummy data when needed. No auth required -
// quotes are public info, same as any trading site's market page.

const marketstackService = require("../services/marketstackService");

// @route  GET /api/market/quotes?symbols=AAPL,MSFT
// @access Public
const getQuotes = async (req, res, next) => {
  try {
    const symbols = req.query.symbols
      ? req.query.symbols.split(",").map((s) => s.trim().toUpperCase())
      : [];

    const quotes = await marketstackService.getQuotes(symbols);
    res.json({ success: true, count: quotes.length, data: quotes });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/market/quote/:symbol
// @access Public
const getQuote = async (req, res, next) => {
  try {
    const quote = await marketstackService.getQuote(req.params.symbol);
    res.json({ success: true, data: quote });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/market/search?query=app
// @access Public
const search = async (req, res, next) => {
  try {
    const { query } = req.query;
    if (!query) {
      res.status(400);
      throw new Error("A `query` search parameter is required");
    }

    const results = await marketstackService.searchTickers(query);
    res.json({ success: true, count: results.length, data: results });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/market/history/:symbol?days=30
// @access Public
const getHistory = async (req, res, next) => {
  try {
    const days = Number(req.query.days) || 30;
    const history = await marketstackService.getHistory(req.params.symbol, days);
    res.json({ success: true, data: history });
  } catch (error) {
    next(error);
  }
};

module.exports = { getQuotes, getQuote, search, getHistory };
