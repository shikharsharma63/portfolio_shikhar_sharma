// ===================================================
//  Personal Portfolio Backend — Node.js + Express.js
//  Database: MongoDB (via Mongoose)
//  Author: Shikhar Sharma
// ===================================================

const express  = require("express");
const mongoose = require("mongoose");
const cors     = require("cors");
require("dotenv").config();

const projectRoutes = require("./routes/projects");
const contactRoutes = require("./routes/contact");

const app  = express();
const PORT = process.env.PORT || 5000;

// ===== MIDDLEWARE =====
app.use(cors({ origin: "*" })); // Restrict to your frontend URL in production
app.use(express.json());

// ===== DATABASE CONNECTION =====
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser:    true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// ===== ROUTES =====
app.use("/api/projects", projectRoutes);
app.use("/api/contact",  contactRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Portfolio API running 🚀", status: "OK" });
});

// ===== START SERVER =====
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
