// routes/fundRoutes.js
const express = require("express");
const { getFunds, addFunds } = require("../controllers/fundController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", getFunds);
router.post("/add", addFunds);

module.exports = router;
