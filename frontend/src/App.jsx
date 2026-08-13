import React, { useEffect, useState } from "react";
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
   ADMIN LOGIN
   ========================================================= */

function AdminLogin({ onLogin, onBack, onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    try {
      const storedAdmins = JSON.parse(localStorage.getItem("medistock_admin_accounts") || "[]");
      const matchedAdmin = storedAdmins.find(
        (admin) =>
          admin.email.toLowerCase() === email.trim().toLowerCase() &&
          admin.password === password
      );

      if (!matchedAdmin) {
        alert("No registered admin account found for this email. Please register first.");
        return;
      }

      localStorage.setItem(
        "medistock_admin_session",
        JSON.stringify({
          email: matchedAdmin.email,
          name: matchedAdmin.name,
          phone: matchedAdmin.phone || "",
          role: matchedAdmin.department || "System Administrator",
          department: matchedAdmin.department || "System Administrator",
        })
      );
    } catch (error) {
      alert("Unable to validate admin login right now.");
      return;
    }

    onLogin?.();
  };

  return (
    <div className="login-page" style={{ minHeight: "100vh" }}>
      <div className="login-box">
        <div className="login-mobile-logo">
          <div className="login-logo">⚕</div>
          <strong>MediStock</strong>
        </div>

        <div className="login-heading">
          <h1>Admin Login</h1>
          <p>Sign in to continue to the MediStock admin dashboard.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="admin-email">Email Address</label>
            <div className="input-wrapper">
              <span>✉️</span>
              <input
                id="admin-email"
                type="email"
                placeholder="admin@medistock.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="admin-password">Password</label>
            <div className="input-wrapper">
              <span>🔒</span>
              <input
                id="admin-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="login-submit-btn">
            Login to Admin Portal
            <span>→</span>
          </button>
        </form>

        <div className="login-register-link" style={{ marginTop: "18px" }}>
          <span>New admin?</span>
          <button type="button" onClick={onRegister}>
            Register here
          </button>
        </div>

        <div className="login-back-link" style={{ marginTop: "18px" }}>
          <button type="button" onClick={onBack}>
            ← Back to Portal Selection
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminRegister({ onBackToLogin }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    department: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.password || !form.department) {
      alert("Please fill in all required fields.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      const storedAdmins = JSON.parse(localStorage.getItem("medistock_admin_accounts") || "[]");
      const emailExists = storedAdmins.some(
        (admin) => admin.email.toLowerCase() === form.email.trim().toLowerCase()
      );

      if (emailExists) {
        alert("An admin account already exists with this email.");
        return;
      }

      const newAdmin = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        department: form.department.trim(),
        password: form.password,
      };

      localStorage.setItem("medistock_admin_accounts", JSON.stringify([...storedAdmins, newAdmin]));
    } catch (error) {
      alert("Unable to save admin registration right now.");
      return;
    }

    alert("Admin registration submitted successfully.");
    onBackToLogin?.();
  };

  return (
    <div className="login-page" style={{ minHeight: "100vh" }}>
      <div className="login-box admin-register-box">
        <div className="login-mobile-logo">
          <div className="login-logo">⚕</div>
          <strong>MediStock</strong>
        </div>

        <div className="login-heading">
          <h1>Admin Registration</h1>
          <p>Create a new admin account for the MediStock portal.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="admin-name">Full Name</label>
            <div className="input-wrapper">
              <span>👤</span>
              <input
                id="admin-name"
                name="name"
                type="text"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="admin-register-email">Email Address</label>
            <div className="input-wrapper">
              <span>✉️</span>
              <input
                id="admin-register-email"
                name="email"
                type="email"
                placeholder="admin@medistock.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="admin-phone">Phone Number</label>
            <div className="input-wrapper">
              <span>📞</span>
              <input
                id="admin-phone"
                name="phone"
                type="tel"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="admin-department">Department</label>
            <div className="input-wrapper">
              <span>🏢</span>
              <input
                id="admin-department"
                name="department"
                type="text"
                placeholder="Operations / Procurement / Admin"
                value={form.department}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="admin-register-password">Password</label>
            <div className="input-wrapper">
              <span>🔒</span>
              <input
                id="admin-register-password"
                name="password"
                type="password"
                placeholder="Create password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="admin-confirm-password">Confirm Password</label>
            <div className="input-wrapper">
              <span>🔐</span>
              <input
                id="admin-confirm-password"
                name="confirmPassword"
                type="password"
                placeholder="Confirm password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="login-submit-btn">
            Create Admin Account
            <span>→</span>
          </button>
        </form>

        <div className="login-back-link" style={{ marginTop: "18px" }}>
          <button type="button" onClick={onBackToLogin}>
            ← Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   ADMIN PORTAL LAYOUT
   ========================================================= */

function AdminPortal({ activePage, setActivePage, setPortal }) {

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
            onLogout={() => {
              try {
                localStorage.removeItem("medistock_admin_session");
              } catch (error) {
                // ignore storage issues
              }
              setPortal("admin-login");
            }}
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
            onClick={() => setPortal("admin-login")}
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
            onClick={() => setPortal("hospital-login")}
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

  const hospitalSessionActive = () => {
    try {
      return Boolean(window.localStorage.getItem("medistock_current_hospital"));
    } catch (error) {
      return false;
    }
  };

  const adminSessionActive = () => {
    try {
      return Boolean(window.localStorage.getItem("medistock_admin_session"));
    } catch (error) {
      return false;
    }
  };

  const clearAdminSession = () => {
    try {
      window.localStorage.removeItem("medistock_admin_session");
    } catch (error) {
      // ignore storage issues
    }
  };

  const normalizePortal = (value) => {
    const normalized = String(value ?? "").trim().toLowerCase();

    if (["selection", "portalselection", "portal-selection", "portalchoice", "portal-choice"].includes(normalized)) {
      return "selection";
    }

    if (["admin"].includes(normalized)) {
      return "admin";
    }

    if (["adminlogin", "admin-login"].includes(normalized)) {
      return "admin-login";
    }

    if (["adminregister", "admin-register"].includes(normalized)) {
      return "admin-register";
    }

    if (["hospitallogin", "hospital-login", "login", "hospital"].includes(normalized)) {
      return "hospital-login";
    }

    if (["hospitalregister", "hospital-register", "register"].includes(normalized)) {
      return "hospital-register";
    }

    if (["hospitaldashboard", "hospital-dashboard", "dashboard"].includes(normalized)) {
      return "hospital-dashboard";
    }

    return "selection";
  };

  const normalizeAdminPage = (value) => {
    const normalized = String(value ?? "").trim();

    if (["Dashboard", "dashboard"].includes(normalized)) {
      return "Dashboard";
    }

    if (["Hospitals", "hospitals"].includes(normalized)) {
      return "Hospitals";
    }

    if (["Hospital Verification", "hospital verification", "hospital-verification"].includes(normalized)) {
      return "Hospital Verification";
    }

    if (["Requirements", "requirements"].includes(normalized)) {
      return "Requirements";
    }

    if (["Transfers", "transfers"].includes(normalized)) {
      return "Transfers";
    }

    if (["Alerts", "alerts"].includes(normalized)) {
      return "Alerts";
    }

    if (["Reports", "reports"].includes(normalized)) {
      return "Reports";
    }

    if (["Search Medicines", "search medicines", "search-medicines"].includes(normalized)) {
      return "Search Medicines";
    }

    if (["Profile", "profile"].includes(normalized)) {
      return "Profile";
    }

    if (["Orders", "orders"].includes(normalized)) {
      return "Orders";
    }

    return "Dashboard";
  };

  const updatePortalState = (nextPortal, nextPage = null, mode = "push") => {
    const normalizedPortal = normalizePortal(nextPortal);
    const normalizedPage = normalizedPortal === "admin" ? normalizeAdminPage(nextPage || "Dashboard") : null;

    setPortal(normalizedPortal);

    if (normalizedPortal === "admin" || normalizedPortal === "admin-login") {
      setAdminPage(normalizedPortal === "admin" ? normalizedPage : "Dashboard");
    } else {
      setAdminPage("Dashboard");
    }

    const url = new URL(window.location.href);

    if (normalizedPortal === "selection") {
      url.searchParams.delete("portal");
      url.searchParams.delete("page");
    } else {
      url.searchParams.set("portal", normalizedPortal);

      if (normalizedPortal === "admin") {
        if (normalizedPage && normalizedPage !== "Dashboard") {
          url.searchParams.set("page", normalizedPage);
        } else {
          url.searchParams.delete("page");
        }
      } else {
        url.searchParams.delete("page");
      }
    }

    const targetUrl = `${window.location.pathname}${url.search}`;
    const state = { portal: normalizedPortal, page: normalizedPage };

    if (mode === "replace") {
      window.history.replaceState(state, "", targetUrl);
      return;
    }

    window.history.pushState(state, "", targetUrl);
  };

  const [portal, setPortal] = useState(() => {
    if (typeof window === "undefined") {
      return "selection";
    }

    const portalFromUrl = new URLSearchParams(window.location.search).get("portal");
    const normalizedPortal = normalizePortal(portalFromUrl || "selection");

    if (normalizedPortal === "admin" && !adminSessionActive()) {
      return "admin-login";
    }

    return normalizedPortal;
  });

  const [adminPage, setAdminPage] = useState(() => {
    if (typeof window === "undefined") {
      return "Dashboard";
    }

    const pageFromUrl = new URLSearchParams(window.location.search).get("page");
    return normalizeAdminPage(pageFromUrl || "Dashboard");
  });

  useEffect(() => {
    const syncPortalFromUrl = () => {
      const portalFromUrl = new URLSearchParams(window.location.search).get("portal");
      const pageFromUrl = new URLSearchParams(window.location.search).get("page");
      const normalizedPortal = normalizePortal(portalFromUrl || "selection");

      if (
        hospitalSessionActive() &&
        (normalizedPortal === "selection" || normalizedPortal === "hospital-login")
      ) {
        const url = new URL(window.location.href);
        url.searchParams.set("portal", "hospital-dashboard");
        url.searchParams.delete("page");
        window.history.replaceState({ portal: "hospital-dashboard" }, "", `${window.location.pathname}${url.search}`);
        setPortal("hospital-dashboard");
        setAdminPage("Dashboard");
        return;
      }

      if (adminSessionActive()) {
        const requestedPage = normalizedPortal === "admin" ? normalizeAdminPage(pageFromUrl || "Dashboard") : "Profile";

        if (normalizedPortal !== "admin" || requestedPage !== "Profile") {
          const url = new URL(window.location.href);
          url.searchParams.set("portal", "admin");
          url.searchParams.set("page", "Profile");
          window.history.replaceState({ portal: "admin", page: "Profile" }, "", `${window.location.pathname}${url.search}`);
          setPortal("admin");
          setAdminPage("Profile");
          return;
        }
      }

      if (normalizedPortal === "admin" && !adminSessionActive()) {
        const url = new URL(window.location.href);
        url.searchParams.set("portal", "admin-login");
        url.searchParams.delete("page");
        window.history.replaceState({ portal: "admin-login" }, "", `${window.location.pathname}${url.search}`);
        setPortal("admin-login");
        setAdminPage("Dashboard");
        return;
      }

      setPortal(normalizedPortal);

      if (normalizedPortal === "admin") {
        setAdminPage(normalizeAdminPage(pageFromUrl || "Dashboard"));
      } else if (normalizedPortal === "admin-login") {
        setAdminPage("Dashboard");
      } else {
        setAdminPage("Dashboard");
      }
    };

    window.addEventListener("popstate", syncPortalFromUrl);
    syncPortalFromUrl();

    return () => {
      window.removeEventListener("popstate", syncPortalFromUrl);
    };
  }, []);

  const navigateHospitalPortal = (page) => {
    const normalizedPage = String(page ?? "").trim().toLowerCase();

    if (["selection", "portalselection", "portal-selection", "portalchoice", "portal-choice"].includes(normalizedPage)) {
      updatePortalState("selection");
      return;
    }

    if (["hospitallogin", "hospitallogin", "hospital-login", "login", "hospital"].includes(normalizedPage)) {
      updatePortalState("hospital-login");
      return;
    }

    if (["hospitalregister", "hospital-register", "register"].includes(normalizedPage)) {
      updatePortalState("hospital-register");
      return;
    }

    if (["hospitaldashboard", "hospital-dashboard", "dashboard"].includes(normalizedPage)) {
      updatePortalState("hospital-dashboard");
      return;
    }
  };


  /* FIRST SCREEN */

  if (portal === "selection") {

    return (
      <PortalSelection
        setPortal={updatePortalState}
      />
    );

  }


  /* ADMIN LOGIN */

  if (portal === "admin-login") {
    return (
      <AdminLogin
        onLogin={() => {
          updatePortalState("admin", "Dashboard", "replace");
        }}
        onBack={() => {
          clearAdminSession();
          updatePortalState("selection", null, "replace");
        }}
        onRegister={() => updatePortalState("admin-register")}
      />
    );
  }


  /* ADMIN REGISTER */

  if (portal === "admin-register") {
    return (
      <AdminRegister
        onBackToLogin={() => updatePortalState("admin-login")}
      />
    );
  }


  /* ADMIN PORTAL */

  if (portal === "admin") {
    if (!adminSessionActive()) {
      return (
        <AdminLogin
          onLogin={() => updatePortalState("admin", "Dashboard", "replace")}
          onBack={() => updatePortalState("selection", null, "replace")}
          onRegister={() => updatePortalState("admin-register")}
        />
      );
    }

    return (
      <AdminPortal
        activePage={adminPage}
        setActivePage={(nextPage) => updatePortalState("admin", nextPage)}
        setPortal={(nextPortal, nextPage = null) => {
          if (nextPortal === "selection" || nextPortal === "admin-login") {
            clearAdminSession();
          }
          updatePortalState(nextPortal, nextPage);
        }}
      />
    );

  }


  /* HOSPITAL LOGIN */

  if (portal === "hospital" || portal === "hospital-login") {

    return (
      <HospitalLogin
        setActivePage={navigateHospitalPortal}
      />
    );

  }


  /* HOSPITAL REGISTER */

  if (portal === "hospital-register") {

    return (
      <HospitalRegister
        setActivePage={navigateHospitalPortal}
      />
    );

  }


  /* HOSPITAL DASHBOARD */

  if (portal === "hospital-dashboard") {

    return (
      <HospitalDashboard
        setPortal={updatePortalState}
        setActivePage={navigateHospitalPortal}
      />
    );

  }


  return (
    <PortalSelection
      setPortal={updatePortalState}
    />
  );
}