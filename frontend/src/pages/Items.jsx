import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { addToCart, removeFromCart, getCart } from "../api/api";
import RatingModal from "../components/RatingModal";
import "../styles/items.css";

function Items() {
  const location = useLocation();
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [filtered, setFiltered] = useState([]);

  /* cartQty = {
      1: { qty:2, id:"mongodb_cart_id" }
     }
  */
  const [cartQty, setCartQty] = useState({});

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showRating, setShowRating] = useState(false);

  /* ---------------- MOCK RATINGS ---------------- */
  const ratingMock = [
    { star: 5, count: 230 },
    { star: 4, count: 35 },
    { star: 3, count: 6 },
    { star: 2, count: 4 },
    { star: 1, count: 23 },
  ];

/* ---------------- LOAD PRODUCTS ---------------- */
  useEffect(() => {
    const productList = [
      { id: 1, name: "Mobile", price: 75000, img: "/Products/Phone.jpg" },
      { id: 2, name: "Laptop", price: 90000, img: "/Products/Laptop.jpg" },
      { id: 3, name: "Shoes", price: 3000, img: "/Products/Shoes.jpg" },
      { id: 4, name: "Watch", price: 5000, img: "/Products/Watch.jpg" },
      { id: 5, name: "Kurtha", price: 8800, img: "/Products/Kurtha.jpg" },
      { id: 6, name: "AC", price: 55000, img: "/Products/Ac.jpg" },
      { id: 7, name: "Washing Machine", price: 32000, img: "/Products/Washing-Machine.jpg" },
      { id: 8, name: "Sofa", price: 20000, img: "/Products/Sofa.jpg" },
      { id: 9, name: "Clock", price: 2000, img: "/Products/Clock.jpg" },
      { id: 10, name: "Iron Box", price: 1500, img: "/Products/Iron-Box.jpg" },
      { id: 11, name: "Double Cot Bed", price: 10000, img: "/Products/Bed.jpg" },
      { id: 12, name: "Luggage Bag", price: 5000, img: "/Products/Bags.jpg" },
      { id: 13, name: "Bouquet", price: 1000, img: "/Products/Bouquet.jpg" },
      { id: 14, name: "Cricket Kit", price: 92000, img: "/Products/Cricket-Kit.jpg" },
      { id: 15, name: "Speaker", price: 4999, img: "/Products/Speakers.jpg" },
      { id: 16, name: "Headphones", price: 2500, img: "/Products/Headphones.jpg" },
      { id: 17, name: "Bluetooth Earbuds", price: 1999, img: "/Products/Earbuds.jpg" },
      { id: 18, name: "Tablet", price: 35000, img: "/Products/Tablet.jpg" },
      { id: 19, name: "Keyboard", price: 1200, img: "/Products/Keyboard.jpg" },
      { id: 20, name: "Mouse", price: 800, img: "/Products/Mouse.jpg" },
      { id: 21, name: "Monitor", price: 15000, img: "/Products/Monitor.jpg" },
      { id: 22, name: "Printer", price: 11000, img: "/Products/Printer.jpg" },
      { id: 23, name: "Router", price: 3000, img: "/Products/Router.jpg" },
      { id: 24, name: "Power Bank", price: 1500, img: "/Products/PowerBank.jpg" },
      { id: 25, name: "Camera", price: 65000, img: "/Products/Camera.jpg" },
      { id: 26, name: "Jeans", price: 2200, img: "/Products/Jeans.jpg" },
      { id: 27, name: "T-Shirt", price: 900, img: "/Products/Tshirt.jpg" },
      { id: 28, name: "Jacket", price: 3500, img: "/Products/Jacket.jpg" },
      { id: 29, name: "Cap", price: 600, img: "/Products/Cap.jpg" },
      { id: 30, name: "Sunglasses", price: 1800, img: "/Products/Sunglasses.jpg" },
      { id: 31, name: "Handbag", price: 2700, img: "/Products/Handbag.jpg" },
      { id: 32, name: "Wallet", price: 1200, img: "/Products/Wallet.jpg" },
      { id: 33, name: "Belt", price: 900, img: "/Products/Belt.jpg" },
      { id: 34, name: "Sports Shoes", price: 4500, img: "/Products/SportsShoes.jpg" },
      { id: 35, name: "Formal Shoes", price: 5200, img: "/Products/FormalShoes.jpg" },
      { id: 36, name: "Dining Table", price: 25000, img: "/Products/DiningTable.jpg" },
      { id: 37, name: "Chair", price: 3000, img: "/Products/Chair.jpg" },
      { id: 38, name: "Cupboard", price: 18000, img: "/Products/Cupboard.jpg" },
      { id: 39, name: "Refrigerator", price: 42000, img: "/Products/Fridge.jpg" },
      { id: 40, name: "Microwave Oven", price: 15000, img: "/Products/Microwave.jpg" },
      { id: 41, name: "Mixer Grinder", price: 4500, img: "/Products/Mixer.jpg" },
      { id: 42, name: "Gas Stove", price: 3200, img: "/Products/GasStove.jpg" },
      { id: 43, name: "Water Purifier", price: 14000, img: "/Products/Purifier.jpg" },
      { id: 44, name: "Ceiling Fan", price: 2800, img: "/Products/Fan.jpg" },
      { id: 45, name: "LED TV", price: 1, img: "/Products/TV.jpg" },
      { id: 46, name: "Football", price: 1200, img: "/Products/Football.jpg" },
      { id: 47, name: "Badminton Racket", price: 1800, img: "/Products/Badminton.jpg" },
      { id: 48, name: "Yoga Mat", price: 900, img: "/Products/YogaMat.jpg" },
      { id: 49, name: "Dumbbells", price: 2500, img: "/Products/Dumbbells.jpg" },
      { id: 50, name: "Treadmill", price: 55000, img: "/Products/Treadmill.jpg" },
    ];

    setItems(productList);
    setFiltered(productList);
  }, []);

  /* ---------------- LOAD CART FROM DATABASE ---------------- */
  useEffect(() => {
    loadCartQty();
  }, []);

  const loadCartQty = async () => {
    try {
      const data = await getCart();

      const map = {};
      data.forEach(item => {
        map[item.productId] = {
          qty: item.quantity,
          id: item._id, // IMPORTANT: cart document id
        };
      });

      setCartQty(map);
    } catch {
      setCartQty({});
    }
  };

  /* ---------------- SEARCH FILTER ---------------- */
  useEffect(() => {
    const query = new URLSearchParams(location.search).get("search");

    if (!query) {
      setFiltered(items);
      return;
    }

    const result = items.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );

    setFiltered(result);
  }, [location.search, items]);

  /* ---------------- INCREASE QTY ---------------- */
  const increaseQty = async (product) => {
    try {
      await addToCart({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.img,
      });

      await loadCartQty();
      window.dispatchEvent(new Event("cartUpdated"));

    } catch {
      alert("Please login again");
    }
  };

  /* ---------------- DECREASE QTY ---------------- */
  const decreaseQty = async (productId) => {
    try {
      const cartItem = cartQty[productId];
      if (!cartItem) return;

      await removeFromCart(cartItem.id); // FIXED

      await loadCartQty();
      window.dispatchEvent(new Event("cartUpdated"));

    } catch {
      alert("Error updating cart");
    }
  };

  /* ---------------- OPEN RATING ---------------- */
  const openRating = (product) => {
    setSelectedProduct(product);
    setShowRating(true);
  };

  return (
    <div className="products-container">
      <h2 className="title">All Products</h2>

      <div className="products-grid">
        {filtered.length === 0 ? (
          <h3>No products found</h3>
        ) : (
          filtered.map(item => (
            <div key={item.id} className="product-card">
              <img src={item.img} alt={item.name} className="product-img clickable" onClick={() => navigate(`/product/${item.id}`)}/>

              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>

              {/* ⭐ Rating */}
              <div className="rating-preview" onClick={() => openRating(item)}>
                ⭐ 4.4 <span>(298 reviews)</span>
              </div>

              {/* 🛒 Cart Controller */}
              {cartQty[item.id] ? (
                <div className="qty-box">
                  <button
                    className="qty-btn minus"
                    onClick={() => decreaseQty(item.id)}
                  >
                    {cartQty[item.id].qty === 1 ? "🗑" : "−"}
                  </button>

                  <span className="qty-number">
                    {cartQty[item.id].qty}
                  </span>

                  <button
                    className="qty-btn plus"
                    onClick={() => increaseQty(item)}
                  >
                    +
                  </button>
                </div>
              ) : (
                <button
                  className="cart-btn"
                  onClick={() => increaseQty(item)}
                >
                  Add to Cart
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {/* ⭐ Rating Modal */}
      {showRating && (
        <RatingModal
          ratingData={ratingMock}
          onClose={() => setShowRating(false)}
        />
      )}
    </div>
  );
}

export default Items;
