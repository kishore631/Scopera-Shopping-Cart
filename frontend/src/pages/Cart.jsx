import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCart,
  removeFromCart,
  placeOrder,
  applyCoupon
} from "../api/api";
import "../styles/cart.css";

function Cart() {
  const [cart, setCart] = useState([]);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [finalTotal, setFinalTotal] = useState(0);
  const [appliedCouponId, setAppliedCouponId] = useState(null);

  const navigate = useNavigate();

  /* ---------------- LOAD CART ---------------- */
  const loadCart = async () => {
    try {
      const data = await getCart();
      setCart(data);
    } catch (err) {
      console.log(err);
      setCart([]);
    }
  };

  useEffect(() => {
    loadCart();

    const syncCart = () => loadCart();
    window.addEventListener("cartUpdated", syncCart);

    return () => window.removeEventListener("cartUpdated", syncCart);
  }, []);

  /* ---------------- REMOVE ITEM ---------------- */
  const removeItem = async (id) => {
    await removeFromCart(id);
    loadCart();
  };

  /* ---------------- TOTAL ---------------- */
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  useEffect(() => {
    setFinalTotal(total - discount);
  }, [total, discount]);

  /* ---------------- APPLY COUPON ---------------- */
  const handleApplyCoupon = async () => {
    if (!couponCode) return;

    try {
      const data = await applyCoupon(couponCode, total);

      setDiscount(data.discount);
      setAppliedCouponId(data.couponId);

      alert("Coupon applied successfully 🎉");
    } catch (err) {
      alert(err.message);
      setDiscount(0);
      setAppliedCouponId(null);
    }
  };

  /* ---------------- PLACE ORDER ---------------- */
  const handleOrder = async () => {
    if (cart.length === 0) return;

    try {
      await placeOrder({
        address: "Default Address", // later replace with checkout address
        couponId: appliedCouponId || null
      });

      await loadCart();

      // Reset coupon state after order
      setCouponCode("");
      setDiscount(0);
      setAppliedCouponId(null);

      alert("Order placed successfully 🎉");
      navigate("/orders");

    } catch (err) {
      console.log(err);
      alert(err.message || "Order failed");
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Cart 🛒</h2>

      {cart.length === 0 ? (
        <p className="empty">Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item._id} className="cart-item">
              <div className="item-name">
                <b>{item.name}</b> — ₹{item.price}
              </div>

              <div className="qty-box">
                <span>Qty: {item.quantity}</span>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeItem(item._id)}
              >
                Remove
              </button>
            </div>
          ))}

          {/* COUPON SECTION */}
          <div className="coupon-box">
            <input
              type="text"
              placeholder="Enter Coupon Code"
              value={couponCode}
              onChange={(e) =>
                setCouponCode(e.target.value.toUpperCase())
              }
            />
            <button onClick={handleApplyCoupon}>Apply</button>
          </div>

          {discount > 0 && (
            <p className="discount">
              Discount: -₹{discount}
            </p>
          )}

          <h3 className="total">
            Total: ₹{discount > 0 ? finalTotal : total}
          </h3>

            <button
              className="checkout-btn"
              onClick={() =>
              navigate("/checkout", {
              state: {
              cart,
              total,
              discount,
              finalTotal,
              couponId: appliedCouponId
              }
            })
            }
            >
            Proceed to Checkout
            </button>
          </>
      )}
    </div>
  );
}

export default Cart;