import React from "react";

function FilterPanel({
  filters = {},
  onFilterChange,
  onReset,
}) {
  const currentFilters = {
    category: filters.category || "All",
    stock: filters.stock || "All",
    expiry: filters.expiry || "All",
    sort: filters.sort || "expiry",
  };

  const handleChange = (name, value) => {
    onFilterChange?.({
      ...currentFilters,
      [name]: value,
    });
  };

  return (
    <div className="filter-panel">
      {/* Category */}
      <div className="filter-group">
        <label>Medicine Type</label>

        <select
          value={currentFilters.category}
          onChange={(e) =>
            handleChange("category", e.target.value)
          }
        >
          <option value="All">All Types</option>
          <option value="Tablet">Tablet</option>
          <option value="Capsule">Capsule</option>
          <option value="Injection">Injection</option>
          <option value="Syrup">Syrup</option>
          <option value="Drops">Drops</option>
        </select>
      </div>

      {/* Stock */}
      <div className="filter-group">
        <label>Stock</label>

        <select
          value={currentFilters.stock}
          onChange={(e) =>
            handleChange("stock", e.target.value)
          }
        >
          <option value="All">All Stock</option>
          <option value="Available">Available</option>
          <option value="Low">Low Stock</option>
          <option value="Out">Out of Stock</option>
        </select>
      </div>

      {/* Expiry */}
      <div className="filter-group">
        <label>Expiry</label>

        <select
          value={currentFilters.expiry}
          onChange={(e) =>
            handleChange("expiry", e.target.value)
          }
        >
          <option value="All">Any Expiry</option>
          <option value="30">Within 30 Days</option>
          <option value="60">Within 60 Days</option>
          <option value="90">Within 90 Days</option>
          <option value="Expired">Expired</option>
        </select>
      </div>

      {/* Sort */}
      <div className="filter-group">
        <label>Sort By</label>

        <select
          value={currentFilters.sort}
          onChange={(e) =>
            handleChange("sort", e.target.value)
          }
        >
          <option value="expiry">
            Nearest Expiry
          </option>

          <option value="price-low">
            Price: Low to High
          </option>

          <option value="price-high">
            Price: High to Low
          </option>

          <option value="stock-low">
            Lowest Stock
          </option>

          <option value="stock-high">
            Highest Stock
          </option>

          <option value="distance">
            Nearest Hospital
          </option>
        </select>
      </div>

      {/* Reset */}
      <button
        type="button"
        className="reset-filter-btn"
        onClick={() => onReset?.()}
      >
        Reset
      </button>
    </div>
  );
}

export default FilterPanel;