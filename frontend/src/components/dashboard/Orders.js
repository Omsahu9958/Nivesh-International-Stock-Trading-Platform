// components/dashboard/Orders.js
import React, { useEffect, useState } from "react";

import api from "../../api/axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/orders").then(({ data }) => {
      setOrders(data.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="text-muted">Loading orders...</p>;
  if (orders.length === 0) return <p className="text-muted">You haven't placed any orders yet.</p>;

  return (
    <div className="nv-card p-3">
      <table className="table mb-0 align-middle">
        <thead>
          <tr className="text-muted small">
            <th>Date</th>
            <th>Symbol</th>
            <th>Type</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td className="small text-muted">{new Date(o.createdAt).toLocaleString()}</td>
              <td className="fw-semibold">{o.symbol}</td>
              <td className={o.orderType === "BUY" ? "nv-text-green" : "nv-text-red"}>
                {o.orderType}
              </td>
              <td>{o.product}</td>
              <td>{o.quantity}</td>
              <td>${o.price.toFixed(2)}</td>
              <td>{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
