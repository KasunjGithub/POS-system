// frontend/src/components/SearchBar.jsx
import React from "react";

const SearchBar = ({ value, onChange, placeholder = "Search products..." }) => {
  return (
    <div
      className="search-bar"
      style={{
        marginBottom: "16px",
        display: "flex",
        gap: "8px",
      }}
    >
      <input
        type="text"
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1,
          padding: "8px 10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
};

export default SearchBar;
