// components/landing/Navbar.js
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../../context/AuthContext";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/products", label: "Products" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
  { to: "/support", label: "Support" },
];

const Navbar = () => {
  const { isAuthenticated } = useAuth();

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{ backgroundColor: "var(--nv-ivory)", borderBottom: "1px solid var(--nv-tan)" }}
    >
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/" style={{ color: "var(--nv-text)" }}>
          <FontAwesomeIcon icon={faChartLine} className="me-2" style={{ color: "var(--nv-brown)" }} />
          Nivesh
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nvNavbarLinks"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nvNavbarLinks">
          <ul className="navbar-nav mx-auto">
            {NAV_LINKS.map((link) => (
              <li className="nav-item" key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    "nav-link px-3" + (isActive ? " fw-semibold" : " text-muted")
                  }
                  style={({ isActive }) => (isActive ? { color: "var(--nv-brown)" } : undefined)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="d-flex gap-2">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn nv-btn-primary btn-sm px-3">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-secondary btn-sm px-3">
                  Login
                </Link>
                <Link to="/signup" className="btn nv-btn-primary btn-sm px-3">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
