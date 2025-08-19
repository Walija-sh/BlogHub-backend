const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config({ path: './.env' });
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");



const app = express();

// Middlewares
app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);


// Test route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to BlogHub API 🚀" });
});

module.exports = app;
