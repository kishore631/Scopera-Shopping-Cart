import { useEffect, useState } from "react";
import {
  getCart,
  placeOrder,
  clearCart,
  getProfile,
  createPaymentOrder,
  verifyPayment,
  getRazorpayKey
} from "../api/api";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/checkout.css";

function Checkout() {

  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const {
    discount = 0,
    couponId = null
  } = location.state || {};

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const cartItems = await getCart();
      setCart(cartItems);

      const user = await getProfile();
      setAddress(user.address || "");
    } catch (err) {
      console.log(err);
      navigate("/login");
    }
  };

  /* ================= CALCULATIONS ================= */

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.18;
  const shippingFee = subtotal > 1000 ? 0 : 50;

  let total = subtotal + tax + shippingFee - discount;

  if (total < 0) total = 0;

  const roundedAmount = Math.round(total);

  /* ================= LOAD RAZORPAY ================= */

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  /* ================= HANDLE ORDER ================= */

  const handleOrder = async () => {

    if (!address.trim()) return alert("Enter delivery address");
    if (cart.length === 0) return alert("Cart empty");

    try {
      setLoading(true);

      const loaded = await loadRazorpay();
      if (!loaded) return alert("Razorpay SDK failed");

      const { key } = await getRazorpayKey();

      const razorpayOrder = await createPaymentOrder(roundedAmount);

      const options = {
        key: key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "Scopera",
        description: "Order Payment",
        order_id: razorpayOrder.id,

        handler: async function (response) {
          try {

            await verifyPayment(response);

            const orderData = await placeOrder({
              address,
              couponId,
              paidAmount: roundedAmount
            });

            localStorage.setItem(
              "lastOrder",
              JSON.stringify(orderData)
            );

            await clearCart();
            window.dispatchEvent(new Event("cartUpdated"));

            navigate("/order-success");

          } catch (err) {
            console.log("Verification error:", err);
            alert("Payment verification failed");
          }
        },

        modal: {
          ondismiss: function () {
            alert("Payment cancelled");
          }
        },

        theme: { color: "#0a58ff" }
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", function (res) {
        console.log(res.error);
        alert("Payment Failed");
      });

      rzp.open();

    } catch (err) {
      console.log("Checkout error:", err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */

  return (
    <div className="checkout-page">

      <div className="checkout-left">
        <h2>Delivery Address</h2>

        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter your full delivery address"
        />

        <h2>Order Items</h2>

        {cart.map(item => (
          <div key={item._id} className="checkout-item">
            <img src={item.image} alt={item.name} />
            <div>
              <h4>{item.name}</h4>
              <p>Qty: {item.quantity}</p>
              <p>₹{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="checkout-right">
        <h2>Price Details</h2>

        <div className="price-row">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(0)}</span>
        </div>

        <div className="price-row">
          <span>Tax (18%)</span>
          <span>₹{tax.toFixed(0)}</span>
        </div>

        {discount > 0 && (
          <div className="price-row" style={{ color: "green" }}>
            <span>Discount</span>
            <span>-₹{discount}</span>
          </div>
        )}

        <div className="price-row">
          <span>Delivery</span>
          <span className="free">
            {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
          </span>
        </div>

        <hr />

        <div className="price-row total">
          <span>Total</span>
          <span>₹{roundedAmount}</span>
        </div>

        <button
          className="place-btn"
          onClick={handleOrder}
          disabled={loading}
        >
          {loading ? "Processing..." : "Pay & Place Order"}
        </button>
      </div>

    </div>
  );
}

export default Checkout;