const Service = require("../models/Service");
const HealthCheck = require("../models/HealthCheck");
const Incident = require("../models/Incident");
const checkServiceHealth = require("../services/healthCheckService");
const mongoose = require("mongoose");

// Perform health check
const runHealthCheck = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
  return res.status(400).json({
    success: false,
    message: "Invalid service ID"
  });
}

const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    if (!service.isActive) {
      return res.status(400).json({
        success: false,
        message: "This service is inactive"
      });
    }

    // Check the actual website
    const result = await checkServiceHealth(service.url);

    // Save health check result
    const healthCheck = await HealthCheck.create({
      service: service._id,
      status: result.status,
      statusCode: result.statusCode,
      responseTime: result.responseTime,
      errorMessage: result.errorMessage
    });

    // Update current service status
    service.status = result.status;
    await service.save();

    let incident = null;

    if (result.status === "Unhealthy") {

      // Check whether an active incident already exists
      incident = await Incident.findOne({
        service: service._id,
        status: { $in: ["Open", "Acknowledged"] }
      });

      // Create a new incident only if none exists
      if (!incident) {
        incident = await Incident.create({
          service: service._id,
          title: `${service.name} is Unhealthy`,
          description: result.errorMessage || "Service health check failed",
          status: "Open"
        });
      }

    } else {

      // Resolve an active incident when service recovers
      incident = await Incident.findOne({
        service: service._id,
        status: { $in: ["Open", "Acknowledged"] }
      });

      if (incident) {
        incident.status = "Resolved";
        incident.resolvedAt = new Date();
        await incident.save();
      }
    }

    res.status(200).json({
      success: true,
      message: "Health check completed",
      data: {
        serviceName: service.name,
        healthCheck,
        incident
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// Get health check history
const getHealthCheckHistory = async (req, res) => {
  try {
    const history = await HealthCheck.find({
      service: req.params.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: history.length,
      data: history
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


module.exports = {
  runHealthCheck,
  getHealthCheckHistory
};