const express = require("express");
const router = express.Router();

const { addComment, getComments } = require("../controllers/commentController");

const { protect } = require("../middleware/authMiddleware");

// Add comment to a ticket
router.post("/:ticketId", protect, addComment);

// Get all comments of a ticket
router.get("/:ticketId", protect, getComments);

module.exports = router;
