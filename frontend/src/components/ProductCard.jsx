// frontend/src/components/ProductCard.jsx
import React from "react";

const ProductCard = ({ product }) => {
  if (!product) return null;

  const {
    name,
    title,
    description,
    image,
    price,
    discountPrice,
    discount,
  } = product;

  const displayName = name || title || "Product";
  const displayPrice = discountPrice || price || 0;

  return (
    <div
      className="product-card"
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "12px",
        background: "#fff",
      }}
    >
      {image && (
        <div
          style={{
            width: "100%",
            height: "180px",
            overflow: "hidden",
            marginBottom: "8px",
          }}
        >
          <img
            src={image}
            alt={displayName}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      )}

      <h3 style={{ margin: "4px 0" }}>{displayName}</h3>

      {description && (
        <p style={{ fontSize: "0.85rem", color: "#555", minHeight: "40px" }}>
          {description}
        </p>
      )}

      <div style={{ marginTop: "8px" }}>
        <span style={{ fontWeight: "bold" }}>Rs {displayPrice}</span>
        {price && discountPrice && price !== discountPrice && (
          <>
            <span
              style={{
                textDecoration: "line-through",
                marginLeft: "8px",
                color: "#999",
                fontSize: "0.85rem",
              }}
            >
              Rs {price}
            </span>
            {discount && (
              <span
                style={{
                  marginLeft: "8px",
                  color: "red",
                  fontSize: "0.8rem",
                }}
              >
                -{discount}%
              </span>
            )}
          </>
        )}
      </div>

      <button
        style={{
          marginTop: "10px",
          width: "100%",
          padding: "8px",
          borderRadius: "6px",
          border: "none",
          background: "black",
          color: "white",
          cursor: "pointer",
        }}
        onClick={() => console.log("Clicked product:", product)}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
