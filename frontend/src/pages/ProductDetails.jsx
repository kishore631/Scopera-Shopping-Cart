import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById, addToCart, getReviews, addReview } from "../api/api";
import "../styles/productDetails.css";

const FRONTEND_URL = "http://localhost:5173";
const BACKEND_URL = "http://localhost:5000";

function getImage(path) {
  if (!path) return "/Products/Camera.jpg";
  if (path.startsWith("/uploads")) return BACKEND_URL + path;
  let file = path.split("/").pop();
  return `${FRONTEND_URL}/Products/${file}`;
}

/* ⭐ STAR INPUT COMPONENT */
function StarInput({ value, setValue }) {
  return (
    <div className="star-input">
      {[1,2,3,4,5].map(n => (
        <span
          key={n}
          className={n <= value ? "star active" : "star"}
          onClick={() => setValue(n)}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function ProductDetails() {

  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  /* REVIEWS */
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    loadProduct();
    loadReviews();
  }, [id]);

  const loadProduct = async () => {
    const data = await getProductById(id);
    setProduct(data);
  };

  const loadReviews = async () => {
    const data = await getReviews(id);
    setReviews(data);
  };

  /* ADD CART */
  const handleAdd = async () => {
    await addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: qty
    });

    alert("Added to cart 🛒");
    window.dispatchEvent(new Event("cartUpdated"));
  };

  /* SUBMIT REVIEW */
  const submitReview = async () => {
    if (!comment) return alert("Write something!");

    await addReview(id, { rating, comment });

    setComment("");
    setRating(5);
    loadReviews();
    loadProduct(); // refresh rating
  };

  if (!product) return <h2 style={{textAlign:"center"}}>Loading...</h2>;

  return (
    <div className="product-details-page">

      <div className="product-box">

        {/* IMAGE */}
        <div className="product-image">
          <img src={getImage(product.image)} alt={product.name} />
        </div>

        {/* INFO */}
        <div className="product-info">

          <h1>{product.name}</h1>

          <div className="rating">
            ⭐ {product.rating || 0} ({product.numReviews || 0} reviews)
          </div>

          <div className="price">₹{product.price}</div>

          <p className="desc">{product.description}</p>

          {/* QUANTITY */}
          <div className="qty">
            <label>Quantity:</label>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e)=>setQty(e.target.value)}
            />
          </div>

          {/* BUTTONS */}
          <div className="actions">
            <button className="add" onClick={handleAdd}>
              Add to Cart
            </button>

            <button className="buy">
              Buy Now
            </button>
          </div>

        </div>
      </div>

      {/* ================= REVIEWS SECTION ================= */}

      <div className="reviews-section">

        <h2>Customer Reviews</h2>

        {/* ADD REVIEW */}
        <div className="add-review">
          <h3>Write a Review</h3>

          <StarInput value={rating} setValue={setRating} />

          <textarea
            placeholder="Share your experience..."
            value={comment}
            onChange={(e)=>setComment(e.target.value)}
          />

          <button onClick={submitReview}>Submit Review</button>
        </div>

        {/* LIST */}
        <div className="review-list">
          {reviews.length === 0 && <p>No reviews yet</p>}

          {reviews.map(r => (
            <div key={r._id} className="review-card">
              <div className="review-head">
                <strong>{r.username}</strong>
                <span>{"★".repeat(r.rating)}</span>
              </div>
              <p>{r.comment}</p>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

export default ProductDetails;