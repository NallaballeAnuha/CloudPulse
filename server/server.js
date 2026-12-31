const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const incidentRoutes = require("./routes/incidentRoutes");
require("dotenv").config();

const app = express();

const serviceRoutes = require("./routes/serviceRoutes");
const healthCheckRoutes = require("./routes/healthCheckRoutes");

// Middleware
app.use(cors());
app.use(express.json());


//Routes
app.use("/api/services", serviceRoutes);
app.use("/api/health-checks", healthCheckRoutes);
app.use("/api/incidents", incidentRoutes);

// Welcome API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to CloudPulse API"
  });
});

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CloudPulse server is running"
  });
});

// Start server after database connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in .env file");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`CloudPulse server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();