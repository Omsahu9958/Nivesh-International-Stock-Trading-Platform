// routes/marketRoutes.js
// All public - anyone can view market data, same as a stock site's homepage.
const express = require("express");
const { getQuotes, getQuote, search, getHistory } = require("../controllers/marketController");

const router = express.Router();

router.get("/quotes", getQuotes);
router.get("/search", search);
router.get("/history/:symbol", getHistory);
router.get("/quote/:symbol", getQuote);

module.exports = router;
