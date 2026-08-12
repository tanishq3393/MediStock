import React from "react";

function Navbar({ onMenuClick }) {
  return (
    <header className="topbar">
      <button className="mobile-menu" onClick={onMenuClick}>
        ☰
      </button>

      <div className="topbar-search">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search medicines, hospitals..."
        />
      </div>

      <div className="topbar-right">
        <button className="notification-btn">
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
  );
}

export default Navbar;