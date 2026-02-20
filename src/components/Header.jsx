import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { useState } from "react";
import "./Header.css";

export default function Header() {
  const { cart, wishlist, clearCart, clearWishlist } = useCart();
  const { user, logout } = useAuth();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/products?search=${encodeURIComponent(query)}`);
    setQuery("");
  };

  const handleLogout = () => {
    // Clear UI state only
    clearCart();
    clearWishlist();
    logout();
    navigate("/");
  };

  return (
    <header className="header-modern">
      <div className="header-inner">
        <Link to="/" className="logo">
          SHOP<span>ZILLA</span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <form onSubmit={handleSearch} className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">🔍</button>
        </form>

        <div className="icons">
          <Link to="/wishlist" className="icon-btn">
            ♥ <span>{wishlist.length}</span>
          </Link>

          <Link to="/cart" className="icon-btn">
            🛒 <span>{cart.length}</span>
          </Link>

          {user ? (
            <button className="icon-btn btn-login" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <Link to="/login" className="icon-btn btn-login">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
