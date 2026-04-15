const BASE_URL = "http://localhost:5000";

/* ================= AUTH HEADER ================= */
function authHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token || ""}`,
  };
}

/* ================= HANDLE RESPONSE ================= */
async function handleResponse(res) {
  let data = {};

  try {
    data = await res.json();
  } catch {
    data = {};
  }

  // Only logout if token invalid
  if (res.status === 401) {
    localStorage.clear();
    alert("Session expired. Please login again.");
    window.location.href = "/login";
    throw new Error("Unauthorized");
  }

  if (!res.ok) {
    throw new Error(data.msg || "Something went wrong");
  }

  return data;
}

/* ================= AUTH ================= */

export async function signupUser(data) {
  const res = await fetch(`${BASE_URL}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
}

export async function loginUser(data) {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
}

/* ================= PRODUCTS ================= */

export async function getProducts(filters = {}) {

  const query = new URLSearchParams(filters).toString();

  const res = await fetch(`${BASE_URL}/api/products?${query}`);
  return handleResponse(res);
}

export async function getProductById(id) {
  const res = await fetch(`${BASE_URL}/api/products/${id}`);
  return handleResponse(res);
}


/* ================= CART ================= */

export async function getCart() {
  const res = await fetch(`${BASE_URL}/api/cart`, {
    headers: authHeaders(),
  });

  return handleResponse(res);
}

export async function addToCart(product) {
  const res = await fetch(`${BASE_URL}/api/cart/add`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(product),
  });

  return handleResponse(res);
}

export async function removeFromCart(id) {
  const res = await fetch(`${BASE_URL}/api/cart/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });

  return handleResponse(res);
}

export async function clearCart() {
  const res = await fetch(`${BASE_URL}/api/cart/clear`, {
    method: "DELETE",
    headers: authHeaders(),
  });

  return handleResponse(res);
}

/* ================= ORDERS ================= */

/* ⭐ FIXED — NOW SENDS ADDRESS */
export async function placeOrder(orderData) {
  const res = await fetch(`${BASE_URL}/api/orders/place`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      address: orderData.address,
      couponId: orderData.couponId || null
    }),
  });

  return handleResponse(res);
}

export async function getOrders() {
  const res = await fetch(`${BASE_URL}/api/orders`, {
    headers: authHeaders(),
  });

  return handleResponse(res);
}

/* ================= CART COUNT ================= */

export async function getCartCount() {
  const res = await fetch(`${BASE_URL}/api/cart`, {
    headers: authHeaders(),
  });

  const data = await handleResponse(res);
  return data.reduce((sum, item) => sum + item.quantity, 0);
}

/* ================= USER PROFILE ================= */

export async function getProfile() {
  const res = await fetch(`${BASE_URL}/api/user/me`, {
    headers: authHeaders(),
  });

  return handleResponse(res);
}

export async function updateProfile(data) {
  const res = await fetch(`${BASE_URL}/api/user/update`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });

  return handleResponse(res);
}

/* ================= AVATAR UPLOAD ================= */

export async function uploadAvatar(file) {
  const formData = new FormData();
  formData.append("avatar", file);

  const res = await fetch(`${BASE_URL}/api/user/upload-avatar`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: formData,
  });

  return handleResponse(res);
}

/* ================= PAYMENT ================= */

export async function createPaymentOrder(amount) {
  const res = await fetch(`${BASE_URL}/api/payment/create-order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ amount }),
  });

  return res.json();
}

export async function verifyPayment(paymentData) {

  const res = await fetch(`${BASE_URL}/api/payment/verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(paymentData)
  });

  const data = await res.json();

  if (!data.success) {
    throw new Error("Signature mismatch");
  }

  return data;
}

export async function getRazorpayKey() {
  const res = await fetch(`${BASE_URL}/api/payment/get-key`);
  return res.json();
}

/* ================= HOME PAGE ================= */

export async function getHomeData() {
  const res = await fetch(`${BASE_URL}/api/home`);
  return handleResponse(res);
}

/* ================= REVIEWS ================= */

export async function getReviews(productId) {
  const res = await fetch(`${BASE_URL}/api/reviews/${productId}`);
  return handleResponse(res);
}

export async function addReview(productId, data) {
  const res = await fetch(`${BASE_URL}/api/reviews/add/${productId}`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

/* ================= WISHLIST ================= */

export async function getWishlist() {
  const res = await fetch(`${BASE_URL}/api/wishlist`, {
    headers: authHeaders(),
  });
  return handleResponse(res);
}

export async function toggleWishlist(product) {
  const res = await fetch(`${BASE_URL}/api/wishlist/toggle`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(product),
  });
  return handleResponse(res);
}

/* ================= ADMIN ================= */

export async function getAdminProducts() {
  const res = await fetch(`${BASE_URL}/api/admin/products`, {
    headers: authHeaders(),
  });
  return handleResponse(res);
}

export async function updateStock(id, stock) {
  const res = await fetch(`${BASE_URL}/api/admin/stock/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ stock })
  });
  return handleResponse(res);
}
/* ================= ADMIN COUPONS ================= */

export async function getAdminCoupons() {
  const res = await fetch(`${BASE_URL}/api/admin/coupons`, {
    headers: authHeaders(),
  });
  return handleResponse(res);
}

export async function createCoupon(data) {
  const res = await fetch(`${BASE_URL}/api/admin/coupons`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function deleteCoupon(id) {
  const res = await fetch(`${BASE_URL}/api/admin/coupons/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  return handleResponse(res);
}

export async function toggleCouponStatus(id) {
  const res = await fetch(`${BASE_URL}/api/admin/coupons/toggle/${id}`, {
    method: "PUT",
    headers: authHeaders(),
  });
  return handleResponse(res);
}
/* ================= APPLY COUPON ================= */

export async function applyCoupon(code, cartTotal) {
  const res = await fetch(`${BASE_URL}/api/coupons/apply`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ code, cartTotal }),
  });

  return handleResponse(res);
}



