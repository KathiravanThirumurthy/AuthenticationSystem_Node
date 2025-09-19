const express = require("express");
const app = express();
const cookieParser = require('cookie-parser');

// Middleware
app.use(express.json());
app.use(cookieParser())

// Routes

const authRoutes = require("./routes/authRoutes");
app.use("/api", authRoutes);

const profileRoutes = require("./routes/profileRoutes");
app.use("/api", profileRoutes);

module.exports = app;
