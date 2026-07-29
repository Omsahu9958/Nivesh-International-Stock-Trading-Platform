// components/landing/Products.js
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine, faListCheck, faWallet, faClockRotateLeft } from "@fortawesome/free-solid-svg-icons";
import Navbar from "./Navbar";
import Footer from "./Footer";

const PRODUCTS = [
  {
    icon: faChartLine,
    title: "Live watchlist",
    text: "Track any international ticker with prices refreshed from Marketstack, right on your dashboard sidebar.",
    seed: "watchlist",
  },
  {
    icon: faWallet,
    title: "Simulated trading",
    text: "Place BUY/SELL orders against a virtual balance and see your holdings and positions update instantly.",
    seed: "trading",
  },
  {
    icon: faListCheck,
    title: "Portfolio tracking",
    text: "See live profit & loss on every holding and intraday position, with a visual breakdown by value.",
    seed: "portfolio",
  },
  {
    icon: faClockRotateLeft,
    title: "Order history",
    text: "Every order you place is logged permanently, so you can review your full trading history any time.",
    seed: "history",
  },
];

const Products = () => (
  <div>
    <Navbar />

    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Products</h1>
        <p className="text-muted">Everything you need to practice investing in global markets.</p>
      </div>

      {PRODUCTS.map((p, i) => (
        <div className={"row align-items-center g-4 mb-5 " + (i % 2 === 1 ? "flex-lg-row-reverse" : "")} key={p.title}>
          <div className="col-lg-6">
            <FontAwesomeIcon icon={p.icon} size="2x" style={{ color: "var(--nv-brown)" }} className="mb-3" />
            <h3>{p.title}</h3>
            <p className="text-muted">{p.text}</p>
          </div>
          <div className="col-lg-6 text-center">
            <img
              src={`/images/products/${p.seed}.jpg`}
              alt={p.title}
              className="img-fluid rounded-4 shadow-sm"
            />
          </div>
        </div>
      ))}
    </div>

    <Footer />
  </div>
);

export default Products;
