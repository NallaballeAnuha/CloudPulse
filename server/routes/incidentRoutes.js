const express = require("express");
const router = express.Router();

const {
  getAllIncidents,
  getIncidentById,
  acknowledgeIncident,
  resolveIncident
} = require("../controllers/incidentController");

router.get("/", getAllIncidents);
router.get("/:id", getIncidentById);
router.patch("/:id/acknowledge", acknowledgeIncident);
router.patch("/:id/resolve", resolveIncident);

module.exports = router;