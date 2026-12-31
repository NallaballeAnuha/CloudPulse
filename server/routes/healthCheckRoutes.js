const express = require("express");

const router = express.Router();

const {
  runHealthCheck,
  getHealthCheckHistory
} = require("../controllers/healthCheckController");

// Run a health check
router.post("/:id/check", runHealthCheck);

// Get health check history
router.get("/:id/history", getHealthCheckHistory);

module.exports = router;