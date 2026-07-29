// controllers/fundController.js
// Exposes the user's virtual trading balance, and allows adding virtual
// funds (like Zerodha's "Add funds" flow, without a real payment gateway).

const Fund = require("../models/Fund");

// @route  GET /api/funds
// @access Private
const getFunds = async (req, res, next) => {
  try {
    const fund = await Fund.findOne({ user: req.user._id });

    if (!fund) {
      res.status(404);
      throw new Error("No fund account found for this user");
    }

    res.json({ success: true, data: fund });
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/funds/add   { amount }
// @access Private
const addFunds = async (req, res, next) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      res.status(400);
      throw new Error("A positive `amount` is required");
    }

    const fund = await Fund.findOneAndUpdate(
      { user: req.user._id },
      { $inc: { availableBalance: amount } },
      { new: true }
    );

    res.json({ success: true, data: fund });
  } catch (error) {
    next(error);
  }
};

module.exports = { getFunds, addFunds };
