const Comment = require("../models/Comment");
const Ticket = require("../models/Ticket");
const eventEmitter = require("../utils/eventEmitter");

// Add Comment
const addComment = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        message: "Comment message is required",
      });
    }

    const ticket = await Ticket.findById(req.params.ticketId);

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    // Only ticket owner or admin can comment
    if (
      ticket.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    const comment = await Comment.create({
      ticket: ticket._id,
      user: req.user._id,
      message: message.trim(),
    });

    await comment.populate("user", "name email");

    eventEmitter.emit("ticketActivity", {
      ticketId: ticket._id,
      userId: req.user._id,
      action: "Comment Added",
      details: "A new comment was added to the ticket",
    });

    res.status(201).json({
      message: "Comment added successfully",
      comment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Ticket Comments
const getComments = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.ticketId);

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    if (
      ticket.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    const comments = await Comment.find({
      ticket: ticket._id,
    })
      .populate("user", "name email")
      .sort({ createdAt: 1 });

    res.status(200).json({
      count: comments.length,
      comments,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addComment,
  getComments,
};
