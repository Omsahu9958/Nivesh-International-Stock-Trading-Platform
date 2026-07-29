// components/landing/Hero.js
import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div style={{ backgroundColor: "var(--nv-cream)" }} className="py-5">
      <div className="container py-4">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <h1 className="fw-bold display-5 mb-3">Invest in global markets, simply.</h1>
            <p className="lead text-muted mb-4">
              Nivesh gives you a single place to research, watch, and trade stocks across
              international exchanges &mdash; powered by real-time market data.
            </p>
            <div className="d-flex gap-2">
              <Link to="/signup" className="btn nv-btn-primary btn-lg px-4">
                Create a free account
              </Link>
              <Link to="/products" className="btn btn-outline-secondary btn-lg px-4">
                Explore products
              </Link>
            </div>
          </div>
          <div className="col-lg-6 mt-4 mt-lg-0 text-center">
            <img
              src="/images/hero.jpg"
              alt="Nivesh trading dashboard preview"
              className="img-fluid rounded-4 shadow-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
