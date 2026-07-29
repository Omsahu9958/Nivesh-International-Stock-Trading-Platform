// controllers/portfolioController.js
// Read-only views over a user's Holdings and Positions, enriched with
// live/dummy current prices so the frontend can show P&L without doing
// its own math against two different data sources.

const Holding = require("../models/Holding");
const Position = require("../models/Position");
const marketstackService = require("../services/marketstackService");

// @route  GET /api/portfolio/holdings
// @access Private
const getHoldings = async (req, res, next) => {
  try {
    const holdings = await Holding.find({ user: req.user._id }).sort({ createdAt: -1 });
    const symbols = holdings.map((h) => h.symbol);
    const quotes = await marketstackService.getQuotes(symbols);
    const quoteBySymbol = Object.fromEntries(quotes.map((q) => [q.symbol, q]));

    const data = holdings.map((h) => {
      const currentPrice = quoteBySymbol[h.symbol]?.price ?? h.avgBuyPrice;
      const investedValue = Number((h.quantity * h.avgBuyPrice).toFixed(2));
      const currentValue = Number((h.quantity * currentPrice).toFixed(2));
      const pnl = Number((currentValue - investedValue).toFixed(2));
      const pnlPercent = investedValue
        ? Number(((pnl / investedValue) * 100).toFixed(2))
        : 0;

      return {
        id: h._id,
        symbol: h.symbol,
        name: h.name,
        exchange: h.exchange,
        quantity: h.quantity,
        avgBuyPrice: h.avgBuyPrice,
        currentPrice,
        investedValue,
        currentValue,
        pnl,
        pnlPercent,
      };
    });

    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/portfolio/positions
// @access Private
const getPositions = async (req, res, next) => {
  try {
    const positions = await Position.find({ user: req.user._id }).sort({ createdAt: -1 });
    const symbols = positions.map((p) => p.symbol);
    const quotes = await marketstackService.getQuotes(symbols);
    const quoteBySymbol = Object.fromEntries(quotes.map((q) => [q.symbol, q]));

    const data = positions.map((p) => {
      const currentPrice = quoteBySymbol[p.symbol]?.price ?? p.avgPrice;
      const pnl = Number(((currentPrice - p.avgPrice) * p.quantity).toFixed(2));
      const pnlPercent = p.avgPrice
        ? Number((((currentPrice - p.avgPrice) / p.avgPrice) * 100).toFixed(2))
        : 0;

      return {
        id: p._id,
        symbol: p.symbol,
        name: p.name,
        product: p.product,
        quantity: p.quantity,
        avgPrice: p.avgPrice,
        currentPrice,
        pnl,
        pnlPercent,
      };
    });

    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
};

module.exports = { getHoldings, getPositions };
