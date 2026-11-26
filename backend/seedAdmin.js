require("dotenv").config();

const mongoose = require("mongoose");
const User = require("./models/User");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const adminEmail = process.env.ADMIN_EMAIL;

    if (!adminEmail) {
      throw new Error("ADMIN_EMAIL is missing in .env file");
    }

    const user = await User.findOneAndUpdate(
      { email: adminEmail.toLowerCase() },
      { role: "admin" },
      { new: true },
    );

    if (!user) {
      console.log("User not found. Register this email first.");
    } else {
      console.log("Admin role assigned successfully!");
      console.log("Admin Email:", user.email);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

createAdmin();
