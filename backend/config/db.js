// config/db.js
// Handles the MongoDB connection. Kept separate from server.js so it can be
// reused (e.g. by seed scripts) without booting the whole Express app.

const mongoose = require("mongoose");
const dns = require("dns");

// Some ISPs / routers / VPNs don't resolve the `mongodb+srv://` DNS SRV
// record correctly, which shows up as "querySrv ECONNREFUSED". Pointing
// Node at Google's public DNS resolver fixes this in almost all cases.
dns.setServers(["8.8.8.8", "8.8.4.4"]);

// Cache the connection across invocations - on Vercel a new invocation can
// reuse a warm container, and without this each request would try to open
// a brand new MongoDB connection and quickly exhaust Atlas's connection limit.
let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;

  try {
    const uri = process.env.MONGO_URL;

    if (!uri) {
      throw new Error("MONGO_URL is not defined in .env");
    }

    const conn = await mongoose.connect(uri);
    isConnected = conn.connections[0].readyState === 1;
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    throw error; // let the caller (server.js / seed.js) decide how to handle it
  }
};

module.exports = connectDB;
