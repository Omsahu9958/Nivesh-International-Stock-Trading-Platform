// App.js
// Top-level router. Landing pages are public; /dashboard/* is protected
// and requires a logged-in user (see ProtectedRoute.js).

import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./components/landing/Home";
import About from "./components/landing/About";
import Pricing from "./components/landing/Pricing";
import Support from "./components/landing/Support";
import Products from "./components/landing/Products";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import NotFound from "./components/landing/NotFound";

import Dashboard from "./components/dashboard/Dashboard";
import ProtectedRoute from "./components/dashboard/ProtectedRoute";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/support" element={<Support />} />
      <Route path="/products" element={<Products />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/dashboard/*"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
