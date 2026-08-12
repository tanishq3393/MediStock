import React, { useState } from "react";

function Login({ onLogin, onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    // Temporary login
    // Backend authentication will be connected later.
    onLogin?.({
      email,
      rememberMe,
    });
  };

  return (
    <div className="login-page">
      {/* Left Side */}
      <div className="login-left">
        <div className="login-brand">
          <div className="login-logo">⚕</div>

          <div>
            <h2>MediSupply</h2>
            <span>SIH1627</span>
          </div>
        </div>

        <div className="login-intro">
          <span className="login-badge">
            MEDICINE INVENTORY & SUPPLY CHAIN
          </span>

          <h1>
            Right Medicine.
            <br />
            <span>Right Hospital.</span>
            <br />
            Right Time.
          </h1>

          <p>
            Manage medicine inventory, prevent shortages,
            reduce expiry wastage and intelligently transfer
            excess medicines between hospitals.
          </p>
        </div>

        <div className="login-features">
          <div className="login-feature">
            <div>💊</div>
            <span>Smart Inventory</span>
          </div>

          <div className="login-feature">
            <div>🔔</div>
            <span>Expiry Alerts</span>
          </div>

          <div className="login-feature">
            <div>🔄</div>
            <span>Hospital Transfers</span>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="login-right">
        <div className="login-box">
          <div className="login-mobile-logo">
            <div className="login-logo">⚕</div>
            <strong>MediSupply</strong>
          </div>

          <div className="login-heading">
            <h1>Welcome back</h1>

            <p>
              Sign in to manage your hospital medicine
              inventory.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">
                Email Address
              </label>

              <div className="input-wrapper">
                <span>✉️</span>

                <input
                  id="email"
                  type="email"
                  placeholder="admin@hospital.com"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="form-group">
              <div className="password-label">
                <label htmlFor="password">
                  Password
                </label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={() =>
                    alert(
                      "Password reset will be connected later."
                    )
                  }
                >
                  Forgot password?
                </button>
              </div>

              <div className="input-wrapper">
                <span>🔒</span>

                <input
                  id="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* Remember */}
            <div className="remember-row">
              <label className="remember-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(e.target.checked)
                  }
                />

                <span>Remember me</span>
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="login-submit-btn"
            >
              Sign In
              <span>→</span>
            </button>
          </form>

          {/* Register */}
          <div className="register-link">
            <span>
              Don't have an account?
            </span>

            <button
              type="button"
              onClick={onRegister}
            >
              Register your hospital
            </button>
          </div>

          <div className="login-security">
            🔒 Your information is securely protected
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;