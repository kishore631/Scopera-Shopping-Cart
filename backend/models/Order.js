const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    /* ================= USER ================= */
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    /* ================= ORDER ITEMS ================= */
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },
        name: {
          type: String,
          required: true,
        },
        price: {
          type: Number,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
        image: {
          type: String,
          default: "",
        },
      },
    ],

    /* ================= PRICING ================= */
    subtotal: {
      type: Number,
      default: 0,
    },

    tax: {
      type: Number,
      default: 0,
    },

    shippingFee: {
      type: Number,
      default: 0,
    },

    /* 🔥 NEW */
    discountAmount: {
      type: Number,
      default: 0,
    },

    total: {
      type: Number,
      required: true,
    },

    /* 🔥 NEW */
    coupon: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Coupon",
      default: null,
    },

    /* ================= DELIVERY ================= */
    address: {
      type: String,
      required: true,
    },

    expectedDelivery: {
      type: Date,
    },

    /* ================= PAYMENT ================= */
    paymentDetails: {
      paymentId: {
        type: String,
        default: "",
      },
      method: {
        type: String,
        default: "Razorpay",
      },
      status: {
        type: String,
        enum: ["Pending", "Paid", "Failed", "Refunded"],
        default: "Paid",
      },
    },

    /* ================= ORDER STATUS ================= */
    status: {
      type: String,
      enum: [
        "Pending",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },

    /* ================= INVOICE ================= */
    invoiceNumber: {
      type: String,
      default: () =>
        "INV-" + Math.floor(100000 + Math.random() * 900000),
    },

    isReviewed: {
      type: Boolean,
      default: false,
    },

    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);