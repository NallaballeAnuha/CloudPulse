const Service = require("../models/Service");
const mongoose = require("mongoose");
const HealthCheck = require("../models/HealthCheck");
const Incident = require("../models/Incident");
// Validate HTTP and HTTPS URLs
const isValidUrl = (value) => {
  try {
    const url = new URL(value);

    return (
      ["http:", "https:"].includes(url.protocol) &&
      Boolean(url.hostname)
    );
  } catch {
    return false;
  }
};

// Create a new service
const createService = async (req, res) => {
  try {
    const { name, url, description } = req.body;

    if (!name || !url) {
      return res.status(400).json({
        success: false,
        message: "Service name and URL are required"
      });
    }

    if (!isValidUrl(url)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid HTTP or HTTPS URL"
      });
    }

    const service = await Service.create({
      name,
      url,
      description
    });

    return res.status(201).json({
      success: true,
      message: "Service created successfully",
      data: service
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all services
const getServices = async (req, res) => {
  try {
    const services = await Service.find().sort({
      createdAt: -1
    });

    return res.status(200).json({
      success: true,
      count: services.length,
      data: services
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get service by ID
const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID"
      });
    }

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: service
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update service
const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, url, description } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID"
      });
    }

    if (!name || !url) {
      return res.status(400).json({
        success: false,
        message: "Service name and URL are required"
      });
    }

    if (!isValidUrl(url)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid HTTP or HTTPS URL"
      });
    }

    const service = await Service.findByIdAndUpdate(
      id,
      {
        name,
        url,
        description
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service updated successfully",
      data: service
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete service
const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID"
      });
    }

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    await Promise.all([
      HealthCheck.deleteMany({ service: id }),
      Incident.deleteMany({ service: id })
    ]);

    await Service.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Service and related records deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService
};