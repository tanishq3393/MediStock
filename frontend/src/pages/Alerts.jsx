import React, { useState } from "react";
import alerts from "../data/alerts";

function Alerts() {
  const [filter, setFilter] = useState("All");

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === "All") return true;

    return alert.type === filter;
  });

  const lowStockCount = alerts.filter(
    (alert) => alert.type === "low-stock"
  ).length;

  const expiryCount = alerts.filter(
    (alert) => alert.type === "expiry"
  ).length;

  const transferCount = alerts.filter(
    (alert) => alert.type === "transfer"
  ).length;

  const expiredCount = alerts.filter(
    (alert) => alert.type === "expired"
  ).length;

  const getAlertIcon = (type) => {
    switch (type) {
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

  const getAlertClass = (type) => {
    switch (type) {
      case "low-stock":
        return "alert-danger";

      case "expiry":
        return "alert-warning";

      case "expired":
        return "alert-expired";

      case "transfer":
        return "alert-info";

      default:
        return "";
    }
  };

  const handleAction = (alert) => {
    alert(
      `Action selected for:\n\n${alert.medicine}\nHospital: ${alert.hospital}`
    );
  };

  return (
    <div className="alerts-page">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Alerts & Notifications</h1>

          <p>
            Monitor medicine shortages, expiry warnings
            and transfer suggestions.
          </p>
        </div>

        <button
          className="secondary-btn"
          onClick={() =>
            window.alert("All notifications marked as read.")
          }
        >
          ✓ Mark All as Read
        </button>
      </div>

      {/* Summary */}
      <div className="stats-grid">

        <div className="stat-card danger">
          <div className="stat-icon">
            🔴
          </div>

          <p>Low Stock</p>

          <h2>{lowStockCount}</h2>

          <span>Stock alerts</span>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">
            ⚠️
          </div>

          <p>Expiry Warnings</p>

          <h2>{expiryCount}</h2>

          <span>Medicines expiring soon</span>
        </div>

        <div className="stat-card danger">
          <div className="stat-icon">
            ❌
          </div>

          <p>Expired</p>

          <h2>{expiredCount}</h2>

          <span>Require immediate action</span>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">
            💡
          </div>

          <p>Transfer Suggestions</p>

          <h2>{transferCount}</h2>

          <span>Smart recommendations</span>
        </div>

      </div>

      {/* Filters */}
      <div className="inventory-toolbar">

        <button
          className={
            filter === "All"
              ? "filter-btn active"
              : "filter-btn"
          }
          onClick={() => setFilter("All")}
        >
          All
        </button>

        <button
          className={
            filter === "low-stock"
              ? "filter-btn active"
              : "filter-btn"
          }
          onClick={() =>
            setFilter("low-stock")
          }
        >
          🔴 Low Stock
        </button>

        <button
          className={
            filter === "expiry"
              ? "filter-btn active"
              : "filter-btn"
          }
          onClick={() =>
            setFilter("expiry")
          }
        >
          ⚠️ Expiry
        </button>

        <button
          className={
            filter === "expired"
              ? "filter-btn active"
              : "filter-btn"
          }
          onClick={() =>
            setFilter("expired")
          }
        >
          ❌ Expired
        </button>

        <button
          className={
            filter === "transfer"
              ? "filter-btn active"
              : "filter-btn"
          }
          onClick={() =>
            setFilter("transfer")
          }
        >
          💡 Transfers
        </button>

      </div>

      {/* Alert List */}
      <div className="alerts-container">

        <div className="table-header">

          <div>
            <h2>Recent Alerts</h2>

            <p>
              {filteredAlerts.length} alerts found
            </p>
          </div>

        </div>

        {filteredAlerts.length > 0 ? (
          <div className="alerts-list">

            {filteredAlerts.map((item) => (
              <div
                className={`alert-card ${getAlertClass(
                  item.type
                )} ${
                  item.read
                    ? "alert-read"
                    : "alert-unread"
                }`}
                key={item.id}
              >

                {/* Icon */}
                <div className="alert-icon">
                  {getAlertIcon(item.type)}
                </div>

                {/* Content */}
                <div className="alert-content">

                  <div className="alert-title-row">

                    <h3>
                      {item.title}
                    </h3>

                    {!item.read && (
                      <span className="unread-dot">
                        New
                      </span>
                    )}

                  </div>

                  <p>
                    {item.message}
                  </p>

                  <div className="alert-meta">

                    <span>
                      💊 {item.medicine}
                    </span>

                    <span>
                      🏥 {item.hospital}
                    </span>

                    <span>
                      📦 {item.quantity} units
                    </span>

                    <span>
                      🕒 {item.date}
                    </span>

                  </div>

                </div>

                {/* Action */}
                <button
                  className="alert-action"
                  onClick={() =>
                    handleAction(item)
                  }
                >
                  {item.action}
                  {" →"}
                </button>

              </div>
            ))}

          </div>
        ) : (
          <div className="empty-state large">

            <span>✓</span>

            <h3>
              No alerts found
            </h3>

            <p>
              There are no notifications in this
              category.
            </p>

          </div>
        )}

      </div>

    </div>
  );
}

export default Alerts;