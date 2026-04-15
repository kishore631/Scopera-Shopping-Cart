import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/addProduct.css";

const API = "http://localhost:5000/api/admin/product";

function EditProduct() {

  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState("");
  const [image, setImage] = useState(null);

  /* LOAD PRODUCT DATA */
  useEffect(() => {
    const loadProduct = async () => {
      const res = await axios.get(
        `${API}/products`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const product = res.data.find(p => p._id === id);

      if (product) {
        setName(product.name);
        setPrice(product.price);
        setStock(product.stock);
        setCategory(product.category);
        setRating(product.rating);
      }
    };

    loadProduct();
  }, [id, token]);

  /* UPDATE PRODUCT */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append("category", category);
    formData.append("rating", rating);

    if (image) formData.append("image", image);

    await axios.put(
      `${API}/update/${id}`,
      formData,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    alert("Product Updated!");
    navigate("/admin");
  };

  return (
    <div className="add-product-page">
      <form className="add-product-card" onSubmit={handleSubmit}>
        <h2>Edit Product</h2>

        <input value={name} onChange={(e) => setName(e.target.value)} />
        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
        <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} />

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
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button type="submit">Update Product</button>
      </form>
    </div>
  );
}

export default EditProduct;