import { useParams, useNavigate } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { useCart } from "../contexts/CartContext";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id.toString() === id.toString());
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const navigate = useNavigate();
  if (!product)
    return (
      <div className="page">
        <h3>Product not found</h3>
      </div>
    );

  const inWishlist = wishlist.find((p) => p.id === product.id);

  return (
    <div className="page product-details">
      <div className="product-cont">
        <div className="detail-grid">
          <img src={product.image} alt={product.title} />
          <div>
            <h2>{product.title}</h2>
            <p className="price">₹{product.price.toLocaleString()}</p>
            <p className="muted">{product.desc}</p>
            <div className="btns">
              <button
                className="btn"
                onClick={() => {
                  addToCart(product);
                  navigate("/cart");
                }}
              >
                Buy now
              </button>
              <button
                className="btn outline"
                style={{ marginLeft: 8 }}
                onClick={() => addToCart(product)}
              >
                Add to cart
              </button>
              <button
                className={`wish ${inWishlist ? "active" : ""}`}
                onClick={() => toggleWishlist(product)}
              >
                {inWishlist ? "♥" : " ♡"}
              </button>
            </div>
          </div>

          <div className="content">
            <h2>Product details</h2>
            <ul>
              <li>Category: {product.category}</li>
              <li>SKU: {product.id.padStart(4, "0")}</li>
              <li>Availability: In stock</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
