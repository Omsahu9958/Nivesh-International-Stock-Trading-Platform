// components/dashboard/Menu.js
import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Summary", end: true },
  { to: "/dashboard/live", label: "Live Chart" },
  { to: "/dashboard/orders", label: "Orders" },
  { to: "/dashboard/holdings", label: "Holdings" },
  { to: "/dashboard/positions", label: "Positions" },
  { to: "/dashboard/funds", label: "Funds" },
];

const Menu = () => (
  <ul className="nav nav-tabs px-3" style={{ borderBottom: "1px solid var(--nv-tan)" }}>
    {links.map((link) => (
      <li className="nav-item" key={link.to}>
        <NavLink
          to={link.to}
          end={link.end}
          className={({ isActive }) => "nav-link" + (isActive ? " active fw-semibold" : " text-muted")}
        >
          {link.label}
        </NavLink>
      </li>
    ))}
  </ul>
);

export default Menu;
