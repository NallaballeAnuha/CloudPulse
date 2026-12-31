const Incident = require("../models/Incident");

// Get all incidents
const getAllIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find()
      .populate("service", "name url")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: incidents.length,
      data: incidents
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get incident by ID
const getIncidentById = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id)
      .populate("service", "name url");

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    res.status(200).json({
      success: true,
      data: incident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Acknowledge an incident
const acknowledgeIncident = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    if (incident.status !== "Open") {
      return res.status(400).json({
        success: false,
        message: "Only open incidents can be acknowledged"
      });
    }

    incident.status = "Acknowledged";
    await incident.save();

    res.status(200).json({
      success: true,
      message: "Incident acknowledged",
      data: incident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Resolve an incident manually
const resolveIncident = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    if (incident.status === "Resolved") {
      return res.status(400).json({
        success: false,
        message: "Incident is already resolved"
      });
    }

    incident.status = "Resolved";
    incident.resolvedAt = new Date();
    await incident.save();

    res.status(200).json({
      success: true,
      message: "Incident resolved",
      data: incident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getAllIncidents,
  getIncidentById,
  acknowledgeIncident,
  resolveIncident
};