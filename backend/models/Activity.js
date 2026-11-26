const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    ticket: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ticket",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    action: {
      type: String,
      enum: [
        "Ticket Created",
        "Ticket Updated",
        "Status Changed",
        "Priority Changed",
        "Comment Added",
        "Ticket Deleted",
      ],
      required: true,
    },
    details: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

const Activity = mongoose.model("Activity", activitySchema);

module.exports = Activity;
