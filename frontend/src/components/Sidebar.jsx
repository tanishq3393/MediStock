import React from "react";

function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    { name: "Dashboard", icon: "📊" },
    { name: "Inventory", icon: "💊" },
    { name: "Search Medicines", icon: "🔍" },
    { name: "Orders", icon: "📦" },
    { name: "Transfer Requests", icon: "🔄" },
    { name: "Alerts", icon: "🔔" },
  ];

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="logo-section">
        <div className="logo-icon">⚕</div>

        <div>
          <h2>MediSupply</h2>
          <span>SIH1627</span>
        </div>
      </div>

      {/* Hospital Profile */}
      <div className="hospital-profile">
        <div className="hospital-avatar">CH</div>

        <div>
          <strong>City Hospital</strong>
          <span>Hospital Admin</span>
        </div>

        <span className="online-dot"></span>
      </div>

      {/* Navigation */}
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

      {/* Bottom Menu */}
      <div className="sidebar-bottom">
        <button
          className={`nav-item ${
            activePage === "Settings" ? "active" : ""
          }`}
          onClick={() => setActivePage("Settings")}
        >
          <span className="nav-icon">⚙️</span>
          <span>Settings</span>
        </button>

        <button
          className="logout-btn"
          onClick={() => alert("Logout functionality will be added later.")}
        >
          <span>↪</span>
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;