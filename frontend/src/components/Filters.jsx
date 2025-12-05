// frontend/src/components/Filters.jsx
import React from "react";

const Filters = ({ categories = [], selectedCategory, onCategoryChange }) => {
  return (
    <div className="filters">
      <h3>Filters</h3>
      <select
        value={selectedCategory || ""}
        onChange={(e) => onCategoryChange && onCategoryChange(e.target.value)}
      >
        <option value="">All</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filters;
