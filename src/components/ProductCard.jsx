import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const inWishlist = wishlist.find((p) => p.id === product.id);

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="img-wrap">
        <img src={product.image} alt={product.title} />
      </Link>
      <div className="card-body">
        <h3 className="title">{product.title}</h3>
        <p className="muted">{product.category}</p>
        <p className="price">₹{product.price}</p>
        <div className="card-actions">
          <button className="btn" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
          <button
            className={`wish ${inWishlist ? "active" : ""}`}
            onClick={() => toggleWishlist(product)}
          >
            {inWishlist ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </div>
  );
}
