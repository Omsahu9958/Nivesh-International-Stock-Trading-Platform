// api/axios.js
// One shared axios instance for the whole app. Automatically attaches the
// JWT (if we have one) to every request, and redirects to /login if the
// backend ever responds with 401 (expired/invalid token).

import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3002/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("nivesh_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("nivesh_token");
      localStorage.removeItem("nivesh_user");
      if (window.location.pathname.startsWith("/dashboard")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
