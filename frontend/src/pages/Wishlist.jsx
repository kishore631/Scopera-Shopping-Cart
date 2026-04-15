import { useEffect, useState } from "react";
import { getWishlist, toggleWishlist, addToCart } from "../api/api";
import "../styles/wishlist.css";

const FRONTEND_URL = "http://localhost:5173";
const BACKEND_URL = "http://localhost:5000";

function getImage(path) {
  if (!path) return "/Products/Camera.jpg";
  if (path.startsWith("/uploads")) return BACKEND_URL + path;
  let file = path.split("/").pop();
  return `${FRONTEND_URL}/Products/${file}`;
}

function Wishlist() {

  const [items, setItems] = useState([]);

  const loadWishlist = async () => {
    const data = await getWishlist();
    setItems(data);
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  const remove = async (item) => {
    await toggleWishlist(item);
    loadWishlist();
  };

  const moveToCart = async (item) => {
    await addToCart(item);
    await toggleWishlist(item);
    loadWishlist();
    window.dispatchEvent(new Event("cartUpdated"));
  };

  return (
    <div className="wishlist-page">

      <h2>❤️ My Wishlist</h2>

      {items.length === 0 ? (
        <p className="empty">Your wishlist is empty</p>
      ) : (
        <div className="wishlist-grid">

          {items.map(item => (
            <div key={item._id} className="wish-card">

              <img src={getImage(item.image)} alt={item.name} />

              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>

              <div className="actions">
                <button className="cart" onClick={() => moveToCart(item)}>
                  Move to Cart
                </button>

                <button className="remove" onClick={() => remove(item)}>
                  Remove
                </button>
              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Wishlist;