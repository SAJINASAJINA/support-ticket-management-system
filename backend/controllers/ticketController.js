const Ticket = require("../models/Ticket");
const eventEmitter = require("../utils/eventEmitter");

// CREATE TICKET
const createTicket = async (req, res) => {
  try {
    const { title, description, category, priority } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        message: "Title, description and category are required",
      });
    }

    const ticket = await Ticket.create({
      title,
      description,
      category,
      priority: priority || "Medium",
      user: req.user._id,
    });
    eventEmitter.emit("ticketActivity", {
      ticketId: ticket._id,
      userId: req.user._id,
      action: "Ticket Created",
      details: "A new ticket was created",
    });

    res.status(201).json({
      message: "Ticket created successfully",
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL TICKETS
const getTickets = async (req, res) => {
  try {
    let filter = {};

    // Normal users can see only their tickets
    if (req.user.role === "user") {
      filter.user = req.user._id;
    }

    // Admin can filter all tickets
    if (req.user.role === "admin") {
      if (req.query.status) {
        filter.status = req.query.status;
      }

      if (req.query.priority) {
        filter.priority = req.query.priority;
      }
    }

    const tickets = await Ticket.find(filter)
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: tickets.length,
      tickets,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET SINGLE TICKET
const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id).populate(
      "user",
      "name email",
    );

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    if (
      req.user.role !== "admin" &&
      ticket.user._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    res.status(200).json({ ticket });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE TICKET
const updateTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    if (ticket.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You can update only your tickets",
      });
    }

    if (ticket.status !== "Open") {
      return res.status(400).json({
        message: "Only Open tickets can be edited",
      });
    }

    const { title, description, category } = req.body;

    if (title !== undefined) ticket.title = title;
    if (description !== undefined) ticket.description = description;
    if (category !== undefined) ticket.category = category;

    await ticket.save();

    res.status(200).json({
      message: "Ticket updated successfully",
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE TICKET
const deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    if (ticket.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You can delete only your tickets",
      });
    }

    if (ticket.status !== "Open") {
      return res.status(400).json({
        message: "Only Open tickets can be deleted",
      });
    }

    await ticket.deleteOne();

    res.status(200).json({
      message: "Ticket deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Admin Update Ticket Status and Priority
const adminUpdateTicket = async (req, res) => {
  try {
    const { status, priority } = req.body;

    const ticket = await Ticket.findById(req.params.id);
    const oldStatus = ticket.status;
    const oldPriority = ticket.priority;

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    if (status) {
      ticket.status = status;
    }

    if (priority) {
      ticket.priority = priority;
    }

    await ticket.save();
    if (oldStatus !== ticket.status) {
      eventEmitter.emit("ticketActivity", {
        ticketId: ticket._id,
        userId: req.user._id,
        action: "Status Changed",
        details: `Status changed from ${oldStatus} to ${ticket.status}`,
      });
    }

    if (oldPriority !== ticket.priority) {
      eventEmitter.emit("ticketActivity", {
        ticketId: ticket._id,
        userId: req.user._id,
        action: "Priority Changed",
        details: `Priority changed from ${oldPriority} to ${ticket.priority}`,
      });
    }

    res.status(200).json({
      message: "Ticket updated successfully by Admin",
      ticket,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  adminUpdateTicket,
};
