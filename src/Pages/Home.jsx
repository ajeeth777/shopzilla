import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const categories = [
    {
      name: "Phones",
      img: "/images/prod-6.jpg",
      link: "/products?category=phones",
    },
    {
      name: "Laptops",
      img: "/images/prod-3.jpg",
      link: "/products?category=laptops",
    },
    {
      name: "Audio",
      img: "/images/prod-10.jpg",
      link: "/products?category=audio",
    },
    {
      name: "Wearables",
      img: "/images/prod-14.jpg",
      link: "/products?category=wearables",
    },
    {
      name: "Peripherals",
      img: "/images/prod-18.jpg",
      link: "/products?category=peripherals",
    },
  ];

  const heroImages = [
    "/images/home26.jpg",
    "/images/home22.webp",
    "/images/home23.webp",

    "/images/home25.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Change hero image every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-page">
      {/* ============== HERO BANNER ============== */}
      <section className="hero-modern">
        {heroImages.map((img, index) => (
          <img
            key={index}
            src={img}
            className={`hero-modern-img ${
              index === currentIndex ? "current" : ""
            }`}
            alt={`Hero ${index + 1}`}
          />
        ))}

        <div className="hero-modern-content">
          <h1 className="hero-modern-title">
            Experience the Future of Shopping
          </h1>
          <p className="hero-modern-sub">
            Premium tech. Smart prices. Delivered fast.
          </p>

          <Link to="/products" className="hero-modern-btn">
            Explore Products →
          </Link>
        </div>
      </section>

      {/* ============== CATEGORIES ============== */}
      <section className="categories-modern">
        <h2 className="section-title">Shop by Category</h2>
        <div className="cat-modern-grid">
          {categories.map((c) => (
            <Link key={c.name} to={c.link} className="cat-modern-card">
              <img src={c.img} className="cat-modern-img" />
              <div className="cat-modern-overlay">
                <p>{c.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============== ABOUT SHOPZILLA ============== */}
      <section className="about-modern">
        <h2 className="section-title">About ShopZilla</h2>
        <p className="about-text">
          ShopZilla is your trusted online electronics destination — offering
          the best laptops, mobiles, audio gear, wearables, and gaming tech at
          unbeatable prices. We combine premium quality with fast delivery,
          secure payments, and 24×7 support.
        </p>

        <div className="about-features">
          <div className="about-box">
            <h3>🚚 Fast Delivery</h3>
            <p>Get your orders delivered in 1–2 days.</p>
          </div>

          <div className="about-box">
            <h3>💳 Secure Payments</h3>
            <p>Trusted and safe online payments.</p>
          </div>

          <div className="about-box">
            <h3>⭐ Best Quality</h3>
            <p>Top-rated electronics only.</p>
          </div>
        </div>
      </section>

      {/* ============== OFFER MARQUEE ============== */}
      <div className="offers-strip-modern">
        <p>
          🔥 10% OFF on Laptops • 🚚 Free Shipping • ⚡ Fast Delivery • 🎧 Up to
          40% OFF on Audio Devices
        </p>
      </div>
    </div>
  );
}
