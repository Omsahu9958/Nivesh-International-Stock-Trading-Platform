// services/marketstackService.js
// Everything that talks to the Marketstack API lives here, so controllers
// stay thin. Every function falls back to generated dummy data if:
//   - no MARKETSTACK_API_KEY is configured, or
//   - the Marketstack request fails/errors (bad key, quota, network), or
//   - USE_DUMMY_DATA_FALLBACK=true is explicitly set.
// This keeps the rest of the app fully usable without a paid API key.

const axios = require("axios");
const {
  getDummyQuote,
  getAllDummyQuotes,
  searchDummyStocks,
  getDummyHistory,
} = require("../utils/dummyStocks");

const BASE_URL = process.env.MARKETSTACK_BASE_URL || "http://api.marketstack.com/v1";
const API_KEY = process.env.MARKETSTACK_API_KEY;

const shouldUseDummy = () =>
  !API_KEY || process.env.USE_DUMMY_DATA_FALLBACK === "true";

// Marketstack's /eod/latest returns end-of-day data shaped like:
// { data: [ { symbol, close, open, high, low, date }, ... ] }
const mapEodToQuote = (row) => {
  const price = row.close;
  const change = Number((row.close - row.open).toFixed(2));
  const changePercent = Number(((change / row.open) * 100).toFixed(2));

  return {
    symbol: row.symbol,
    name: row.symbol,
    exchange: row.exchange || "NASDAQ",
    price,
    change,
    changePercent,
    isDummy: false,
    asOf: row.date,
  };
};

const getQuote = async (symbol) => {
  if (shouldUseDummy()) return getDummyQuote(symbol);

  try {
    const { data } = await axios.get(`${BASE_URL}/eod/latest`, {
      params: { access_key: API_KEY, symbols: symbol },
    });

    const row = data?.data?.[0];
    if (!row) return getDummyQuote(symbol);

    return mapEodToQuote(row);
  } catch (error) {
    console.warn(`Marketstack getQuote failed for ${symbol}, using dummy data:`, error.message);
    return getDummyQuote(symbol);
  }
};

const getQuotes = async (symbols = []) => {
  if (shouldUseDummy()) {
    return symbols.length
      ? symbols.map((s) => getDummyQuote(s))
      : getAllDummyQuotes();
  }

  try {
    const { data } = await axios.get(`${BASE_URL}/eod/latest`, {
      params: { access_key: API_KEY, symbols: symbols.join(",") },
    });

    const rows = data?.data || [];
    if (!rows.length) return getAllDummyQuotes();

    return rows.map(mapEodToQuote);
  } catch (error) {
    console.warn("Marketstack getQuotes failed, using dummy data:", error.message);
    return symbols.length ? symbols.map((s) => getDummyQuote(s)) : getAllDummyQuotes();
  }
};

const searchTickers = async (query) => {
  if (shouldUseDummy()) return searchDummyStocks(query);

  try {
    const { data } = await axios.get(`${BASE_URL}/tickers`, {
      params: { access_key: API_KEY, search: query, limit: 10 },
    });

    const rows = data?.data || [];
    if (!rows.length) return searchDummyStocks(query);

    return rows.map((row) => ({
      symbol: row.symbol,
      name: row.name,
      exchange: row.stock_exchange?.acronym || "NASDAQ",
    }));
  } catch (error) {
    console.warn(`Marketstack searchTickers failed for "${query}", using dummy data:`, error.message);
    return searchDummyStocks(query);
  }
};

const getHistory = async (symbol, days = 30) => {
  if (shouldUseDummy()) return getDummyHistory(symbol, days);

  try {
    const { data } = await axios.get(`${BASE_URL}/eod`, {
      params: { access_key: API_KEY, symbols: symbol, limit: days },
    });

    const rows = data?.data || [];
    if (!rows.length) return getDummyHistory(symbol, days);

    return rows
      .map((row) => ({ date: row.date.split("T")[0], close: row.close }))
      .reverse();
  } catch (error) {
    console.warn(`Marketstack getHistory failed for ${symbol}, using dummy data:`, error.message);
    return getDummyHistory(symbol, days);
  }
};

module.exports = { getQuote, getQuotes, searchTickers, getHistory };
