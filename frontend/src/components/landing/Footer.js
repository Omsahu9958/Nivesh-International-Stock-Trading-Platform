// components/landing/Footer.js
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer style={{ backgroundColor: "var(--nv-ivory)", borderTop: "1px solid var(--nv-tan)" }}>
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-md-4">
          <h5 className="fw-bold">Nivesh</h5>
          <p className="text-muted small">
            A simulated international investing platform built for learning purposes.
          </p>
        </div>
        <div className="col-md-2">
          <h6>Company</h6>
          <ul className="list-unstyled small">
            <li><Link to="/about" className="text-muted">About</Link></li>
            <li><Link to="/pricing" className="text-muted">Pricing</Link></li>
            <li><Link to="/support" className="text-muted">Support</Link></li>
          </ul>
        </div>
        <div className="col-md-2">
          <h6>Product</h6>
          <ul className="list-unstyled small">
            <li><Link to="/products" className="text-muted">Products</Link></li>
            <li><Link to="/signup" className="text-muted">Get started</Link></li>
          </ul>
        </div>
        <div className="col-md-4">
          <h6>Disclaimer</h6>
          <p className="text-muted small mb-0">
            Nivesh is an educational project and does not offer real brokerage services.
            Market data may be simulated.
          </p>
        </div>
      </div>

      <hr style={{ borderColor: "var(--nv-tan)" }} />

      <div className="d-flex flex-column flex-sm-row justify-content-between text-muted small">
        <span>&copy; {new Date().getFullYear()} Nivesh. All rights reserved.</span>
        <span>Created by Om Sahu</span>
      </div>
    </div>
  </footer>
);

export default Footer;
