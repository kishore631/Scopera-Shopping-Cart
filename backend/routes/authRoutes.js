const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

/* SIGNUP */
router.post("/signup", async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ msg: "User already exists" });

    const hash = await bcrypt.hash(password, 10);

    await User.create({
      firstName,
      lastName,
      email,
      password: hash,
    });

    // ❌ DO NOT CREATE TOKEN HERE
    res.json({ msg: "Account created successfully. Please login." });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

/* LOGIN */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ msg: "Wrong password" });

    // 🔥 IMPORTANT — include role inside token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role || "user"
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 🔥 IMPORTANT — send role to frontend
    res.json({
      token,
      name: user.firstName,
      role: user.role || "user"
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
