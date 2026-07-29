// components/dashboard/Funds.js
import React, { useEffect, useState } from "react";
import api from "../../api/axios";

const Funds = () => {
  const [funds, setFunds] = useState(null);
  const [amount, setAmount] = useState(1000);
  const [loading, setLoading] = useState(true);

  const loadFunds = async () => {
    const { data } = await api.get("/funds");
    setFunds(data.data);
    setLoading(false);
  };

  useEffect(() => {
    loadFunds();
  }, []);

  const handleAddFunds = async (e) => {
    e.preventDefault();
    await api.post("/funds/add", { amount: Number(amount) });
    loadFunds();
  };

  if (loading) return <p className="text-muted">Loading funds...</p>;

  return (
    <div className="row g-3">
      <div className="col-md-4">
        <div className="nv-card p-3">
          <div className="text-muted small">Available balance</div>
          <div className="fs-3 fw-semibold">${funds.availableBalance.toFixed(2)}</div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="nv-card p-3">
          <div className="text-muted small">Used margin</div>
          <div className="fs-3 fw-semibold">${funds.usedMargin.toFixed(2)}</div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="nv-card p-3">
          <div className="text-muted small mb-2">Add virtual funds</div>
          <form className="d-flex gap-2" onSubmit={handleAddFunds}>
            <input
              type="number"
              min="1"
              className="form-control"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <button className="btn nv-btn-primary" type="submit">Add</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Funds;
