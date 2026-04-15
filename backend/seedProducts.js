const mongoose = require("mongoose");
const Product = require("./models/Product");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI);

const products = [
  {
    name: "Mobile",
    price: 75000,
    image: "/Products/Phone.jpg",
    description: "Premium smartphone with high performance",
    category: "Electronics"
  },
  {
    name: "Laptop",
    price: 90000,
    image: "/Products/Laptop.jpg",
    description: "Powerful laptop for work and gaming",
    category: "Electronics"
  },
  {
    name: "Shoes",
    price: 3000,
    image: "/Products/Shoes.jpg",
    description: "Comfortable daily wear shoes",
    category: "Fashion"
  },
  {
    name: "Watch",
    price: 5000,
    image: "/Products/Watch.jpg",
    description: "Stylish smart watch",
    category: "Fashion"
  },
  {
    name: "Kurtha",
    price: 8800,
    image: "/Products/Kurtha.jpg",
    description: "Traditional wear",
    category: "Clothing"
  }
];

async function seed() {
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log("Products inserted");
  process.exit();
}

seed();
