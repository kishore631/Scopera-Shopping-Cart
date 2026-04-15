import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/orderSuccess.css";

function OrderSuccess() {

  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedOrder = localStorage.getItem("lastOrder");

    if (!savedOrder) {
      navigate("/products");
      return;
    }

    try {
      const parsed = JSON.parse(savedOrder);

      // 🔥 IMPORTANT FIX HERE
      const actualOrder = parsed.order || parsed;

      setOrder(actualOrder);

    } catch (err) {
      console.log("Parse error:", err);
      navigate("/products");
    }
  }, [navigate]);

  if (!order) return null;

  const deliveryDate = order.expectedDelivery
    ? new Date(order.expectedDelivery).toDateString()
    : "";

  return (
    <div className="success-page">
      <div className="success-card modern">

        <div className="success-icon">✓</div>

        <h1>Order Confirmed 🎉</h1>

        <p className="order-id">
          Order ID: <strong>{order._id}</strong>
        </p>

        <p className="address">
          Delivering to: <strong>{order.address}</strong>
        </p>

        <p className="delivery">
          Expected Delivery: <strong>{deliveryDate}</strong>
        </p>

        <div className="items">
          <h3>Items Ordered</h3>

          {order.items?.map((item, i) => (
            <div key={i} className="item-row">
              <span>{item.name}</span>
              <span>₹{item.price} × {item.quantity}</span>
            </div>
          ))}
        </div>

        <div className="summary">
        <div className="row">
          <span>Subtotal</span>
          <span>₹{order.subtotal}</span>
        </div>

        <div className="row">
          <span>Tax</span>
          <span>₹{order.tax}</span>
        </div>

        <div className="row">
          <span>Shipping</span>
          <span>₹{order.shippingFee}</span>
        </div>

        {order.discountAmount > 0 && (
        <div className="row discount">
           <span>Discount</span>
           <span>-₹{order.discountAmount}</span>
        </div>
        )}
        </div>

        <h2 className="total">
          Total Paid: ₹{order.total}
        </h2>

        <button
          className="continue"
          onClick={() => navigate("/products")}
        >
          Continue Shopping
        </button>

      </div>
    </div>
  );
}

export default OrderSuccess;