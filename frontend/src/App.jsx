import React, { useState } from "react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: "📊" },
    { name: "Inventory", icon: "💊" },
    { name: "Search Medicines", icon: "🔍" },
    { name: "Orders", icon: "📦" },
    { name: "Transfer Requests", icon: "🔄" },
    { name: "Alerts", icon: "🔔" },
  ];

  const stats = [
    {
      title: "Total Medicines",
      value: "1,248",
      change: "+12%",
      icon: "💊",
    },
    {
      title: "Low Stock",
      value: "18",
      change: "Needs Attention",
      icon: "⚠️",
    },
    {
      title: "Expiring Soon",
      value: "27",
      change: "Next 30 Days",
      icon: "⏳",
    },
    {
      title: "Transfer Requests",
      value: "14",
      change: "5 Pending",
      icon: "🔄",
    },
  ];

  const medicines = [
    {
      name: "Paracetamol 500mg",
      category: "Tablet",
      stock: 520,
      required: 300,
      expiry: "18 Dec 2026",
      status: "Available",
    },
    {
      name: "Amoxicillin 250mg",
      category: "Capsule",
      stock: 85,
      required: 150,
      expiry: "25 Aug 2026",
      status: "Low Stock",
    },
    {
      name: "Insulin Injection",
      category: "Injection",
      stock: 42,
      required: 80,
      expiry: "10 Sep 2026",
      status: "Low Stock",
    },
    {
      name: "Azithromycin 500mg",
      category: "Tablet",
      stock: 210,
      required: 150,
      expiry: "05 Jan 2027",
      status: "Available",
    },
  ];

  const recentTransfers = [
    {
      medicine: "Paracetamol 500mg",
      from: "City Hospital",
      to: "District Hospital",
      quantity: "100 Units",
      status: "Pending",
    },
    {
      medicine: "Amoxicillin 250mg",
      from: "Central Hospital",
      to: "City Hospital",
      quantity: "75 Units",
      status: "Approved",
    },
    {
      medicine: "Insulin Injection",
      from: "Metro Hospital",
      to: "District Hospital",
      quantity: "30 Units",
      status: "Pending",
    },
  ];

  const renderPageContent = () => {
    switch (activePage) {
      case "Inventory":
        return (
          <div className="page-placeholder">
            <div className="placeholder-icon">💊</div>
            <h2>Medicine Inventory</h2>
            <p>
              Manage medicine stock, quantities, expiry dates and requirements.
            </p>
          </div>
        );

      case "Search Medicines":
        return (
          <div className="page-placeholder">
            <div className="placeholder-icon">🔍</div>
            <h2>Search Medicines</h2>
            <p>
              Search, filter and sort medicines available across hospitals.
            </p>
          </div>
        );

      case "Orders":
        return (
          <div className="page-placeholder">
            <div className="placeholder-icon">📦</div>
            <h2>Orders</h2>
            <p>View and manage medicine orders.</p>
          </div>
        );

      case "Transfer Requests":
        return (
          <div className="page-placeholder">
            <div className="placeholder-icon">🔄</div>
            <h2>Transfer Requests</h2>
            <p>
              Manage medicine transfers between hospitals and view smart
              transfer recommendations.
            </p>
          </div>
        );

      case "Alerts":
        return (
          <div className="page-placeholder">
            <div className="placeholder-icon">🔔</div>
            <h2>Medicine Alerts</h2>
            <p>
              Monitor low-stock medicines and medicines approaching expiry.
            </p>
          </div>
        );

      default:
        return (
          <>
            {/* Welcome section */}
            <section className="welcome-section">
              <div>
                <p className="welcome-small">GOOD AFTERNOON 👋</p>
                <h1>Hospital Dashboard</h1>
                <p className="welcome-description">
                  Monitor your medicine inventory and prevent shortages &
                  wastage.
                </p>
              </div>

              <button
                className="add-medicine-btn"
                onClick={() => setActivePage("Inventory")}
              >
                <span>＋</span>
                Add Medicine
              </button>
            </section>

            {/* Statistics */}
            <section className="stats-grid">
              {stats.map((stat) => (
                <div className="stat-card" key={stat.title}>
                  <div className="stat-top">
                    <div className="stat-icon">{stat.icon}</div>
                    <span className="stat-arrow">↗</span>
                  </div>

                  <p className="stat-title">{stat.title}</p>
                  <h2>{stat.value}</h2>
                  <p
                    className={
                      stat.title === "Low Stock"
                        ? "stat-warning"
                        : "stat-change"
                    }
                  >
                    {stat.change}
                  </p>
                </div>
              ))}
            </section>

            {/* Main dashboard grid */}
            <section className="dashboard-grid">
              {/* Inventory */}
              <div className="dashboard-card inventory-card">
                <div className="card-header">
                  <div>
                    <h2>Medicine Inventory</h2>
                    <p>Current stock overview</p>
                  </div>

                  <button
                    className="view-btn"
                    onClick={() => setActivePage("Inventory")}
                  >
                    View All →
                  </button>
                </div>

                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Medicine</th>
                        <th>Stock</th>
                        <th>Required</th>
                        <th>Expiry</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {medicines.map((medicine) => (
                        <tr key={medicine.name}>
                          <td>
                            <div className="medicine-name">
                              <span className="medicine-icon">💊</span>
                              <div>
                                <strong>{medicine.name}</strong>
                                <small>{medicine.category}</small>
                              </div>
                            </div>
                          </td>

                          <td>{medicine.stock}</td>
                          <td>{medicine.required}</td>
                          <td>{medicine.expiry}</td>

                          <td>
                            <span
                              className={
                                medicine.status === "Low Stock"
                                  ? "status-badge low"
                                  : "status-badge available"
                              }
                            >
                              {medicine.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Alerts */}
              <div className="dashboard-card alerts-card">
                <div className="card-header">
                  <div>
                    <h2>Important Alerts</h2>
                    <p>Requires your attention</p>
                  </div>

                  <button
                    className="view-btn"
                    onClick={() => setActivePage("Alerts")}
                  >
                    View All
                  </button>
                </div>

                <div className="alert-list">
                  <div className="alert-item danger">
                    <div className="alert-icon">🔴</div>
                    <div>
                      <strong>Low Stock</strong>
                      <p>Amoxicillin 250mg is below required quantity.</p>
                    </div>
                  </div>

                  <div className="alert-item warning">
                    <div className="alert-icon">⚠️</div>
                    <div>
                      <strong>Expiring Soon</strong>
                      <p>7 medicines expire within 30 days.</p>
                    </div>
                  </div>

                  <div className="alert-item info">
                    <div className="alert-icon">💡</div>
                    <div>
                      <strong>Transfer Suggested</strong>
                      <p>
                        Excess Paracetamol can be transferred to another
                        hospital.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Transfer section */}
            <section className="dashboard-card transfer-card">
              <div className="card-header">
                <div>
                  <h2>Recent Transfer Requests</h2>
                  <p>Medicine movement between hospitals</p>
                </div>

                <button
                  className="view-btn"
                  onClick={() => setActivePage("Transfer Requests")}
                >
                  Manage Transfers →
                </button>
              </div>

              <div className="transfer-list">
                {recentTransfers.map((transfer, index) => (
                  <div className="transfer-row" key={index}>
                    <div className="transfer-medicine">
                      <span className="transfer-icon">💊</span>
                      <div>
                        <strong>{transfer.medicine}</strong>
                        <small>{transfer.quantity}</small>
                      </div>
                    </div>

                    <div className="hospital-route">
                      <span>{transfer.from}</span>
                      <span className="route-arrow">→</span>
                      <span>{transfer.to}</span>
                    </div>

                    <span
                      className={
                        transfer.status === "Approved"
                          ? "transfer-status approved"
                          : "transfer-status pending"
                      }
                    >
                      {transfer.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-section">
          <div className="logo-icon">⚕</div>

          <div>
            <h2>MediSupply</h2>
            <span>SIH1627</span>
          </div>
        </div>

        <div className="hospital-profile">
          <div className="hospital-avatar">CH</div>

          <div>
            <strong>City Hospital</strong>
            <span>Hospital Admin</span>
          </div>

          <span className="online-dot"></span>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-title">MAIN MENU</p>

          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.name}</span>

              {item.name === "Alerts" && (
                <span className="notification-count">5</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            className="nav-item"
            onClick={() => setActivePage("Profile")}
          >
            <span className="nav-icon">⚙️</span>
            <span>Settings</span>
          </button>

          <button
            className="logout-btn"
            onClick={() => alert("Logout functionality will be connected later.")}
          >
            <span>↪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        {/* Topbar */}
        <header className="topbar">
          <div className="mobile-menu">☰</div>

          <div className="topbar-search">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search medicines, hospitals..."
            />
          </div>

          <div className="topbar-right">
            <button
              className="notification-btn"
              onClick={() => setActivePage("Alerts")}
            >
              🔔
              <span>5</span>
            </button>

            <div className="topbar-divider"></div>

            <div className="user-menu">
              <div className="user-avatar">RA</div>
              <div>
                <strong>Rahul Admin</strong>
                <span>Hospital Administrator</span>
              </div>
              <span>⌄</span>
            </div>
          </div>
        </header>

        {/* Page */}
        <div className="page-content">{renderPageContent()}</div>
      </main>
    </div>
  );
}

export default App;