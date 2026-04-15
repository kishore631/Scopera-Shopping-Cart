const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  productId: String,
  name: String,
  price: Number,
  image: String
}, { timestamps: true });

module.exports = mongoose.model("Wishlist", wishlistSchema);