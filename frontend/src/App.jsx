import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import Footer from "./components/Footer";

/* PAGES */
import Home from "./pages/Home";
import Products from "./pages/Products";     // ⭐ CHANGED (was Items)
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Wishlist from "./pages/Wishlist";
import Admin from "./pages/Admin";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import AdminOrders from "./pages/AdminOrders";
import AdminRevenue from "./pages/AdminRevenue";
import AdminTopProducts from "./pages/AdminTopProducts";
import AdminReports from "./pages/AdminReports";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminCoupons from "./pages/AdminCoupons";
import AdminPromotions from "./pages/AdminPromotions";
import AdminReviews from "./pages/AdminReviews";
import AdminSettings from "./pages/AdminSettings";
import AdminProfile from "./pages/AdminProfile";
import AdminRoles from "./pages/AdminRoles";
import AdminProducts from "./pages/AdminProducts";
import AdminCustomers from "./pages/AdminCustomers";

import "./styles/layout.css";

function App() {
  return (
    <BrowserRouter>

      <div className="app-wrapper">

        {/* ---------- HEADER ---------- */}
        <Navbar />

        {/* ---------- PAGE CONTENT ---------- */}
        <main className="page-content">
          <Routes>

            {/* HOME */}
            <Route path="/" element={<Home />} />

            {/* PUBLIC PAGES */}
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/products" element={<Products />} />   {/* ⭐ FILTER PAGE */}
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/add" element={<AddProduct />} />
            <Route path="/admin/edit/:id" element={<EditProduct />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
            <Route path="/admin/revenue" element={<AdminRevenue />} />
            <Route path="/admin/top-products" element={<AdminTopProducts />} />
            <Route path="/admin/reports" element={<AdminReports />} />
            <Route path="/admin/analytics" element={<AdminAnalytics />} />
            <Route path="/admin/coupons" element={<AdminCoupons />} />
            <Route path="/admin/promotions" element={<AdminPromotions />} />
            <Route path="/admin/reviews" element={<AdminReviews />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
            <Route path="/admin/profile" element={<AdminProfile />} />
            <Route path="/admin/roles" element={<AdminRoles />} />
            <Route path="/admin/products" element={<AdminProducts />} />
            <Route path="/admin/customers" element={<AdminCustomers />} />

            {/* PROTECTED PAGES */}
            <Route path="/cart" element={
              <PrivateRoute>
                <Cart />
              </PrivateRoute>
            } />

            <Route path="/orders" element={
              <PrivateRoute>
                <Orders />
              </PrivateRoute>
            } />

            <Route path="/profile" element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            } />

            <Route path="/checkout" element={
              <PrivateRoute>
                <Checkout />
              </PrivateRoute>
            } />

            <Route path="/order-success" element={
              <PrivateRoute>
                <OrderSuccess />
              </PrivateRoute>
            } />

          </Routes>
        </main>

        {/* ---------- FOOTER ---------- */}
        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;