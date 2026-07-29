// components/landing/Pricing.js
import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import Navbar from "./Navbar";
import Footer from "./Footer";

const PLANS = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    features: ["Virtual $100,000 starting balance", "Live watchlist quotes", "Unlimited paper trades"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    features: ["Everything in Starter", "Priority Marketstack refresh rate", "Historical charting", "Email support"],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["Everything in Pro", "Team accounts", "Dedicated support", "Custom data feeds"],
    highlight: false,
  },
];

const Pricing = () => (
  <div>
    <Navbar />

    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Simple, transparent pricing</h1>
        <p className="text-muted">Since Nivesh trades with virtual funds, there's no brokerage per order.</p>
      </div>

      <div className="row g-4 justify-content-center">
        {PLANS.map((plan) => (
          <div className="col-md-4" key={plan.name}>
            <div
              className="nv-card p-4 h-100"
              style={plan.highlight ? { borderColor: "var(--nv-brown)", borderWidth: 2 } : undefined}
            >
              {plan.highlight && (
                <span className="badge mb-2" style={{ backgroundColor: "var(--nv-brown)" }}>
                  Most popular
                </span>
              )}
              <h4>{plan.name}</h4>
              <div className="mb-3">
                <span className="display-6 fw-bold">{plan.price}</span>
                <span className="text-muted">{plan.period}</span>
              </div>
              <ul className="list-unstyled mb-4">
                {plan.features.map((f) => (
                  <li key={f} className="mb-2">
                    <FontAwesomeIcon icon={faCheck} className="me-2 nv-text-green" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/signup" className="btn nv-btn-primary w-100">
                Get started
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>

    <Footer />
  </div>
);

export default Pricing;
