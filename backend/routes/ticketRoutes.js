const express = require("express");

const router = express.Router();

const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  adminUpdateTicket,
} = require("../controllers/ticketController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// Create ticket
router.post("/", protect, createTicket);

// Get all tickets (User: own tickets, Admin: all tickets)
router.get("/", protect, getTickets);

// Get single ticket
router.get("/:id", protect, getTicketById);

// Update ticket
router.put("/:id", protect, updateTicket);

// Delete ticket
router.delete("/:id", protect, deleteTicket);

// Admin update ticket status and priority
router.put("/admin/:id", protect, adminOnly, adminUpdateTicket);

module.exports = router;
