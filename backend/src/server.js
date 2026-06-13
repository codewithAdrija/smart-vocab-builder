require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const wordRoutes = require("./routes/wordRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Mongo Connected");
  })
  .catch((err) => {
    console.log("Mongo Error:", err);
  });

// Test Route
app.get("/", (req, res) => {
  res.send("Server Running");
});

// Word Routes
app.use("/api/words", wordRoutes);
app.use("/api/review", reviewRoutes);

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});