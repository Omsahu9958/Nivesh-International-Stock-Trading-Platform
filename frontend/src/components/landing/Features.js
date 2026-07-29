// components/landing/Features.js
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe, faBolt, faShieldHalved, faWallet } from "@fortawesome/free-solid-svg-icons";

const FEATURES = [
  { icon: faGlobe, title: "Global markets", text: "Trade major US-listed stocks and ETFs from one dashboard." },
  { icon: faBolt, title: "Live pricing", text: "Quotes powered by the Marketstack market data API." },
  { icon: faShieldHalved, title: "Secure by design", text: "Passwords are hashed and every session is protected by JWT." },
  { icon: faWallet, title: "Virtual funds", text: "Practice with a virtual balance before risking real capital." },
];

const Features = () => (
  <div className="container py-5">
    <div className="row g-4">
      {FEATURES.map((f) => (
        <div className="col-md-3 col-sm-6" key={f.title}>
          <div className="nv-card p-4 h-100 text-center">
            <FontAwesomeIcon icon={f.icon} size="2x" style={{ color: "var(--nv-brown)" }} className="mb-3" />
            <h5>{f.title}</h5>
            <p className="text-muted small mb-0">{f.text}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Features;
