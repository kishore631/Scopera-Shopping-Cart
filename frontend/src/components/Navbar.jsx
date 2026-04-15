import { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Logo from "./Logo";
import "../styles/navbar.css";
import "../styles/logo.css";
import "../styles/profileDropdown.css";
import { getCart } from "../api/api";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef();

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  /* avatar state */
  const [avatar, setAvatar] = useState(localStorage.getItem("avatar"));

  const [cartCount, setCartCount] = useState(0);

  /* ---------------- LOAD CART COUNT ---------------- */
  const loadCartCount = async () => {
    if (!token) {
      setCartCount(0);
      return;
    }

    try {
      const cartItems = await getCart();

      const totalQty = cartItems.reduce(
        (sum, item) => sum + Number(item.quantity),
        0
      );

      setCartCount(totalQty);
    } catch {
      setCartCount(0);
    }
  };

  useEffect(() => {
    loadCartCount();
  }, [location.pathname, token]);

  useEffect(() => {
    window.addEventListener("cartUpdated", loadCartCount);
    return () => window.removeEventListener("cartUpdated", loadCartCount);
  }, []);

  /* ---------------- PROFILE AVATAR SYNC ---------------- */
  useEffect(() => {
    const updateAvatar = () => {
      setAvatar(localStorage.getItem("avatar"));
    };

    window.addEventListener("profileUpdated", updateAvatar);
    return () => window.removeEventListener("profileUpdated", updateAvatar);
  }, []);

  /* ---------------- CLOSE DROPDOWN ---------------- */
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ---------------- INSTANT SEARCH ---------------- */
  useEffect(() => {
    const timer = setTimeout(() => {
      if (location.pathname === "/products") {
        navigate(`/products?search=${search}`);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  /* ---------------- LOGOUT ---------------- */
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("avatar");
    setCartCount(0);
    setAvatar(null);
    navigate("/");
  };

  /* ---------------- PROTECTED NAV ---------------- */
  const goToProtected = (path) => {
    if (!token) {
      localStorage.setItem("redirectAfterLogin", path);
      navigate("/login");
    } else {
      navigate(path);
      setMenuOpen(false);
    }
  };

  return (
    <div className="navbar">

      {/* LOGO */}
      <Logo />

      {/* MOBILE MENU */}
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <input
          className="search-input"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            navigate("/products");
          }}
        />

        <button
          className="search-btn"
          onClick={() => navigate(`/products?search=${search}`)}
        >
          Search
        </button>
      </div>

      {/* RIGHT NAV */}
      <div className={`nav-right ${menuOpen ? "active" : ""}`}>

        <span className="nav-link" onClick={() => goToProtected("/products")}>
          Products
        </span>

        <span className="nav-link cart-link" onClick={() => goToProtected("/cart")}>
          Cart
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </span>

        <span className="nav-link" onClick={() => goToProtected("/wishlist")}>
          Wishlist
        </span>

        <span className="nav-link" onClick={() => goToProtected("/orders")}>
          Orders
        </span>

        {!token ? (
          <>
            <button className="login-btn" onClick={() => navigate("/login")}>
              Login
            </button>

            <button className="signup-btn" onClick={() => navigate("/signup")}>
              Signup
            </button>
          </>
        ) : (
          <div className="profile-box" ref={dropdownRef}>

            {/* AVATAR */}
            <img
              src={
                avatar
                  ? `http://localhost:5000${avatar}`
                  : `https://ui-avatars.com/api/?name=${username}`
              }
              className="avatar"
              onClick={() => setProfileOpen(!profileOpen)}
            />

            {/* DROPDOWN */}
            {profileOpen && (
              <div className="profile-dropdown">
                <div onClick={() => navigate("/profile")}>My Profile</div>
                <div onClick={() => navigate("/orders")}>My Orders</div>

                {/* ⭐ ADMIN PANEL LINK */}
                {username === "admin" && (
                  <div onClick={() => navigate("/admin")}>
                    Admin Panel
                  </div>
                )}

                <div onClick={logout}>Logout</div>
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;