// components/dashboard/BuyActionWindow.js
// The buy/sell order modal, opened from the WatchList. Fetches a live
// quote to prefill the price, lets the user tweak qty/price/product, and
// submits to POST /api/orders.

import React, { useEffect, useState } from "react";
import api from "../../api/axios";

const BuyActionWindow = ({ symbol, orderMode, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(0);
  const [product, setProduct] = useState("DELIVERY");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/market/quote/${symbol}`).then(({ data }) => {
      setPrice(data.data.price);
    });
  }, [symbol]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.post("/orders", {
        symbol,
        name: symbol,
        orderType: orderMode,
        product,
        mode: "MARKET",
        quantity: Number(quantity),
        price: Number(price),
      });
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Order failed");
    } finally {
      setSubmitting(false);
    }
  };

  const isBuy = orderMode === "BUY";

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "rgba(0,0,0,0.4)", zIndex: 1050 }}
      onClick={onClose}
    >
      <div
        className="nv-card p-4"
        style={{ width: 360 }}
        onClick={(e) => e.stopPropagation()}
      >
        <h5 className={isBuy ? "nv-text-green" : "nv-text-red"}>
          {isBuy ? "Buy" : "Sell"} {symbol}
        </h5>

        {error && <div className="alert alert-danger py-2 small">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="row g-2 mb-2">
            <div className="col">
              <label className="form-label small">Quantity</label>
              <input
                type="number"
                min="1"
                className="form-control"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </div>
            <div className="col">
              <label className="form-label small">Price</label>
              <input
                type="number"
                min="0"
                step="0.01"
                className="form-control"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label small">Product</label>
            <select
              className="form-select"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            >
              <option value="DELIVERY">Delivery (long-term holding)</option>
              <option value="INTRADAY">Intraday</option>
            </select>
          </div>

          <div className="small text-muted mb-3">
            Est. total: ${(Number(quantity) * Number(price) || 0).toFixed(2)}
          </div>

          <div className="d-flex gap-2">
            <button
              type="submit"
              className={"btn flex-grow-1 " + (isBuy ? "btn-success" : "btn-danger")}
              disabled={submitting}
            >
              {submitting ? "Placing..." : isBuy ? "Buy" : "Sell"}
            </button>
            <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BuyActionWindow;
