// context/AuthContext.js
// Holds the logged-in user + JWT for the whole app, backed by
// localStorage so a refresh doesn't log the user out. login()/register()
// call the backend, save the token, and update state; logout() clears it.

import React, { createContext, useContext, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("nivesh_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("nivesh_token"));

  const persistSession = (data) => {
    localStorage.setItem("nivesh_token", data.token);
    localStorage.setItem("nivesh_user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    persistSession(data);
    return data;
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    persistSession(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("nivesh_token");
    localStorage.removeItem("nivesh_user");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isAuthenticated: !!token, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
