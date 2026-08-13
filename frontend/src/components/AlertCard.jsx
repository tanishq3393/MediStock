import React from "react";

function AlertCard({
  alert,
  onRead,
  onAction,
  onDismiss,
}) {
  const getIcon = () => {
    switch (alert.type) {
      case "low-stock":
        return "🔴";

      case "expiry":
        return "⚠️";

      case "expired":
        return "❌";

      case "transfer":
        return "💡";

      default:
        return "🔔";
    }
  };

  const getClass = () => {
    switch (alert.type) {
      case "low-stock":
        return "alert-low-stock";

      case "expiry":
        return "alert-expiry";

      case "expired":
        return "alert-expired";

      case "transfer":
        return "alert-transfer";

      default:
        return "alert-default";
    }
  };

  return (
    <div
      className={`alert-card ${getClass()} ${
        !alert.read ? "alert-unread" : ""
      }`}
    >
      <div className="alert-card-icon">
        {getIcon()}
      </div>

      <div className="alert-card-content">
        <div className="alert-card-header">
          <div>
            <span className="alert-type-label">
              {alert.type === "low-stock" &&
                "Low Stock"}

              {alert.type === "expiry" &&
                "Expiry Warning"}

              {alert.type === "expired" &&
                "Expired Medicine"}

              {alert.type === "transfer" &&
                "Transfer Suggestion"}
            </span>

            <h3>{alert.title}</h3>
          </div>

          <span className="alert-date">
            {alert.date}
          </span>
        </div>

        <p>{alert.message}</p>

        <div className="alert-card-details">
          {alert.medicine && (
            <span>
              💊 {alert.medicine}
            </span>
          )}

          {alert.quantity && (
            <span>
              📦 {alert.quantity} units
            </span>
          )}

          {alert.hospital && (
            <span>
              🏥 {alert.hospital}
            </span>
          )}
        </div>

        <div className="alert-card-actions">
          {alert.action && (
            <button
              className="view-btn"
              onClick={() =>
                onAction?.(alert)
              }
            >
              {alert.action} →
            </button>
          )}

          {!alert.read && (
            <button
              className="mark-read-btn"
              onClick={() =>
                onRead?.(alert.id)
              }
            >
              ✓ Mark as Read
            </button>
          )}

          <button
            className="clear-alert-btn"
            onClick={() =>
              onDismiss?.(alert.id)
            }
          >
            Dismiss
          </button>
        </div>
      </div>

      {!alert.read && (
        <span className="alert-unread-dot" />
      )}
    </div>
  );
}

export default AlertCard;