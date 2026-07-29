// components/dashboard/Summary.js
// The dashboard landing tab: a quick snapshot of funds + holdings P&L,
// plus a bar chart comparing invested vs. current value per holding.

import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const Summary = () => {
  const { user } = useAuth();
  const [funds, setFunds] = useState(null);
  const [holdings, setHoldings] = useState([]);

  useEffect(() => {
    api.get("/funds").then(({ data }) => setFunds(data.data));
    api.get("/portfolio/holdings").then(({ data }) => setHoldings(data.data));
  }, []);

  const totalInvested = holdings.reduce((sum, h) => sum + h.investedValue, 0);
  const totalCurrent = holdings.reduce((sum, h) => sum + h.currentValue, 0);
  const totalPnl = totalCurrent - totalInvested;

  const chartData = {
    labels: holdings.map((h) => h.symbol),
    datasets: [
      {
        label: "Invested value",
        data: holdings.map((h) => h.investedValue),
        backgroundColor: "#c9dbf0",
        borderRadius: 4,
      },
      {
        label: "Current value",
        data: holdings.map((h) => h.currentValue),
        backgroundColor: "#2f6fed",
        borderRadius: 4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  return (
    <div>
      <h4>Hi, {user?.fullName} 👋</h4>
      <p className="text-muted">Here's how your portfolio is doing.</p>

      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="nv-card p-3">
            <div className="text-muted small">Available balance</div>
            <div className="fs-4 fw-semibold">
              ${funds ? funds.availableBalance.toFixed(2) : "—"}
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="nv-card p-3">
            <div className="text-muted small">Invested value</div>
            <div className="fs-4 fw-semibold">${totalInvested.toFixed(2)}</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="nv-card p-3">
            <div className="text-muted small">Current value</div>
            <div className="fs-4 fw-semibold">${totalCurrent.toFixed(2)}</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="nv-card p-3">
            <div className="text-muted small">Total P&amp;L</div>
            <div className={"fs-4 fw-semibold " + (totalPnl >= 0 ? "nv-text-green" : "nv-text-red")}>
              ${totalPnl.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {holdings.length > 0 && (
        <div className="nv-card p-4">
          <h6 className="mb-3">Holdings: invested vs. current value</h6>
          <Bar data={chartData} options={chartOptions} />
        </div>
      )}
    </div>
  );
};

export default Summary;
