// routes/portfolioRoutes.js
const express = require("express");
const { getHoldings, getPositions } = require("../controllers/portfolioController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/holdings", getHoldings);
router.get("/positions", getPositions);

module.exports = router;
