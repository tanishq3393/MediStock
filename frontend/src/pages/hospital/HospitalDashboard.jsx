import React, { useState } from "react";
import HospitalInventory from "./HospitalInventory";
import HospitalMarketplace from "./HospitalMarketplace";
import HospitalIncomingRequests from "./HospitalIncomingRequests";
import "./HospitalDashboard.css";

export default function HospitalDashboard({ setActivePage }) {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const menuItems = [
    {
      name: "Dashboard",
      icon: "📊",
    },
    {
      name: "My Inventory",
      icon: "💊",
    },
    {
      name: "Marketplace",
      icon: "🛒",
    },
    {
      name: "My Requests",
      icon: "📋",
    },
    {
      name: "Incoming Requests",
      icon: "📥",
    },
    {
      name: "My Sales",
      icon: "💰",
    },
    {
      name: "Transfers",
      icon: "🚚",
    },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard":
        return (
          <DashboardHome
            setActiveTab={setActiveTab}
          />
        );

      case "My Inventory":
        return <HospitalInventory />;

      case "Marketplace":
        return <HospitalMarketplace />;

      case "Incoming Requests":
        return <HospitalIncomingRequests />;

      case "My Requests":
        return (
          <Placeholder
            icon="📋"
            title="My Requests"
            text="View medicine requests sent to other hospitals."
          />
        );

      case "My Sales":
        return (
          <Placeholder
            icon="💰"
            title="My Sales"
            text="View medicines sold to other hospitals."
          />
        );

      case "Transfers":
        return (
          <Placeholder
            icon="🚚"
            title="Medicine Transfers"
            text="Track medicine shipments and deliveries."
          />
        );

      default:
        return (
          <DashboardHome
            setActiveTab={setActiveTab}
          />
        );
    }
  };

  return (
    <div className="hospital-dashboard">

      {/* SIDEBAR */}

      <aside className="hospital-sidebar">

        <div className="hospital-brand">

          <div className="hospital-brand-icon">
            💊
          </div>

          <div>
            <strong>MediStock</strong>
            <span>Hospital Portal</span>
          </div>

        </div>


        {/* HOSPITAL PROFILE */}

        <div className="hospital-mini-profile">

          <div className="hospital-mini-avatar">
            CH
          </div>

          <div>
            <strong>City Hospital</strong>
            <span>✓ Verified Hospital</span>
          </div>

        </div>


        <div className="hospital-sidebar-title">
          MAIN MENU
        </div>


        {/* NAVIGATION */}

        <nav className="hospital-nav">

          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`hospital-menu-item ${
                activeTab === item.name
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActiveTab(item.name)
              }
            >

              <span className="hospital-menu-icon">
                {item.icon}
              </span>

              <span>
                {item.name}
              </span>

            </button>
          ))}

        </nav>


        {/* BOTTOM */}

        <div className="hospital-sidebar-bottom">

          <button
            className="hospital-menu-item"
            onClick={() =>
              setActivePage("PortalChoice")
            }
          >
            <span className="hospital-menu-icon">
              ⇄
            </span>

            <span>
              Switch Portal
            </span>
          </button>


          <button
            className="hospital-menu-item"
            onClick={() =>
              setActivePage("PortalChoice")
            }
          >
            <span className="hospital-menu-icon">
              ↪
            </span>

            <span>
              Logout
            </span>
          </button>

        </div>

      </aside>


      {/* MAIN */}

      <main className="hospital-main">

        {/* HEADER */}

        <header className="hospital-header">

          <div>

            <span className="hospital-header-label">
              HOSPITAL PORTAL
            </span>

            <h1>
              {activeTab}
            </h1>

          </div>


          <div className="hospital-user">

            <div className="hospital-user-avatar">
              CH
            </div>

            <div>

              <strong>
                City Hospital
              </strong>

              <span>
                ✓ Verified
              </span>

            </div>

          </div>

        </header>


        {/* CONTENT */}

        <section className="hospital-content">

          {renderContent()}

        </section>

      </main>

    </div>
  );
}


/* =====================================================
   DASHBOARD HOME
===================================================== */

function DashboardHome({ setActiveTab }) {
  return (
    <div>

      <div className="hospital-welcome">

        <div>

          <span>
            VERIFIED HOSPITAL
          </span>

          <h2>
            Welcome back, City Hospital
          </h2>

          <p>
            Manage your medicine inventory,
            buy medicines from other hospitals,
            sell medicines and track transfers.
          </p>

        </div>

        <div className="hospital-welcome-icon">
          🏥
        </div>

      </div>


      {/* STATS */}

      <div className="hospital-stats">

        <StatCard
          icon="💊"
          title="Total Inventory"
          value="2,450"
          subtitle="Medicine units"
        />

        <StatCard
          icon="🛒"
          title="Active Listings"
          value="18"
          subtitle="Medicines for sale"
        />

        <StatCard
          icon="📥"
          title="Incoming Requests"
          value="7"
          subtitle="Awaiting approval"
        />

        <StatCard
          icon="🚚"
          title="Active Transfers"
          value="4"
          subtitle="Currently in transit"
        />

      </div>


      {/* QUICK ACTIONS */}

      <div className="hospital-section-heading">

        <div>

          <h2>
            Quick Actions
          </h2>

          <p>
            Manage your hospital medicine supply.
          </p>

        </div>

      </div>


      <div className="hospital-action-grid">

        <ActionCard
          icon="💊"
          title="Manage Inventory"
          description="Add medicines, update stock and create listings."
          onClick={() =>
            setActiveTab("My Inventory")
          }
        />

        <ActionCard
          icon="🛒"
          title="Browse Marketplace"
          description="Find medicines available from other hospitals."
          onClick={() =>
            setActiveTab("Marketplace")
          }
        />

        <ActionCard
          icon="📥"
          title="Incoming Requests"
          description="Approve or reject requests from buyer hospitals."
          onClick={() =>
            setActiveTab("Incoming Requests")
          }
        />

        <ActionCard
          icon="🚚"
          title="Track Transfers"
          description="Track medicine shipments and deliveries."
          onClick={() =>
            setActiveTab("Transfers")
          }
        />

      </div>


      {/* LOWER PANELS */}

      <div className="hospital-dashboard-grid">

        <div className="hospital-panel">

          <div className="hospital-panel-header">

            <div>

              <h3>
                Recent Incoming Requests
              </h3>

              <p>
                Hospitals requesting your medicines.
              </p>

            </div>

            <button
              onClick={() =>
                setActiveTab("Incoming Requests")
              }
            >
              View All
            </button>

          </div>


          <RequestRow
            medicine="Paracetamol 500mg"
            hospital="Metro Hospital"
            quantity="300 tablets"
            status="Pending"
          />

          <RequestRow
            medicine="Amoxicillin 250mg"
            hospital="City Medical"
            quantity="200 capsules"
            status="Accepted"
          />

          <RequestRow
            medicine="Insulin Injection"
            hospital="Care Hospital"
            quantity="50 vials"
            status="Rejected"
          />

        </div>


        <div className="hospital-panel">

          <div className="hospital-panel-header">

            <div>

              <h3>
                Low Stock
              </h3>

              <p>
                Medicines that need attention.
              </p>

            </div>

            <button
              onClick={() =>
                setActiveTab("My Inventory")
              }
            >
              Inventory
            </button>

          </div>


          <InventoryRow
            medicine="Insulin Injection"
            stock="42 vials"
            level="Low"
          />

          <InventoryRow
            medicine="Amoxicillin 250mg"
            stock="180 capsules"
            level="Low"
          />

          <InventoryRow
            medicine="Paracetamol 500mg"
            stock="850 tablets"
            level="Good"
          />

        </div>

      </div>

    </div>
  );
}


/* =====================================================
   STAT CARD
===================================================== */

function StatCard({
  icon,
  title,
  value,
  subtitle,
}) {
  return (
    <div className="hospital-stat">

      <div className="hospital-stat-icon">
        {icon}
      </div>

      <div>

        <span>
          {title}
        </span>

        <strong>
          {value}
        </strong>

        <small>
          {subtitle}
        </small>

      </div>

    </div>
  );
}


/* =====================================================
   ACTION CARD
===================================================== */

function ActionCard({
  icon,
  title,
  description,
  onClick,
}) {
  return (
    <button
      className="hospital-action-card"
      onClick={onClick}
    >

      <div className="hospital-action-icon">
        {icon}
      </div>

      <div>

        <h3>
          {title}
        </h3>

        <p>
          {description}
        </p>

      </div>

      <span className="hospital-action-arrow">
        →
      </span>

    </button>
  );
}


/* =====================================================
   REQUEST ROW
===================================================== */

function RequestRow({
  medicine,
  hospital,
  quantity,
  status,
}) {
  return (
    <div className="hospital-request-row">

      <div className="medicine-mini-icon">
        💊
      </div>

      <div className="request-info">

        <strong>
          {medicine}
        </strong>

        <span>
          {hospital} · {quantity}
        </span>

      </div>

      <span
        className={`request-status ${
          status.toLowerCase()
        }`}
      >
        {status}
      </span>

    </div>
  );
}


/* =====================================================
   INVENTORY ROW
===================================================== */

function InventoryRow({
  medicine,
  stock,
  level,
}) {
  return (
    <div className="hospital-request-row">

      <div className="medicine-mini-icon">
        💊
      </div>

      <div className="request-info">

        <strong>
          {medicine}
        </strong>

        <span>
          Current stock: {stock}
        </span>

      </div>

      <span
        className={`stock-status ${
          level.toLowerCase()
        }`}
      >
        {level}
      </span>

    </div>
  );
}


/* =====================================================
   PLACEHOLDER
===================================================== */

function Placeholder({
  icon,
  title,
  text,
}) {
  return (
    <div className="hospital-placeholder">

      <div className="placeholder-icon">
        {icon}
      </div>

      <h2>
        {title}
      </h2>

      <p>
        {text}
      </p>

    </div>
  );
}