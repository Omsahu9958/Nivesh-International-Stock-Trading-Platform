// components/dashboard/TopBar.js
import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine, faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../../context/AuthContext";

const TopBar = () => {
  const { user, logout } = useAuth();

  return (
    <nav
      className="navbar d-flex justify-content-between px-3"
      style={{ backgroundColor: "var(--nv-ivory)", borderBottom: "1px solid var(--nv-tan)", height: 56 }}
    >
      <Link to="/dashboard" className="navbar-brand fw-bold" style={{ color: "var(--nv-text)" }}>
        <FontAwesomeIcon icon={faChartLine} className="me-2" style={{ color: "var(--nv-brown)" }} />
        Nivesh
      </Link>

      <div className="d-flex align-items-center gap-3">
        <span className="text-muted small">Hi, {user?.fullName?.split(" ")[0]}</span>
        <button className="btn btn-sm btn-outline-secondary" onClick={logout}>
          <FontAwesomeIcon icon={faRightFromBracket} className="me-1" />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default TopBar;
