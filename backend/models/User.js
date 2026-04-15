const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstName: { type: String, default: "" },
  lastName: { type: String, default: "" },

  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },

  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  },

  // profile details
  avatar: { type: String, default: "" }, // will store /uploads/filename.png
  phone: { type: String, default: "" },
  address: { type: String, default: "" },

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
