// components/dashboard/LiveChart.js
// A "live" price chart via polling: since Marketstack's REST endpoints
// (and our dummy-data fallback) don't push data, this calls
// GET /api/market/quote/:symbol on an interval and appends each new price
// to a running line chart. Swap POLL_INTERVAL_MS or the polling logic for
// a WebSocket feed later if you move to a streaming-capable data provider.

import React, { useEffect, useRef, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import api from "../../api/axios";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const POLL_INTERVAL_MS = 5000;
const MAX_POINTS = 30;

const LiveChart = () => {
  const [symbol, setSymbol] = useState("AAPL");
  const [inputValue, setInputValue] = useState("AAPL");
  const [points, setPoints] = useState([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    setPoints([]);

    const fetchQuote = async () => {
      try {
        const { data } = await api.get(`/market/quote/${symbol}`);
        const quote = data.data;
        setPoints((prev) =>
          [...prev, { time: new Date().toLocaleTimeString(), price: quote.price }].slice(-MAX_POINTS)
        );
      } catch (err) {
        console.error("Failed to fetch live quote", err);
      }
    };

    fetchQuote();
    intervalRef.current = setInterval(fetchQuote, POLL_INTERVAL_MS);
    return () => clearInterval(intervalRef.current);
  }, [symbol]);

  const chartData = {
    labels: points.map((p) => p.time),
    datasets: [
      {
        label: symbol,
        data: points.map((p) => p.price),
        borderColor: "#2f6fed",
        backgroundColor: "rgba(47, 111, 237, 0.15)",
        tension: 0.3,
        fill: true,
        pointRadius: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    animation: false,
    plugins: { legend: { display: false } },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) setSymbol(inputValue.trim().toUpperCase());
  };

  return (
    <div className="nv-card p-4">
      <form className="d-flex gap-2 mb-3" onSubmit={handleSubmit} style={{ maxWidth: 300 }}>
        <input
          className="form-control"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value.toUpperCase())}
        />
        <button className="btn nv-btn-primary" type="submit">
          Track
        </button>
      </form>

      <h6 className="mb-3">
        {symbol} {points.length > 0 && `— $${points[points.length - 1].price.toFixed(2)}`}
      </h6>

      {points.length === 0 ? (
        <p className="text-muted">Fetching live price…</p>
      ) : (
        <Line data={chartData} options={chartOptions} />
      )}

      <p className="text-muted small mt-3 mb-0">
        Updates every {POLL_INTERVAL_MS / 1000}s from /api/market/quote/{symbol}.
      </p>
    </div>
  );
};

export default LiveChart;
