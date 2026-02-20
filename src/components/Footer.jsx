import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* ABOUT SECTION */}
        <div className="footer-section">
          <h3>SHOPZILLA</h3>
          <p>Your one-stop store for premium electronics.</p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* SUPPORT LINKS */}
        <div className="footer-section">
          <h4>Support</h4>
          <Link to="/faq">FAQs</Link>
          <Link to="/support">Customer Support</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>

        {/* CONTACT */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@shopzilla.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} SHOPZILLA — All Rights Reserved.
      </div>
    </footer>
  );
}
