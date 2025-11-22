import React, { useState } from "react";
import { FaHeart, FaStar, FaShoppingCart, FaSearch, FaUser, FaShoppingBag } from "react-icons/fa";
import "./Product.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

// Images
import productMain from "../assets/product-main.jpg";
import thumb1 from "../assets/product-thumb-1.jpg";
import thumb2 from "../assets/product-thumb-2.jpg";
import thumb3 from "../assets/product-thumb-3.jpg";
import review1 from "../assets/review-1.jpg";
import review2 from "../assets/review-2.jpg";
import related1 from "../assets/related-1.jpg";
import related2 from "../assets/related-2.jpg";
import related3 from "../assets/related-3.jpg";
import related4 from "../assets/related-4.jpg";

const Product = () => {
  const [selectedImage, setSelectedImage] = useState(productMain);
  const [selectedSize, setSelectedSize] = useState("");

  const thumbnails = [thumb1, thumb2, thumb3];
  const reviews = [
    { name: "Ayesha", rating: 5, comment: "Beautiful dress!", reviewImage: review1 },
    { name: "Priya", rating: 4, comment: "Fits perfectly!", reviewImage: review2 },
  ];
  const relatedProducts = [related1, related2, related3, related4];

  const renderStars = (rating) =>
    [...Array(5)].map((_, i) => <FaStar key={i} color={i < rating ? "#fbbf24" : "#d1d5db"} />);

  return (
    <div className="product-page">
      <Navbar />

      {/* Product Section */}
      <div className="product-section">
        <div className="product-images">
          <div className="product-main-image">
            <img src={selectedImage} alt="Product" style={{ maxHeight: "100%" }} />
          </div>
          <div className="product-thumbnails">
            {thumbnails.map((t, i) => (
              <button
                key={i}
                className={selectedImage === t ? "active" : ""}
                onClick={() => setSelectedImage(t)}
              >
                <img src={t} alt={`Thumb ${i}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="product-details">
          <h1>Brown Threadwork</h1>
          <h2>Chanderi Readymade Kurtha</h2>
          <p>Women's Collection</p>
          <div className="product-price">LKR 5500.00</div>

          <div className="size-options">
            {["S", "M", "L", "XL"].map((size) => (
              <button
                key={size}
                className={selectedSize === size ? "selected" : ""}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="product-actions">
            <button className="add-to-cart">
             <Link to="/Cart"> <FaShoppingCart /> Add to Cart </Link>
            </button>
            <button className="wishlist">
              <FaHeart />
            </button>
          </div>

          <div className="reviews">
            {reviews.map((r, i) => (
              <div key={i} className="review-item">
                <div className="review-stars">{renderStars(r.rating)}</div>
                <p>{r.comment}</p>
                {r.reviewImage && <img src={r.reviewImage} alt="Review" style={{ width: "80px", height: "80px" }} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="related-products">
        <h3>Related Products</h3>
        <div className="related-products-grid">
          {relatedProducts.map((p, i) => (
            <img key={i} src={p} alt={`Related ${i}`} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Product;
