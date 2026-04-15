import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/addProduct.css";

const API = "http://localhost:5000/api/admin/product";

function AddProduct() {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  /* -------- STATES -------- */
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [rating, setRating] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  /* -------- ADMIN PROTECTION -------- */
  if (role !== "admin") {
    alert("Admin access only");
    navigate("/");
    return null;
  }

  /* -------- SUBMIT -------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    /* manual validation */
    if (!name || !price || !stock || !category || !rating) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("stock", stock);
      formData.append("category", category);
      formData.append("rating", rating);

      if (image) formData.append("image", image);

      await axios.post(`${API}/add`, formData, {
        headers: {
          Authorization: token,
          "Content-Type": "multipart/form-data"
        }
      });

      alert("✅ Product Added Successfully");

      /* clear form */
      setName("");
      setPrice("");
      setStock("");
      setCategory("Electronics");
      setRating("");
      setImage(null);

      /* go back to admin panel */
      navigate("/admin");

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.msg || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-page">

      <form className="add-product-card" onSubmit={handleSubmit}>
        <h2>Add New Product</h2>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price ₹"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Stock Quantity"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Electronics</option>
          <option>Fashion</option>
          <option>Clothing</option>
          <option>Furniture</option>
          <option>Appliances</option>
          <option>Sports</option>
        </select>

        <input
          type="number"
          step="0.1"
          min="0"
          max="5"
          placeholder="Rating (0 - 5)"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />

        {/* IMAGE OPTIONAL */}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Product"}
        </button>

      </form>

    </div>
  );
}

export default AddProduct;