import React, { useState } from "react";
import { loginHospital } from "../../data/hospitalStorage";
import "./HospitalAuth.css";

export default function HospitalLogin({ setActivePage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please enter your hospital email and password.");
      return;
    }

    const result = loginHospital(email, password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setActivePage("HospitalDashboard");
  };

  return (
    <div className="hospital-auth-page">

      <div className="hospital-auth-card">

        {/* LOGO */}

        <div className="hospital-auth-logo">
          💊
        </div>


        {/* TITLE */}

        <h1>
          Hospital Portal
        </h1>

        <p className="hospital-auth-subtitle">
          Login to manage your hospital's medicine
          inventory and supply network.
        </p>


        {/* ERROR */}

        {error && (
          <div className="hospital-auth-error">
            {error}
          </div>
        )}


        {/* FORM */}

        <form
          className="hospital-auth-form"
          onSubmit={handleLogin}
        >

          <label>
            Hospital Email

            <input
              type="email"
              placeholder="hospital@example.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />
          </label>


          <label>
            Password

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />
          </label>


          <button
            type="submit"
            className="hospital-login-btn"
          >
            Login to Hospital Portal
          </button>

        </form>


        {/* DIVIDER */}

        <div className="hospital-auth-divider">
          OR
        </div>


        {/* REGISTER */}

        <button
          className="hospital-register-btn"
          onClick={() =>
            setActivePage("HospitalRegister")
          }
        >
          Register Your Hospital
        </button>


        {/* BACK */}

        <button
          className="hospital-back-btn"
          onClick={() =>
            setActivePage("PortalChoice")
          }
        >
          ← Back to Portal Selection
        </button>


        {/* SECURITY */}

        <div className="hospital-security-note">
          🔒 Secure access for verified healthcare institutions
        </div>

      </div>

    </div>
  );
}