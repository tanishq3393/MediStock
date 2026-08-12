import React from "react";

function MedicineTable({ medicines = [], onEdit, onDelete }) {
  const getStatus = (medicine) => {
    if (medicine.stock <= 0) {
      return {
        text: "Out of Stock",
        className: "out",
      };
    }

    if (medicine.stock < medicine.required) {
      return {
        text: "Low Stock",
        className: "low",
      };
    }

    return {
      text: "Available",
      className: "available",
    };
  };

  const getExpiryStatus = (expiry) => {
    if (!expiry) return "—";

    const today = new Date();
    const expiryDate = new Date(expiry);

    const difference =
      expiryDate.getTime() - today.getTime();

    const daysLeft =
      Math.ceil(difference / (1000 * 60 * 60 * 24));

    if (daysLeft < 0) {
      return "Expired";
    }

    if (daysLeft <= 30) {
      return `${daysLeft} days`;
    }

    return expiryDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (medicines.length === 0) {
    return (
      <div className="empty-table">
        <div className="empty-table-icon">💊</div>

        <h3>No medicines found</h3>

        <p>
          There are currently no medicines available
          in this inventory.
        </p>
      </div>
    );
  }

  return (
    <div className="medicine-table-wrapper">
      <table className="medicine-table">
        <thead>
          <tr>
            <th>Medicine</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Required</th>
            <th>Expiry</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {medicines.map((medicine) => {
            const status = getStatus(medicine);

            return (
              <tr key={medicine.id || medicine._id || medicine.name}>
                {/* Medicine */}
                <td>
                  <div className="table-medicine">
                    <div className="table-medicine-icon">
                      💊
                    </div>

                    <div>
                      <strong>{medicine.name}</strong>

                      {medicine.hospital && (
                        <small>
                          🏥 {medicine.hospital}
                        </small>
                      )}
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td>
                  <span className="category-text">
                    {medicine.category || "Medicine"}
                  </span>
                </td>

                {/* Stock */}
                <td>
                  <strong
                    className={
                      medicine.stock < medicine.required
                        ? "stock-low"
                        : "stock-normal"
                    }
                  >
                    {medicine.stock}
                  </strong>
                </td>

                {/* Required */}
                <td>
                  {medicine.required}
                </td>

                {/* Expiry */}
                <td>
                  <span
                    className={
                      medicine.expiry &&
                      getExpiryStatus(medicine.expiry) !==
                        "Expired" &&
                      typeof getExpiryStatus(
                        medicine.expiry
                      ) === "string" &&
                      getExpiryStatus(medicine.expiry).includes(
                        "days"
                      )
                        ? "expiry-warning"
                        : getExpiryStatus(medicine.expiry) ===
                          "Expired"
                        ? "expiry-danger"
                        : "expiry-normal"
                    }
                  >
                    {getExpiryStatus(medicine.expiry)}
                  </span>
                </td>

                {/* Status */}
                <td>
                  <span
                    className={`status-badge ${status.className}`}
                  >
                    {status.text}
                  </span>
                </td>

                {/* Actions */}
                <td>
                  <div className="table-actions">
                    {onEdit && (
                      <button
                        className="edit-btn"
                        onClick={() => onEdit(medicine)}
                        title="Edit medicine"
                      >
                        ✏️
                      </button>
                    )}

                    {onDelete && (
                      <button
                        className="delete-btn"
                        onClick={() => onDelete(medicine)}
                        title="Delete medicine"
                      >
                        🗑️
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default MedicineTable;