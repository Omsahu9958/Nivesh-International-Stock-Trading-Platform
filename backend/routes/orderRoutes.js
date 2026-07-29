// routes/orderRoutes.js
const express = require("express");
const { getOrders, placeOrder, cancelOrder } = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.route("/").get(getOrders).post(placeOrder);
router.delete("/:id", cancelOrder);

module.exports = router;
