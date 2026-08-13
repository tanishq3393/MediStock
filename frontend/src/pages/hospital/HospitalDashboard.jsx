import React, { useEffect, useState } from "react";
import {
  getCurrentHospital,
  logoutHospital,
  updateHospital,
} from "../../data/hospitalStorage";
import HospitalInventory from "./HospitalInventory";
import HospitalMarketplace from "./HospitalMarketplace";
import HospitalIncomingRequests from "./HospitalIncomingRequests";
import "./HospitalDashboard.css";

export default function HospitalDashboard({ setActivePage }) {
  const getTabFromUrl = () => {
    if (typeof window === "undefined") {
      return "Dashboard";
    }

    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    return ["Dashboard", "My Inventory", "Marketplace", "My Requests", "Incoming Requests", "My Sales", "Transfers", "Profile"].includes(tab || "") ? tab : "Dashboard";
  };

  const [activeTab, setActiveTabState] = useState(() => getTabFromUrl());
  const [hospital, setHospital] = useState(() => getCurrentHospital());

  const setActiveTab = (nextTab) => {
    const safeTab = ["Dashboard", "My Inventory", "Marketplace", "My Requests", "Incoming Requests", "My Sales", "Transfers", "Profile"].includes(nextTab) ? nextTab : "Dashboard";
    setActiveTabState(safeTab);

    const url = new URL(window.location.href);
    url.searchParams.set("portal", "hospital-dashboard");
    if (safeTab === "Dashboard") {
      url.searchParams.delete("tab");
    } else {
      url.searchParams.set("tab", safeTab);
    }

    window.history.pushState({ portal: "hospital-dashboard", tab: safeTab }, "", `${window.location.pathname}${url.search}`);
  };

  useEffect(() => {
    const refreshHospital = () => setHospital(getCurrentHospital());
    refreshHospital();
    window.addEventListener("storage", refreshHospital);

    const handlePopState = () => {
      const nextTab = getTabFromUrl();
      setActiveTabState(nextTab);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("storage", refreshHospital);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const hospitalName = hospital?.hospitalName || "City Hospital";
  const hospitalInitials = hospitalName
    .split(" ")
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("") || "CH";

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
    {
      name: "Profile",
      icon: "👤",
    },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard":
        return (
          <DashboardHome
            setActiveTab={setActiveTab}
            hospitalName={hospitalName}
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

      case "Profile":
        return (
          <HospitalProfile
            hospital={hospital}
            onHospitalUpdate={setHospital}
            onLogout={() => {
              logoutHospital();
              setActivePage("HospitalLogin");
            }}
          />
        );

      default:
        return (
          <DashboardHome
            setActiveTab={setActiveTab}
            hospitalName={hospitalName}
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

        <button
          type="button"
          className="hospital-mini-profile"
          onClick={() => setActiveTab("Profile")}
        >

          <div className="hospital-mini-avatar">
            {hospitalInitials}
          </div>

          <div>
            <strong>{hospitalName}</strong>
            <span>✓ Verified Hospital</span>
          </div>

        </button>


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
              {hospitalInitials}
            </div>

            <div>

              <strong>
                {hospitalName}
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

function DashboardHome({ setActiveTab, hospitalName }) {
  return (
    <div>

      <div className="hospital-welcome">

        <div>

          <span>
            VERIFIED HOSPITAL
          </span>

          <h2>
            Welcome back, {hospitalName}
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
   HOSPITAL PROFILE
===================================================== */

function HospitalProfile({ hospital, onLogout, onHospitalUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    hospitalName: hospital?.hospitalName || "",
    registrationNumber: hospital?.registrationNumber || "",
    contactPerson: hospital?.contactPerson || "",
    email: hospital?.email || "",
    phone: hospital?.phone || "",
    address: hospital?.address || "",
    city: hospital?.city || "",
    state: hospital?.state || "",
    pincode: hospital?.pincode || "",
  });

  useEffect(() => {
    if (!hospital) {
      return;
    }

    setFormData({
      hospitalName: hospital.hospitalName || "",
      registrationNumber: hospital.registrationNumber || "",
      contactPerson: hospital.contactPerson || "",
      email: hospital.email || "",
      phone: hospital.phone || "",
      address: hospital.address || "",
      city: hospital.city || "",
      state: hospital.state || "",
      pincode: hospital.pincode || "",
    });
  }, [hospital]);

  if (!hospital) {
    return (
      <div className="hospital-profile-page">
        <div className="hospital-profile-card empty-state">
          <h3>No hospital session found</h3>
          <p>Please log in again to access your hospital profile.</p>
          <button className="hospital-primary-btn" onClick={onLogout}>
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const profileFields = [
    ["Hospital Name", hospital.hospitalName],
    ["Registration Number", hospital.registrationNumber],
    ["Contact Person", hospital.contactPerson],
    ["Email", hospital.email],
    ["Phone", hospital.phone],
    ["Address", hospital.address],
    ["City", hospital.city],
    ["State", hospital.state],
    ["Pincode", hospital.pincode],
    ["Status", hospital.status || "Approved"],
  ];

  const editableFields = [
    { key: "hospitalName", label: "Hospital Name" },
    { key: "registrationNumber", label: "Registration Number" },
    { key: "contactPerson", label: "Contact Person" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "address", label: "Address" },
    { key: "city", label: "City" },
    { key: "state", label: "State" },
    { key: "pincode", label: "Pincode" },
  ];

  const handleFieldChange = (key, value) => {
    setFormData((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const handleSave = () => {
    const updated = updateHospital(hospital.id, {
      ...formData,
      email: formData.email.trim(),
    });

    if (updated) {
      onHospitalUpdate?.(updated);
      setIsEditing(false);
    }
  };

  return (
    <div className="hospital-profile-page">
      <div className="hospital-profile-header">
        <div>
          <span className="hospital-header-label">HOSPITAL PROFILE</span>
          <h2>{hospital.hospitalName}</h2>
          <p>Manage registered hospital information and account access.</p>
        </div>
      </div>

      <div className="hospital-profile-card">
        <div className="hospital-profile-top">
          <div className="hospital-mini-avatar large">
            {hospital.hospitalName
              .split(" ")
              .slice(0, 2)
              .map((word) => word.charAt(0).toUpperCase())
              .join("") || "CH"}
          </div>

          <div>
            <strong>{hospital.hospitalName}</strong>
            <span>Verified hospital account</span>
          </div>
        </div>

        {isEditing ? (
          <div className="hospital-profile-grid">
            {editableFields.map(({ key, label }) => (
              <div key={key} className="hospital-profile-field">
                <span>{label}</span>
                <input
                  type="text"
                  value={formData[key] || ""}
                  onChange={(e) => handleFieldChange(key, e.target.value)}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="hospital-profile-grid">
            {profileFields.map(([label, value]) => (
              <div key={label} className="hospital-profile-field">
                <span>{label}</span>
                <strong>{value || "—"}</strong>
              </div>
            ))}
          </div>
        )}

        {hospital.documents && Object.keys(hospital.documents).length > 0 && (
          <div className="hospital-profile-documents">
            <h3>Uploaded Documents</h3>
            <ul>
              {Object.entries(hospital.documents).map(([key, value]) => (
                <li key={key}>
                  {key
                    .replace(/([A-Z])/g, " $1")
                    .replace(/^./, (char) => char.toUpperCase())}
                  : {value || "Not uploaded"}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="hospital-profile-actions">
          {isEditing ? (
            <>
              <button
                type="button"
                className="hospital-secondary-btn"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="hospital-primary-btn"
                onClick={handleSave}
              >
                Save Changes
              </button>
            </>
          ) : (
            <button
              type="button"
              className="hospital-secondary-btn"
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </button>
          )}

          <button
            type="button"
            className="hospital-primary-btn danger"
            onClick={onLogout}
          >
            Logout
          </button>
        </div>
      </div>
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