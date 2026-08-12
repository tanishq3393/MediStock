import React from "react";

function SearchBar({
  value = "",
  onChange,
  placeholder = "Search medicines...",
  onClear,
}) {
  return (
    <div className="medicine-search-bar">
      <span className="search-icon">🔍</span>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
      />

      {value && (
        <button
          type="button"
          className="clear-search-btn"
          onClick={() => onClear?.()}
          title="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;