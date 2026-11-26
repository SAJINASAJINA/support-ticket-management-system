const eventEmitter = require("./eventEmitter");
const Activity = require("../models/Activity");

eventEmitter.on("ticketActivity", async (data) => {
  try {
    await Activity.create({
      ticket: data.ticketId,
      user: data.userId,
      action: data.action,
      details: data.details,
    });

    console.log("Activity logged:", data.action);
  } catch (error) {
    console.error("Activity Log Error:", error.message);
  }
});

module.exports = eventEmitter;
