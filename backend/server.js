// server.js
// Entry point. Wires together config, middleware and routes.
// Business logic lives in controllers/services, NOT here (MVC style).

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const authRoutes = require("./routes/authRoutes");
const marketRoutes = require("./routes/marketRoutes");
const watchlistRoutes = require("./routes/watchlistRoutes");
const portfolioRoutes = require("./routes/portfolioRoutes");
const orderRoutes = require("./routes/orderRoutes");
const fundRoutes = require("./routes/fundRoutes");

const app = express();

// ---- Core middleware ----
// FRONTEND_URL restricts CORS to your deployed frontend in production.
// Leave it unset locally and any origin is allowed (handy for dev).
app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(express.json()); // parses application/json bodies

// ---- Health check ----
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "nivesh-backend" });
});

// ---- REST API routes ----
app.use("/api/auth", authRoutes);
app.use("/api/market", marketRoutes);
app.use("/api/watchlist", watchlistRoutes);
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/funds", fundRoutes);

// ---- Error handling (must be last) ----
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3002;

// On Vercel, this file is imported as a serverless function (see
// api/index.js) - it must NOT call app.listen(). Locally, running
// `node server.js` / `npm run dev` still starts a normal server.
if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Nivesh backend running on http://localhost:${PORT}`);
      });
    })
    .catch(() => process.exit(1));
} else {
  // Serverless: connect lazily per invocation (connection is cached, see config/db.js)
  connectDB();
}

module.exports = app;
