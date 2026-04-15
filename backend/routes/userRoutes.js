const express = require("express");
const router = express.Router();
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");
const multer = require("multer");
const path = require("path");

/* ---------------- MULTER CONFIG ---------------- */

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const unique = Date.now() + path.extname(file.originalname);
    cb(null, unique);
  }
});

const upload = multer({ storage });

/* ---------------- GET PROFILE ---------------- */
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

/* ---------------- UPDATE PROFILE ---------------- */
router.put("/update", auth, async (req, res) => {
  try {
    const { firstName, lastName, phone, address } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { firstName, lastName, phone, address },
      { new: true }
    ).select("-password");

    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

/* ---------------- UPLOAD AVATAR (IMPORTANT) ---------------- */
router.post("/upload-avatar", auth, upload.single("avatar"), async (req, res) => {
  try {
    const avatarPath = `/uploads/${req.file.filename}`;

    await User.findByIdAndUpdate(req.userId, { avatar: avatarPath });

    res.json({ avatar: avatarPath });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
