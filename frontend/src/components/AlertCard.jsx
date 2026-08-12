import React from "react";

function AlertCard({ alert, onAction }) {
  const getAlertStyle = () => {
    switch (alert.type) {
      case "low-stock":
        return {
          icon: "🔴",
          className: "danger",
          title: "Low Stock",
        };

      case "expiry":
        return {
          icon: "⚠️",
          className: "warning",
          title: "Expiring Soon",
        };

      case "expired":
        return {
          icon: "❌",
          className: "danger",
          title: "Expired Medicine",
        };

      case "transfer":
        return {
          icon: "💡",
          className: "info",
          title: "Transfer Suggested",
        };

      default:
        return {
          icon: "🔔",
          className: "info",
          title: "Notification",
        };
    }
  };

  const style = getAlertStyle();

  return (
    <div className={`alert-card ${style.className}`}>
      <div className="alert-card-icon">
        {style.icon}
      </div>

      <div className="alert-card-content">
        <div className="alert-card-header">
          <h3>{alert.title || style.title}</h3>

          {alert.date && (
            <span className="alert-date">
              {alert.date}
            </span>
          )}
        </div>

        <p>{alert.message}</p>

        {alert.medicine && (
          <div className="alert-medicine">
            <span>💊</span>

            <div>
              <strong>{alert.medicine}</strong>

              {alert.quantity !== undefined && (
                <small>
                  Quantity: {alert.quantity}
                </small>
              )}
            </div>
          </div>
        )}

        {alert.hospital && (
          <p className="alert-hospital">
            🏥 {alert.hospital}
          </p>
        )}

        {alert.action && (
          <button
            className="alert-action-btn"
            onClick={() => onAction?.(alert)}
          >
            {alert.action}
          </button>
        )}
      </div>
    </div>
  );
}

export default AlertCard;