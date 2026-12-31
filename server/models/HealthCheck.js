const mongoose = require("mongoose");

const healthCheckSchema = new mongoose.Schema(
  {
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true
    },

    status: {
      type: String,
      enum: ["Healthy", "Unhealthy"],
      required: true
    },

    statusCode: {
      type: Number,
      default: null
    },

    responseTime: {
      type: Number,
      default: null
    },

    errorMessage: {
      type: String,
      default: ""
    },

    checkedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("HealthCheck", healthCheckSchema);