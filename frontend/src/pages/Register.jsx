import React, { useState } from "react";

function Register({ onRegister, onLogin }) {
  const [form, setForm] = useState({
    hospitalName: "",
    hospitalCode: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (form.password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    onRegister?.(form);
  };

  return (
    <div className="register-page">
      {/* Left Section */}
      <div className="register-info">
        <div className="login-brand">
          <div className="login-logo">⚕</div>

          <div>
            <h2>MediSupply</h2>
            <span>SIH1627</span>
          </div>
        </div>

        <div className="register-intro">
          <span className="login-badge">
            HOSPITAL REGISTRATION
          </span>

          <h1>
            Join the
            <br />
            <span>Medicine Network.</span>
          </h1>

          <p>
            Register your hospital to manage inventory,
            receive medicine alerts and exchange excess
            stock with other hospitals.
          </p>
        </div>

        <div className="register-points">
          <div>
            <span>✓</span>
            Real-time medicine inventory
          </div>

          <div>
            <span>✓</span>
            Smart expiry notifications
          </div>

          <div>
            <span>✓</span>
            Hospital-to-hospital transfers
          </div>

          <div>
            <span>✓</span>
            Reduce medicine wastage
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="register-form-section">
        <div className="register-box">
          <div className="register-heading">
            <h1>Register Hospital</h1>

            <p>
              Create an administrator account for your
              hospital.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Hospital Information */}
            <h3 className="form-section-title">
              Hospital Information
            </h3>

            <div className="form-grid">
              <div className="form-group full">
                <label>Hospital Name</label>

                <input
                  type="text"
                  name="hospitalName"
                  placeholder="Enter hospital name"
                  value={form.hospitalName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Hospital Code</label>

                <input
                  type="text"
                  name="hospitalCode"
                  placeholder="e.g. HSP001"
                  value={form.hospitalCode}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group full">
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="admin@hospital.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group full">
                <label>Hospital Address</label>

                <textarea
                  name="address"
                  placeholder="Enter complete hospital address"
                  value={form.address}
                  onChange={handleChange}
                  rows="2"
                  required
                />
              </div>

              <div className="form-group">
                <label>City</label>

                <input
                  type="text"
                  name="city"
                  placeholder="Enter city"
                  value={form.city}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Account Information */}
            <h3 className="form-section-title">
              Administrator Account
            </h3>

            <div className="form-grid">
              <div className="form-group">
                <label>Password</label>

                <input
                  type="password"
                  name="password"
                  placeholder="Create password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Confirm Password</label>

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Terms */}
            <label className="terms-label">
              <input type="checkbox" required />

              <span>
                I agree to the MediSupply terms and
                acknowledge that the information provided
                is accurate.
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="register-submit-btn"
            >
              Register Hospital
              <span>→</span>
            </button>
          </form>

          <div className="login-back">
            <span>Already have an account?</span>

            <button
              type="button"
              onClick={onLogin}
            >
              Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;