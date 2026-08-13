import React from "react";

function Header({
  activePage,
  setActivePage,
  onLogout,
}) {
  const handleNotificationClick = () => {
    setActivePage("Alerts");
  };

  const handleProfileClick = () => {
    setActivePage("Profile");
  };

  return (
    <header className="top-header">
      <div className="header-left">
        <div className="breadcrumb">
          <span>MediStock</span>
          <span>/</span>
          <strong>{activePage}</strong>
        </div>
      </div>

      <div className="header-right">
        {/* Search */}
        <button
          className="header-icon-btn"
          onClick={() =>
            setActivePage("Search Medicines")
          }
          title="Search Medicines"
        >
          🔍
        </button>

        {/* Notifications */}
        <button
          className="header-icon-btn notification-btn"
          onClick={handleNotificationClick}
          title="Notifications"
        >
          🔔
          <span className="header-notification-dot" />
        </button>

        {/* User */}
        <button
          className="header-user"
          onClick={handleProfileClick}
        >
          <div className="header-avatar">
            👨‍💼
          </div>

          <div className="header-user-info">
            <strong>Hospital Admin</strong>
            <span>City Hospital</span>
          </div>

          <span className="header-arrow">
            ▾
          </span>
        </button>

        {/* Logout */}
        <button
          className="header-logout"
          onClick={onLogout}
          title="Logout"
        >
          🚪
        </button>
      </div>
    </header>
  );
}

export default Header;