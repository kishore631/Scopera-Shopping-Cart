const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  description: String,

  category: String,

  stock: {
    type: Number,
    default: 0
  },

  rating: {
    type: Number,
    default: 0
  },

  reviews: {
    type: Number,
    default: 0
  },

  isFeatured: Boolean,
  isTrending: Boolean

}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);