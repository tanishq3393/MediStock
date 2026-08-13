import React from "react";

function Sidebar({
  activePage,
  setActivePage,
  onLogout,
}) {
  const menuItems = [
    {
      name: "Dashboard",
      icon: "📊",
    },
    {
      name: "Inventory",
      icon: "💊",
    },
    {
      name: "Search Medicines",
      icon: "🔍",
    },
    {
      name: "Requirements",
      icon: "📋",
    },
    {
      name: "Transfer Requests",
      icon: "🔄",
    },
    {
      name: "Hospitals",
      icon: "🏥",
    },
    {
      name: "Alerts",
      icon: "🔔",
    },
    {
      name: "Orders",
      icon: "📦",
    },
  ];

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          💊
        </div>

        <div>
          <h2>MediStock</h2>
          <span>Supply Network</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="sidebar-section-title">
        MAIN MENU
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={
              activePage === item.name
                ? "sidebar-item active"
                : "sidebar-item"
            }
            onClick={() =>
              setActivePage(item.name)
            }
          >
            <span className="sidebar-item-icon">
              {item.icon}
            </span>

            <span>{item.name}</span>
          </button>
        ))}
      </nav>

      {/* Bottom Menu */}
      <div className="sidebar-bottom">
        <div className="sidebar-section-title">
          ACCOUNT
        </div>

        <button
          className={
            activePage === "Profile"
              ? "sidebar-item active"
              : "sidebar-item"
          }
          onClick={() =>
            setActivePage("Profile")
          }
        >
          <span className="sidebar-item-icon">
            👤
          </span>

          <span>Profile</span>
        </button>

        <button
          className="sidebar-item"
          onClick={() =>
            setActivePage("Settings")
          }
        >
          <span className="sidebar-item-icon">
            ⚙️
          </span>

          <span>Settings</span>
        </button>

        <button
          className="sidebar-item logout-item"
          onClick={onLogout}
        >
          <span className="sidebar-item-icon">
            🚪
          </span>

          <span>Logout</span>
        </button>
      </div>

      {/* Hospital Card */}
      <div className="sidebar-hospital">
        <div className="sidebar-hospital-icon">
          🏥
        </div>

        <div>
          <strong>
            City Hospital
          </strong>

          <span>
            HSP-001
          </span>
        </div>

        <span className="online-dot" />
      </div>
    </aside>
  );
}

export default Sidebar;