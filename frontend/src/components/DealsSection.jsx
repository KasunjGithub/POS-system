// frontend/src/components/DealsSection.jsx
import React from "react";
import ProductCard from "./ProductCard.jsx";

const DealsSection = ({ products = [] }) => {
  // you can customise the condition as you wish
  const deals = products.filter((p) => p.onSale || p.discount > 0 || p.isDeal);

  return (
    <section className="deals-section">
      <h2>🔥 Today’s Deals</h2>
      {deals.length === 0 && <p>No deals available right now.</p>}

      <div className="deals-grid">
        {deals.map((product) => (
          <ProductCard key={product._id || product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default DealsSection;
