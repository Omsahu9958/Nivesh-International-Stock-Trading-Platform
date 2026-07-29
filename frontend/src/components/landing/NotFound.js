// components/landing/NotFound.js
import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="container text-center py-5">
    <h1 className="display-4">404</h1>
    <p className="text-muted">This page doesn't exist.</p>
    <Link to="/" className="btn nv-btn-primary">Back home</Link>
  </div>
);

export default NotFound;
