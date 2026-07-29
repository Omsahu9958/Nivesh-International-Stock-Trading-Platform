// utils/dummyStocks.js
// Fallback data used whenever Marketstack isn't reachable (no API key,
// free-tier quota exhausted, network error, etc). This lets the whole app
// - watchlist, buying, portfolio math - keep working during development.
//
// Prices drift with a small random walk each time they're requested so the
// dashboard still feels "live" without a real API key.

const BASE_STOCKS = [
  { symbol: "AAPL", name: "Apple Inc.", exchange: "NASDAQ", base: 195.4 },
  { symbol: "MSFT", name: "Microsoft Corporation", exchange: "NASDAQ", base: 421.1 },
  { symbol: "GOOGL", name: "Alphabet Inc.", exchange: "NASDAQ", base: 168.3 },
  { symbol: "AMZN", name: "Amazon.com Inc.", exchange: "NASDAQ", base: 186.9 },
  { symbol: "TSLA", name: "Tesla Inc.", exchange: "NASDAQ", base: 248.5 },
  { symbol: "META", name: "Meta Platforms Inc.", exchange: "NASDAQ", base: 502.3 },
  { symbol: "NVDA", name: "NVIDIA Corporation", exchange: "NASDAQ", base: 875.2 },
  { symbol: "NFLX", name: "Netflix Inc.", exchange: "NASDAQ", base: 634.7 },
  { symbol: "JPM", name: "JPMorgan Chase & Co.", exchange: "NYSE", base: 198.6 },
  { symbol: "V", name: "Visa Inc.", exchange: "NYSE", base: 275.4 },
  { symbol: "DIS", name: "The Walt Disney Company", exchange: "NYSE", base: 112.8 },
  { symbol: "BA", name: "The Boeing Company", exchange: "NYSE", base: 182.1 },
];

// Deterministic-ish pseudo-random change so numbers don't jump wildly.
const randomChangePercent = () => (Math.random() - 0.5) * 4; // -2% .. +2%

const buildQuote = (stock) => {
  const changePercent = Number(randomChangePercent().toFixed(2));
  const price = Number((stock.base * (1 + changePercent / 100)).toFixed(2));
  const change = Number((price - stock.base).toFixed(2));

  return {
    symbol: stock.symbol,
    name: stock.name,
    exchange: stock.exchange,
    price,
    change,
    changePercent,
    isDummy: true,
    asOf: new Date().toISOString(),
  };
};

const getDummyQuote = (symbol) => {
  const stock = BASE_STOCKS.find(
    (s) => s.symbol.toUpperCase() === String(symbol).toUpperCase()
  ) || { symbol: symbol.toUpperCase(), name: symbol.toUpperCase(), exchange: "NASDAQ", base: 100 };

  return buildQuote(stock);
};

const getAllDummyQuotes = () => BASE_STOCKS.map(buildQuote);

const searchDummyStocks = (query) => {
  const q = String(query || "").toUpperCase();
  return BASE_STOCKS.filter(
    (s) => s.symbol.includes(q) || s.name.toUpperCase().includes(q)
  ).map(buildQuote);
};

// Simple synthetic daily candles for chart rendering.
const getDummyHistory = (symbol, days = 30) => {
  const stock = BASE_STOCKS.find(
    (s) => s.symbol.toUpperCase() === String(symbol).toUpperCase()
  ) || { base: 100 };

  const history = [];
  let price = stock.base;

  for (let i = days; i >= 0; i -= 1) {
    price = Number((price * (1 + (Math.random() - 0.5) * 0.03)).toFixed(2));
    const date = new Date();
    date.setDate(date.getDate() - i);
    history.push({ date: date.toISOString().split("T")[0], close: price });
  }

  return history;
};

module.exports = {
  BASE_STOCKS,
  getDummyQuote,
  getAllDummyQuotes,
  searchDummyStocks,
  getDummyHistory,
};
