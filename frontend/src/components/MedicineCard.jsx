import React from "react";

function MedicineCard({
  medicine,
  onAddToCart,
  onViewDetails,
}) {
  const {
    name,
    category,
    stock,
    required,
    expiry,
    price,
    hospital,
  } = medicine;

  const isLowStock = stock < required;

  return (
    <div className="medicine-card">
      {/* Medicine Icon */}
      <div className="medicine-card-top">
        <div className="medicine-large-icon">
          💊
        </div>

        <span
          className={
            isLowStock
              ? "status-badge low"
              : "status-badge available"
          }
        >
          {isLowStock ? "Low Stock" : "Available"}
        </span>
      </div>

      {/* Medicine Information */}
      <div className="medicine-card-info">
        <p className="medicine-category">
          {category}
        </p>

        <h3>{name}</h3>

        {hospital && (
          <p className="medicine-hospital">
            🏥 {hospital}
          </p>
        )}
      </div>

      {/* Stock Information */}
      <div className="medicine-stock-info">
        <div>
          <span>Stock</span>
          <strong>{stock}</strong>
        </div>

        <div>
          <span>Required</span>
          <strong>{required}</strong>
        </div>

        {expiry && (
          <div>
            <span>Expiry</span>
            <strong>{expiry}</strong>
          </div>
        )}
      </div>

      {/* Price */}
      {price !== undefined && (
        <div className="medicine-price">
          <span>Price</span>
          <strong>₹{price}</strong>
        </div>
      )}

      {/* Actions */}
      <div className="medicine-card-actions">
        <button
          className="medicine-details-btn"
          onClick={() => onViewDetails?.(medicine)}
        >
          View Details
        </button>

        {onAddToCart && (
          <button
            className="medicine-cart-btn"
            onClick={() => onAddToCart(medicine)}
            disabled={stock <= 0}
          >
            {stock <= 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        )}
      </div>
    </div>
  );
}

export default MedicineCard;