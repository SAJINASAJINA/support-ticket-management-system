const express = require("express");
const router = express.Router();

const { getActivities } = require("../controllers/activityController");
const { protect } = require("../middleware/authMiddleware");

// Get ticket activity logs
router.get("/:ticketId", protect, getActivities);

module.exports = router;
