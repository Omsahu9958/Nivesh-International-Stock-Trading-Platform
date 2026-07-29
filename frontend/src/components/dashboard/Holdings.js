// components/dashboard/Holdings.js
import React, { useEffect, useState } from "react";
import api from "../../api/axios";

const Holdings = () => {
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/portfolio/holdings").then(({ data }) => {
      setHoldings(data.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="text-muted">Loading holdings...</p>;
  if (holdings.length === 0) return <p className="text-muted">You don't own any stocks yet.</p>;

  return (
    <div className="nv-card p-3">
      <table className="table mb-0 align-middle">
        <thead>
          <tr className="text-muted small">
            <th>Symbol</th>
            <th>Qty</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Current value</th>
            <th>P&amp;L</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map((h) => (
            <tr key={h.id}>
              <td className="fw-semibold">{h.symbol}</td>
              <td>{h.quantity}</td>
              <td>${h.avgBuyPrice.toFixed(2)}</td>
              <td>${h.currentPrice.toFixed(2)}</td>
              <td>${h.currentValue.toFixed(2)}</td>
              <td className={h.pnl >= 0 ? "nv-text-green" : "nv-text-red"}>
                ${h.pnl.toFixed(2)} ({h.pnlPercent.toFixed(2)}%)
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Holdings;
