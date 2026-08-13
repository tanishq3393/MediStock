  import React from "react";

function MedicineCard({
  medicine,
  onView,
  onTransfer,
}) {
  const stock = medicine.stock ?? 0;
  const minimumStock =
    medicine.minimumStock ?? 0;

  const isLowStock =
    stock <= minimumStock;

  const isExpiringSoon =
    medicine.expiry &&
    new Date(medicine.expiry) -
      new Date() <=
      30 * 24 * 60 * 60 * 1000;

  return (
    <div className="medicine-card">
      {/* Top */}
      <div className="medicine-card-top">
        <div className="medicine-icon">
          💊
        </div>

        <div className="medicine-card-badges">
          {isLowStock && (
            <span className="medicine-badge danger">
              Low Stock
            </span>
          )}

          {isExpiringSoon && (
            <span className="medicine-badge warning">
              Expiring Soon
            </span>
          )}
        </div>
      </div>

      {/* Medicine Information */}
      <div className="medicine-card-content">
        <h3>
          {medicine.name ||
            "Unknown Medicine"}
        </h3>

        <p className="medicine-category">
          {medicine.category ||
            "Medicine"}
        </p>

        {medicine.batchNumber && (
          <p className="medicine-batch">
            Batch: {medicine.batchNumber}
          </p>
        )}
      </div>

      {/* Stock Information */}
      <div className="medicine-stock-info">
        <div>
          <span>Current Stock</span>

          <strong
            className={
              isLowStock
                ? "stock-danger"
                : "stock-normal"
            }
          >
            {stock} units
          </strong>
        </div>

        <div>
          <span>Minimum</span>

          <strong>
            {minimumStock} units
          </strong>
        </div>
      </div>

      {/* Expiry */}
      {medicine.expiry && (
        <div className="medicine-expiry">
          <span>Expiry Date</span>

          <strong
            className={
              isExpiringSoon
                ? "expiry-warning"
                : ""
            }
          >
            {medicine.expiry}
          </strong>
        </div>
      )}

      {/* Actions */}
      <div className="medicine-card-actions">
        <button
          className="view-btn"
          onClick={() =>
            onView?.(medicine)
          }
        >
          View Details
        </button>

        <button
          className="add-medicine-btn"
          onClick={() =>
            onTransfer?.(medicine)
          }
        >
          🔄 Transfer
        </button>
      </div>
    </div>
  );
}

export default MedicineCard;