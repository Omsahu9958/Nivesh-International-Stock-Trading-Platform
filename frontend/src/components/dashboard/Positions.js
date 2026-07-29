// components/dashboard/Positions.js
import React, { useEffect, useState } from "react";
import api from "../../api/axios";

const Positions = () => {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/portfolio/positions").then(({ data }) => {
      setPositions(data.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="text-muted">Loading positions...</p>;
  if (positions.length === 0) return <p className="text-muted">No open positions.</p>;

  return (
    <div className="nv-card p-3">
      <table className="table mb-0 align-middle">
        <thead>
          <tr className="text-muted small">
            <th>Product</th>
            <th>Symbol</th>
            <th>Qty</th>
            <th>Avg. price</th>
            <th>LTP</th>
            <th>P&amp;L</th>
          </tr>
        </thead>
        <tbody>
          {positions.map((p) => (
            <tr key={p.id}>
              <td>{p.product}</td>
              <td className="fw-semibold">{p.symbol}</td>
              <td>{p.quantity}</td>
              <td>${p.avgPrice.toFixed(2)}</td>
              <td>${p.currentPrice.toFixed(2)}</td>
              <td className={p.pnl >= 0 ? "nv-text-green" : "nv-text-red"}>
                ${p.pnl.toFixed(2)} ({p.pnlPercent.toFixed(2)}%)
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Positions;
