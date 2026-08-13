import React, { useState } from "react";

function Profile() {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@medistock.gov.in",
    phone: "+91 98765 43210",
    role: "System Administrator",
    hospital: "MediStock Central Office",
  });

  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    setEditing(false);
    window.alert("Profile updated successfully.");
  };

  return (
    <div className="profile-page">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>My Profile</h1>
          <p>
            Manage your MediStock account information.
          </p>
        </div>

        {!editing ? (
          <button
            className="primary-btn"
            onClick={() => setEditing(true)}
          >
            ✏️ Edit Profile
          </button>
        ) : (
          <button
            className="primary-btn"
            onClick={handleSave}
          >
            ✓ Save Changes
          </button>
        )}
      </div>

      <div className="profile-layout">

        {/* Profile Card */}
        <section className="profile-card">

          <div className="profile-avatar">
            {profile.name.charAt(0)}
          </div>

          <h2>{profile.name}</h2>

          <p>{profile.role}</p>

          <span className="profile-status">
            ● Active Account
          </span>

          <div className="profile-divider" />

          <div className="profile-stat">
            <span>🏥 Hospital</span>
            <strong>{profile.hospital}</strong>
          </div>

          <div className="profile-stat">
            <span>📧 Email</span>
            <strong>{profile.email}</strong>
          </div>

        </section>

        {/* Personal Information */}
        <section className="profile-form-card">

          <div className="panel-header">
            <div>
              <h2>Personal Information</h2>
              <p>
                Your account details
              </p>
            </div>

            <span className="panel-icon">
              👤
            </span>
          </div>

          <div className="profile-form">

            <div className="form-group">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>

              <input
                type="text"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            <div className="form-group">
              <label>Role</label>

              <input
                type="text"
                name="role"
                value={profile.role}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            <div className="form-group full">
              <label>Hospital / Organization</label>

              <input
                type="text"
                name="hospital"
                value={profile.hospital}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

          </div>

        </section>

      </div>

      {/* Account Settings */}
      <section className="dashboard-panel profile-settings">

        <div className="panel-header">
          <div>
            <h2>Account Settings</h2>

            <p>
              Manage your account preferences.
            </p>
          </div>

          <span className="panel-icon">
            ⚙️
          </span>
        </div>

        <div className="settings-list">

          <div className="setting-row">
            <div>
              <strong>Email Notifications</strong>
              <p>
                Receive alerts about medicine stock
                and expiry.
              </p>
            </div>

            <button
              className="toggle active"
              onClick={(e) =>
                e.currentTarget.classList.toggle(
                  "active"
                )
              }
            >
              <span />
            </button>
          </div>

          <div className="setting-row">
            <div>
              <strong>Transfer Notifications</strong>
              <p>
                Get notified when a transfer request
                is created or approved.
              </p>
            </div>

            <button
              className="toggle active"
              onClick={(e) =>
                e.currentTarget.classList.toggle(
                  "active"
                )
              }
            >
              <span />
            </button>
          </div>

          <div className="setting-row">
            <div>
              <strong>Expiry Alerts</strong>
              <p>
                Receive warnings for medicines
                approaching expiry.
              </p>
            </div>

            <button
              className="toggle active"
              onClick={(e) =>
                e.currentTarget.classList.toggle(
                  "active"
                )
              }
            >
              <span />
            </button>
          </div>

        </div>

      </section>

      {/* Security */}
      <section className="dashboard-panel">

        <div className="panel-header">
          <div>
            <h2>Security</h2>

            <p>
              Keep your account secure.
            </p>
          </div>

          <span className="panel-icon">
            🔐
          </span>
        </div>

        <div className="security-actions">

          <button
            className="secondary-btn"
            onClick={() =>
              window.alert(
                "Change password form will open here."
              )
            }
          >
            🔑 Change Password
          </button>

          <button
            className="secondary-btn"
            onClick={() =>
              window.alert(
                "Two-factor authentication settings will open here."
              )
            }
          >
            🛡️ Two-Factor Authentication
          </button>

          <button
            className="danger-btn"
            onClick={() =>
              window.alert(
                "Logout functionality will be connected later."
              )
            }
          >
            🚪 Logout
          </button>

        </div>

      </section>

    </div>
  );
}

export default Profile;