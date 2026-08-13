import React, { useState } from "react";
import "./App.css";

// Admin pages that already exist in your project
import Hospitals from "./pages/Hospitals";
import Requirements from "./pages/Requirements";
import Transfers from "./pages/Transfers";
import Alerts from "./pages/Alerts";
import Reports from "./pages/Reports";
import SearchMedicines from "./pages/SearchMedicines";
import Profile from "./pages/Profile";

// Hospital verification page
import HospitalVerification from "./pages/HospitalVerification";

// Hospital portal pages
import HospitalLogin from "./pages/hospital/HospitalLogin";
import HospitalRegister from "./pages/hospital/HospitalRegister";
import HospitalDashboard from "./pages/hospital/HospitalDashboard";

// Existing pages
import Orders from "./pages/Orders";




/* =========================================================
   ADMIN DASHBOARD
   ========================================================= */

function AdminDashboard({ setActivePage }) {
  const cards = [
    {
      icon: "🏥",
      title: "Registered Hospitals",
      value: "24",
      text: "Hospitals connected to MediStock",
      page: "Hospitals",
    },
    {
      icon: "💊",
      title: "Medicine Inventory",
      value: "12,450",
      text: "Medicine units across hospitals",
      page: "Search Medicines",
    },
    {
      icon: "✅",
      title: "Hospital Verification",
      value: "7",
      text: "Hospitals awaiting verification",
      page: "Hospital Verification",
    },
    {
      icon: "🔄",
      title: "Active Transfers",
      value: "18",
      text: "Medicine transfers in progress",
      page: "Transfers",
    },
  ];

  return (
    <div className="admin-dashboard-page">

      <div className="page-header">
        <div>
          <span className="page-eyebrow">ADMIN PORTAL</span>

          <h1>Dashboard</h1>

          <p>
            Monitor hospitals, medicine inventory, transfers and
            MediStock activity.
          </p>
        </div>
      </div>


      {/* STAT CARDS */}

      <div className="dashboard-stats">

        {cards.map((card) => (
          <button
            key={card.title}
            className="dashboard-stat-card"
            onClick={() => setActivePage(card.page)}
          >
            <div className="stat-icon">
              {card.icon}
            </div>

            <div className="stat-content">
              <span className="stat-title">
                {card.title}
              </span>

              <strong className="stat-value">
                {card.value}
              </strong>

              <span className="stat-description">
                {card.text}
              </span>
            </div>
          </button>
        ))}

      </div>


      {/* QUICK ACTIONS */}

      <section className="dashboard-section">

        <div className="section-heading">
          <div>
            <h2>Admin Monitoring</h2>

            <p>
              Review and manage the MediStock network.
            </p>
          </div>
        </div>


        <div className="quick-actions">

          <button
            onClick={() => setActivePage("Hospitals")}
            className="quick-action-card"
          >
            <span className="quick-icon">🏥</span>

            <strong>Manage Hospitals</strong>

            <span>
              View all registered hospitals.
            </span>

            <small>Open →</small>
          </button>


          <button
            onClick={() => setActivePage("Hospital Verification")}
            className="quick-action-card verification-card"
          >
            <span className="quick-icon">✅</span>

            <strong>Hospital Verification</strong>

            <span>
              Verify hospitals and review submitted documents.
            </span>

            <small>Review →</small>
          </button>


          <button
            onClick={() => setActivePage("Search Medicines")}
            className="quick-action-card"
          >
            <span className="quick-icon">🔎</span>

            <strong>Monitor Inventory</strong>

            <span>
              Search medicine availability across hospitals.
            </span>

            <small>Open →</small>
          </button>


          <button
            onClick={() => setActivePage("Transfers")}
            className="quick-action-card"
          >
            <span className="quick-icon">🚚</span>

            <strong>Track Transfers</strong>

            <span>
              Monitor medicine movement between hospitals.
            </span>

            <small>Track →</small>
          </button>

        </div>

      </section>


      {/* SYSTEM OVERVIEW */}

      <section className="dashboard-section">

        <div className="section-heading">
          <div>
            <h2>System Overview</h2>

            <p>
              Current MediStock network activity.
            </p>
          </div>
        </div>


        <div className="overview-grid">

          <div className="overview-item">
            <span>🏥</span>

            <div>
              <strong>24 Hospitals</strong>
              <p>Registered on MediStock</p>
            </div>
          </div>


          <div className="overview-item">
            <span>💊</span>

            <div>
              <strong>12,450 Units</strong>
              <p>Medicine inventory</p>
            </div>
          </div>


          <div className="overview-item">
            <span>🚚</span>

            <div>
              <strong>18 Transfers</strong>
              <p>Currently being tracked</p>
            </div>
          </div>


          <div className="overview-item">
            <span>⚠️</span>

            <div>
              <strong>9 Alerts</strong>
              <p>Require attention</p>
            </div>
          </div>

        </div>

      </section>

    </div>
  );
}


/* =========================================================
   ADMIN PORTAL LAYOUT
   ========================================================= */

function AdminPortal({ setPortal }) {

  const [activePage, setActivePage] = useState("Dashboard");


  const menuItems = [
    ["Dashboard", "📊"],
    ["Hospitals", "🏥"],
    ["Hospital Verification", "✅"],
    ["Requirements", "📋"],
    ["Transfers", "🔄"],
    ["Alerts", "🔔"],
    ["Reports", "📈"],
    ["Search Medicines", "🔎"],
  ];


  const renderPage = () => {

    switch (activePage) {

      case "Dashboard":
        return (
          <AdminDashboard
            setActivePage={setActivePage}
          />
        );


      case "Hospitals":
        return (
          <Hospitals
            setActivePage={setActivePage}
          />
        );


      case "Hospital Verification":
        return (
          <HospitalVerification
            setActivePage={setActivePage}
          />
        );


      case "Requirements":
        return (
          <Requirements
            setActivePage={setActivePage}
          />
        );


      case "Transfers":
        return (
          <Transfers
            setActivePage={setActivePage}
          />
        );


      case "Alerts":
        return (
          <Alerts
            setActivePage={setActivePage}
          />
        );


      case "Reports":
        return (
          <Reports
            setActivePage={setActivePage}
          />
        );


      case "Search Medicines":
        return (
          <SearchMedicines
            setActivePage={setActivePage}
          />
        );


      case "Profile":
        return (
          <Profile
            setActivePage={setActivePage}
          />
        );


      case "Orders":
        return (
          <Orders
            setActivePage={setActivePage}
          />
        );


      default:
        return (
          <AdminDashboard
            setActivePage={setActivePage}
          />
        );
    }
  };


  return (
    <div className="admin-layout">

      {/* SIDEBAR */}

      <aside className="admin-sidebar">

        <div className="sidebar-brand">

          <div className="brand-logo">
            💊
          </div>

          <div>
            <strong>MediStock</strong>

            <span>
              Medicine Supply Network
            </span>
          </div>

        </div>


        <div className="sidebar-section-title">
          MAIN MENU
        </div>


        <nav className="sidebar-nav">

          {menuItems.map(([name, icon]) => (

            <button
              key={name}
              className={
                activePage === name
                  ? "sidebar-item active"
                  : "sidebar-item"
              }
              onClick={() => setActivePage(name)}
            >

              <span className="sidebar-icon">
                {icon}
              </span>

              <span>
                {name}
              </span>

            </button>

          ))}

        </nav>


        <div className="sidebar-section-title account-title">
          ACCOUNT
        </div>


        <button
          className={
            activePage === "Profile"
              ? "sidebar-item active"
              : "sidebar-item"
          }
          onClick={() => setActivePage("Profile")}
        >
          <span className="sidebar-icon">
            👤
          </span>

          <span>
            Profile
          </span>
        </button>


        <div className="sidebar-bottom">

          <button
            className="switch-portal-button"
            onClick={() => setPortal("selection")}
          >
            ⇄ Switch Portal
          </button>

        </div>

      </aside>


      {/* MAIN */}

      <main className="admin-main">

        <header className="admin-topbar">

          <div>
            <span className="breadcrumb">
              MediStock
            </span>

            <span className="breadcrumb-separator">
              /
            </span>

            <strong>
              {activePage}
            </strong>
          </div>


          <div className="admin-user">

            <div className="notification-icon">
              🔔
            </div>

            <div className="user-avatar">
              A
            </div>

            <div className="user-info">

              <strong>
                Admin User
              </strong>

              <span>
                System Administrator
              </span>

            </div>

          </div>

        </header>


        <div className="admin-content">
          {renderPage()}
        </div>

      </main>

    </div>
  );
}


/* =========================================================
   PORTAL SELECTION
   ========================================================= */

function PortalSelection({ setPortal }) {
  return (
    <div className="portal-choice-page">
      <div className="portal-choice-container">

        {/* Logo */}
        <div className="portal-logo">
          💊
        </div>

        {/* Heading */}
        <h1>Welcome to MediStock</h1>

        <p className="portal-subtitle">
          Medicine Supply Network
        </p>

        <p className="portal-description">
          Choose how you want to access the platform
        </p>

        {/* Portal Options */}
        <div className="portal-options">

          {/* ADMIN PORTAL */}
          <button
            type="button"
            className="portal-card admin-portal-card"
            onClick={() => setPortal("admin")}
          >
            <div className="portal-card-icon">
              🧑‍💼
            </div>

            <span className="portal-card-label">
              ADMIN PORTAL
            </span>

            <h2>
              I am an Admin
            </h2>

            <p>
              Monitor hospitals, medicine inventory, transfers,
              alerts and the MediStock network.
            </p>

            <div className="portal-card-link">
              <span>
                Enter Admin Dashboard
              </span>

              <span>
                →
              </span>
            </div>
          </button>

          {/* HOSPITAL PORTAL */}
          <button
            type="button"
            className="portal-card hospital-portal-card"
            onClick={() => setPortal("hospital")}
          >
            <div className="portal-card-icon">
              🏥
            </div>

            <span className="portal-card-label hospital-label">
              HOSPITAL PORTAL
            </span>

            <h2>
              I am a Hospital
            </h2>

            <p>
              Login to your hospital account or register your
              hospital with the required documents.
            </p>

            <div className="portal-card-link hospital-link">
              <span>
                Enter Hospital Portal
              </span>

              <span>
                →
              </span>
            </div>
          </button>

        </div>

        {/* Footer */}
        <p className="portal-footer">
          Secure medicine supply management for connected healthcare
          institutions.
        </p>

      </div>
    </div>
  );
}


/* =========================================================
   MAIN APP
   ========================================================= */

export default function App() {

  const [portal, setPortal] = useState("selection");


  /* FIRST SCREEN */

  if (portal === "selection") {

    return (
      <PortalSelection
        setPortal={setPortal}
      />
    );

  }


  /* ADMIN PORTAL */

  if (portal === "admin") {

    return (
      <AdminPortal
        setPortal={setPortal}
      />
    );

  }


  /* HOSPITAL LOGIN */

  if (portal === "hospital-login") {

    return (
      <HospitalLogin
        setActivePage={(page) => {

          if (
            page === "HospitalRegister" ||
            page === "register"
          ) {
            setPortal("hospital-register");
          }

          else if (
            page === "HospitalDashboard" ||
            page === "dashboard"
          ) {
            setPortal("hospital-dashboard");
          }

          else if (
            page === "selection" ||
            page === "portal-selection"
          ) {
            setPortal("selection");
          }

        }}
      />
    );

  }


  /* HOSPITAL REGISTER */

  if (portal === "hospital-register") {

    return (
      <HospitalRegister
        setActivePage={(page) => {

          if (
            page === "HospitalLogin" ||
            page === "login"
          ) {
            setPortal("hospital-login");
          }

          else if (
            page === "HospitalDashboard" ||
            page === "dashboard"
          ) {
            setPortal("hospital-dashboard");
          }

          else if (
            page === "selection" ||
            page === "portal-selection"
          ) {
            setPortal("selection");
          }

        }}
      />
    );

  }


  /* HOSPITAL DASHBOARD */

  if (portal === "hospital-dashboard") {

    return (
      <HospitalDashboard
        setPortal={setPortal}
        setActivePage={(page) => {

          if (
            page === "selection" ||
            page === "portal-selection"
          ) {
            setPortal("selection");
          }

          else if (
            page === "login" ||
            page === "HospitalLogin"
          ) {
            setPortal("hospital-login");
          }

        }}
      />
    );

  }


  return (
    <PortalSelection
      setPortal={setPortal}
    />
  );
}