import React from "react";
import MedicineTable from "../components/MedicineTable";
import AlertCard from "../components/AlertCard";

const medicines = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    category: "Tablet",
    stock: 520,
    required: 300,
    expiry: "2026-12-20",
  },
  {
    id: 2,
    name: "Amoxicillin 250mg",
    category: "Capsule",
    stock: 85,
    required: 150,
    expiry: "2026-09-15",
  },
  {
    id: 3,
    name: "Insulin Injection",
    category: "Injection",
    stock: 42,
    required: 80,
    expiry: "2026-08-28",
  },
  {
    id: 4,
    name: "Cough Syrup",
    category: "Syrup",
    stock: 180,
    required: 120,
    expiry: "2027-01-10",
  },
];

const alerts = [
  {
    id: 1,
    type: "low-stock",
    title: "Low Stock Alert",
    medicine: "Amoxicillin 250mg",
    quantity: 85,
    message: "Stock is below the required hospital quantity.",
    action: "View Inventory",
  },
  {
    id: 2,
    type: "expiry",
    title: "Expiring Soon",
    medicine: "Insulin Injection",
    quantity: 42,
    message: "Medicine is nearing its expiry date.",
    action: "View Medicine",
  },
  {
    id: 3,
    type: "transfer",
    title: "Transfer Suggested",
    medicine: "Paracetamol 500mg",
    message:
      "Excess stock can be transferred to another hospital.",
    action: "View Transfer",
  },
];

function Dashboard({ setActivePage }) {
  const handleViewInventory = () => {
    setActivePage?.("Inventory");
  };

  const handleAlertAction = (alert) => {
    if (alert.type === "transfer") {
      setActivePage?.("Transfer Requests");
    } else {
      setActivePage?.("Inventory");
    }
  };

  return (
    <div>
      {/* Welcome */}
      <div className="welcome-section">
        <div>
          <p className="welcome-small">
            HOSPITAL OVERVIEW
          </p>

          <h1>Good morning, Admin 👋</h1>

          <p className="welcome-description">
            Here's what's happening with your medicine
            inventory today.
          </p>
        </div>

        <button
          className="add-medicine-btn"
          onClick={handleViewInventory}
        >
          <span>+</span>
          Add Medicine
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">💊</div>
            <span className="stat-arrow">↗</span>
          </div>

          <p className="stat-title">Total Medicines</p>

          <h2>1,248</h2>

          <p className="stat-change">
            ↑ 8.4% from last month
          </p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">📦</div>
            <span className="stat-arrow">↗</span>
          </div>

          <p className="stat-title">Available Stock</p>

          <h2>18,620</h2>

          <p className="stat-change">
            ↑ 5.2% from last month
          </p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">⚠️</div>
            <span className="stat-arrow">↗</span>
          </div>

          <p className="stat-title">Low Stock Items</p>

          <h2>24</h2>

          <p className="stat-warning">
            Requires attention
          </p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">⏳</div>
            <span className="stat-arrow">↗</span>
          </div>

          <p className="stat-title">Expiring Soon</p>

          <h2>17</h2>

          <p className="stat-warning">
            Within 30 days
          </p>
        </div>
      </div>

      {/* Main Dashboard */}
      <div className="dashboard-grid">
        {/* Inventory */}
        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h2>Medicine Inventory</h2>
              <p>Recent stock overview</p>
            </div>

            <button
              className="view-btn"
              onClick={handleViewInventory}
            >
              View All →
            </button>
          </div>

          <MedicineTable medicines={medicines} />
        </div>

        {/* Alerts */}
        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h2>Important Alerts</h2>
              <p>Requires your attention</p>
            </div>

            <button
              className="view-btn"
              onClick={() =>
                setActivePage?.("Alerts")
              }
            >
              View All →
            </button>
          </div>

          <div className="alert-list">
            {alerts.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                onAction={handleAlertAction}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Transfer Suggestions */}
      <div className="dashboard-card transfer-card">
        <div className="card-header">
          <div>
            <h2>Suggested Medicine Transfers</h2>
            <p>
              Smart recommendations based on hospital
              requirements
            </p>
          </div>

          <button
            className="view-btn"
            onClick={() =>
              setActivePage?.("Transfer Requests")
            }
          >
            View All →
          </button>
        </div>

        <div className="transfer-list">
          <div className="transfer-row">
            <div className="transfer-medicine">
              <div className="transfer-icon">💊</div>

              <div>
                <strong>Paracetamol 500mg</strong>
                <small>Excess stock: 220 units</small>
              </div>
            </div>

            <div className="hospital-route">
              <span>City Hospital</span>
              <span className="route-arrow">→</span>
              <span>District Hospital</span>
            </div>

            <span className="transfer-status pending">
              Suggested
            </span>
          </div>

          <div className="transfer-row">
            <div className="transfer-medicine">
              <div className="transfer-icon">💊</div>

              <div>
                <strong>Cough Syrup</strong>
                <small>Excess stock: 60 units</small>
              </div>
            </div>

            <div className="hospital-route">
              <span>City Hospital</span>
              <span className="route-arrow">→</span>
              <span>Rural Hospital</span>
            </div>

            <span className="transfer-status approved">
              Recommended
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;