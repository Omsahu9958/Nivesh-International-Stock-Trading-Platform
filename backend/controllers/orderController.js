// controllers/orderController.js
// Places BUY/SELL orders. This is a simulated broker: orders execute
// immediately at the submitted price (no real matching engine), but the
// side effects mirror a real one:
//   BUY  -> funds decrease, a Holding (DELIVERY) or Position (INTRADAY) is opened/increased
//   SELL -> funds increase, the Holding/Position is decreased or removed
//
// All of this happens inside one function so it stays consistent - if you
// extend this, keep the fund + holding/position updates together.

const Order = require("../models/Order");
const Holding = require("../models/Holding");
const Position = require("../models/Position");
const Fund = require("../models/Fund");

// @route  GET /api/orders
// @access Private
const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/orders
// body: { symbol, name, orderType: BUY|SELL, product: INTRADAY|DELIVERY, mode, quantity, price }
// @access Private
const placeOrder = async (req, res, next) => {
  try {
    const { symbol, name, orderType, product, mode, quantity, price } = req.body;

    if (!symbol || !orderType || !quantity || !price) {
      res.status(400);
      throw new Error("symbol, orderType, quantity and price are required");
    }
    if (!["BUY", "SELL"].includes(orderType)) {
      res.status(400);
      throw new Error("orderType must be BUY or SELL");
    }
    if (quantity <= 0 || price <= 0) {
      res.status(400);
      throw new Error("quantity and price must be greater than 0");
    }

    const upperSymbol = symbol.toUpperCase();
    const orderProduct = product === "INTRADAY" ? "INTRADAY" : "DELIVERY";
    const orderCost = quantity * price;

    const fund = await Fund.findOne({ user: req.user._id });
    if (!fund) {
      res.status(400);
      throw new Error("No fund account found for this user");
    }

    if (orderType === "BUY") {
      if (fund.availableBalance < orderCost) {
        res.status(400);
        throw new Error("Insufficient available balance for this order");
      }

      fund.availableBalance -= orderCost;
      await fund.save();

      if (orderProduct === "DELIVERY") {
        const existing = await Holding.findOne({ user: req.user._id, symbol: upperSymbol });

        if (existing) {
          const totalQty = existing.quantity + Number(quantity);
          const totalCost = existing.quantity * existing.avgBuyPrice + orderCost;
          existing.avgBuyPrice = Number((totalCost / totalQty).toFixed(2));
          existing.quantity = totalQty;
          await existing.save();
        } else {
          await Holding.create({
            user: req.user._id,
            symbol: upperSymbol,
            name: name || upperSymbol,
            quantity,
            avgBuyPrice: price,
          });
        }
      } else {
        const existing = await Position.findOne({
          user: req.user._id,
          symbol: upperSymbol,
          product: "INTRADAY",
        });

        if (existing) {
          const totalQty = existing.quantity + Number(quantity);
          const totalCost = existing.quantity * existing.avgPrice + orderCost;
          existing.avgPrice = Number((totalCost / totalQty).toFixed(2));
          existing.quantity = totalQty;
          await existing.save();
        } else {
          await Position.create({
            user: req.user._id,
            symbol: upperSymbol,
            name: name || upperSymbol,
            product: "INTRADAY",
            quantity,
            avgPrice: price,
          });
        }
      }
    } else {
      // SELL - reduce the matching holding/position, credit the funds back
      const Model = orderProduct === "DELIVERY" ? Holding : Position;
      const query =
        orderProduct === "DELIVERY"
          ? { user: req.user._id, symbol: upperSymbol }
          : { user: req.user._id, symbol: upperSymbol, product: "INTRADAY" };

      const existing = await Model.findOne(query);

      if (!existing || existing.quantity < quantity) {
        res.status(400);
        throw new Error(`You don't own enough ${upperSymbol} to sell ${quantity} shares`);
      }

      existing.quantity -= Number(quantity);

      if (existing.quantity === 0) {
        await Model.deleteOne({ _id: existing._id });
      } else {
        await existing.save();
      }

      fund.availableBalance += orderCost;
      await fund.save();
    }

    const order = await Order.create({
      user: req.user._id,
      symbol: upperSymbol,
      name: name || upperSymbol,
      orderType,
      product: orderProduct,
      mode: mode || "MARKET",
      quantity,
      price,
      status: "EXECUTED",
    });

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// @route  DELETE /api/orders/:id
// Only meaningful while an order is still PENDING (this simulated broker
// executes instantly, so this mostly exists for completeness / future use).
// @access Private
const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id });

    if (!order) {
      res.status(404);
      throw new Error("Order not found");
    }
    if (order.status !== "PENDING") {
      res.status(400);
      throw new Error("Only pending orders can be cancelled");
    }

    order.status = "CANCELLED";
    await order.save();

    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

module.exports = { getOrders, placeOrder, cancelOrder };
