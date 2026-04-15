import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "../styles/orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/orders",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setOrders(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    loadOrders();
  }, []);

  const formatDate = (order) => {
    const dateValue = order.createdAt || order.date;
    if (!dateValue) return "N/A";
    return new Date(dateValue).toLocaleString("en-IN");
  };

  /* ================= PDF RECEIPT FUNCTION ================= */

  const downloadReceipt = (order) => {
    const doc = new jsPDF({ unit: "mm", format: "a4" });

    doc.setFont("helvetica", "normal");

    const formatNumber = (amount) =>
      Number(amount).toLocaleString("en-IN");

    /* ================= HEADER ================= */

    doc.setFillColor(0, 0, 0);
    doc.rect(0, 0, 210, 35, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.text("PAYMENT RECEIPT", 14, 15);

    doc.setFontSize(15);
    doc.text("Scopera Solutions", 14, 25);

    doc.setFontSize(10);
    doc.text(
      "Hyderabad, Telangana | support@scopera.com | +91 9876543210",
      14,
      32
    );

    doc.setTextColor(0, 0, 0);

    /* ================= CUSTOMER INFO ================= */

    const startY = 45;

    doc.setFontSize(11);
    doc.text("Sold To:", 14, startY);
    doc.text("Customer", 14, startY + 6);
    doc.text(order.address || "-", 14, startY + 12);

    doc.text("Payment Date:", 130, startY);
    doc.text(formatDate(order), 130, startY + 6);

    doc.text("Receipt Number:", 130, startY + 14);
    doc.text(order.invoiceNumber || order._id, 130, startY + 20);

    /* ================= ITEMS TABLE ================= */

    const tableData = order.items.map((item) => [
      item.name,
      item.quantity.toString(),
      formatNumber(item.price),
      formatNumber(item.price * item.quantity),
    ]);

    autoTable(doc, {
      startY: 70,
      head: [["DESCRIPTION", "QTY", "UNIT PRICE (₹)", "TOTAL (₹)"]],
      body: tableData,
      theme: "grid",

      styles: {
        font: "helvetica",
        fontSize: 10,
        cellPadding: 3,
      },

      headStyles: {
        fillColor: [30, 30, 30],
        textColor: 255,
        halign: "center",
      },

      columnStyles: {
        0: { halign: "left", cellWidth: 70 },
        1: { halign: "center", cellWidth: 20 },
        2: { halign: "right", cellWidth: 35 },
        3: { halign: "right", cellWidth: 35 },
      },
    });

    /* ================= TOTALS TABLE ================= */

    const finalY = doc.lastAutoTable.finalY + 10;

    const subtotal = order.total || 0;
    const taxRate = 7;
    const taxAmount = (subtotal * taxRate) / 100;
    const totalAmount = subtotal + taxAmount;

    autoTable(doc, {
      startY: finalY,
      body: [
        ["Subtotal", formatNumber(subtotal)],
        ["Tax (7%)", formatNumber(taxAmount)],
        [
          { content: "Total Amount Due", styles: { fontStyle: "bold" } },
          { content: formatNumber(totalAmount), styles: { fontStyle: "bold" } },
        ],
      ],
      theme: "plain",
      styles: {
        font: "helvetica",
        fontSize: 12,
      },
      columnStyles: {
        0: { halign: "right" },
        1: { halign: "right" },
      },
    });

    doc.save(`Receipt_${order._id}.pdf`);
  };

  return (
    <div className="orders-container">
      <h1>Your Orders 📦</h1>

      {orders.map((order) => (
        <div key={order._id} className="order-card">

          <div className="order-summary">
            <div>
              <p><strong>Date:</strong> {formatDate(order)}</p>
              <p><strong>Total:</strong> ₹{order.total}</p>
              <p>
                <strong>Status:</strong>{" "}
                <span className={`status-${order.status?.toLowerCase()}`}>
                  {order.status}
                </span>
              </p>
            </div>

            <div className="order-actions">
              <button
                onClick={() =>
                  setExpanded(expanded === order._id ? null : order._id)
                }
              >
                View Details
              </button>

              <button
                className="download-btn"
                onClick={() => downloadReceipt(order)}
              >
                Download Receipt
              </button>
            </div>
          </div>

          {expanded === order._id && (
            <div className="order-details">

              <h3>Items</h3>

              {order.items.map((item, index) => (
                <div key={index} className="item-row">
                  <img
                    src={
                      item.image
                        ? `http://localhost:5000${item.image}`
                        : "https://via.placeholder.com/60"
                    }
                    alt={item.name}
                  />
                  <div>
                    <p><strong>{item.name}</strong></p>
                    <p>₹{item.price} × {item.quantity}</p>
                  </div>
                </div>
              ))}

              <h3>Payment Details</h3>
              <p>Payment ID: {order.paymentDetails?.paymentId || "N/A"}</p>
              <p>Method: {order.paymentDetails?.method || "Razorpay"}</p>
              <p>Status: {order.paymentDetails?.status || "Paid"}</p>

              <h3>Delivery Address</h3>
              <p>{order.address}</p>

              <h3>Rate Products</h3>
              <textarea placeholder="Write review..." />
              <button className="review-btn">Submit Review</button>

            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Orders;