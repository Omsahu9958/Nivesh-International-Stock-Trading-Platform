// routes/watchlistRoutes.js
const express = require("express");
const {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
} = require("../controllers/watchlistController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect); // every watchlist route requires login

router.route("/").get(getWatchlist).post(addToWatchlist);
router.delete("/:id", removeFromWatchlist);

module.exports = router;
