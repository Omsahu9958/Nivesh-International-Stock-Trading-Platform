// components/dashboard/WatchList.js
// Sidebar list of the user's watched tickers. Fetches from the backend
// (which enriches each symbol with a live/dummy quote), lets the user
// add a new symbol by typing it, remove one, or open the buy/sell modal.

import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faXmark, faArrowUp, faArrowDown } from "@fortawesome/free-solid-svg-icons";
import api from "../../api/axios";
import { useGeneralContext } from "../../context/GeneralContext";

const WatchList = () => {
  const [items, setItems] = useState([]);
  const [newSymbol, setNewSymbol] = useState("");
  const [loading, setLoading] = useState(true);
  const { openOrderWindow } = useGeneralContext();

  const loadWatchlist = async () => {
    try {
      const { data } = await api.get("/watchlist");
      setItems(data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWatchlist();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newSymbol.trim()) return;
    try {
      await api.post("/watchlist", { symbol: newSymbol.trim() });
      setNewSymbol("");
      loadWatchlist();
    } catch (err) {
      alert(err.response?.data?.message || "Could not add symbol");
    }
  };

  const handleRemove = async (id) => {
    await api.delete(`/watchlist/${id}`);
    loadWatchlist();
  };

  return (
    <div>
      <form className="d-flex mb-3" onSubmit={handleAdd}>
        <input
          className="form-control form-control-sm"
          placeholder="Add symbol e.g. AAPL"
          value={newSymbol}
          onChange={(e) => setNewSymbol(e.target.value.toUpperCase())}
        />
        <button className="btn btn-sm nv-btn-primary ms-2" type="submit">
          <FontAwesomeIcon icon={faPlus} />
        </button>
      </form>

      {loading && <p className="text-muted small">Loading watchlist...</p>}
      {!loading && items.length === 0 && (
        <p className="text-muted small">No symbols yet — add one above.</p>
      )}

      {items.map((item) => {
        const quote = item.quote;
        const isUp = quote && quote.changePercent >= 0;

        return (
          <div className="nv-watchlist-item" key={item.id}>
            <div>
              <div className="fw-semibold">{item.symbol}</div>
              {quote && (
                <div className={"small " + (isUp ? "nv-text-green" : "nv-text-red")}>
                  <FontAwesomeIcon icon={isUp ? faArrowUp : faArrowDown} className="me-1" />
                  {quote.price?.toFixed(2)} ({quote.changePercent?.toFixed(2)}%)
                </div>
              )}
            </div>

            <div className="nv-watchlist-actions">
              <button title="Buy" onClick={() => openOrderWindow(item.symbol, "BUY")}>B</button>
              <button title="Sell" onClick={() => openOrderWindow(item.symbol, "SELL")}>S</button>
              <button title="Remove" onClick={() => handleRemove(item.id)}>
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default WatchList;
