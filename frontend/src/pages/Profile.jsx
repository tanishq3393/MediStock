import React, { useState, useEffect } from "react";

function Profile({ onLogout }) {
  const getStoredProfile = () => {
    try {
      const session = JSON.parse(localStorage.getItem("medistock_admin_session") || "{}");
      const fallback = {
        name: session.name || "Admin User",
        email: session.email || "",
        phone: session.phone || "",
        role: session.role || session.department || "System Administrator",
        hospital: session.department || "MediStock Central Office",
      };

      return fallback;
    } catch (error) {
      return {
        name: "Admin User",
        email: "",
        phone: "",
        role: "System Administrator",
        hospital: "MediStock Central Office",
      };
    }
  };

  const [profile, setProfile] = useState(getStoredProfile);
  const [editing, setEditing] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    setProfile(getStoredProfile());
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    try {
      const storedAdmins = JSON.parse(localStorage.getItem("medistock_admin_accounts") || "[]");
      const currentSession = JSON.parse(localStorage.getItem("medistock_admin_session") || "{}");
      const accountIndex = storedAdmins.findIndex(
        (admin) => admin.email.toLowerCase() === (currentSession.email || profile.email).toLowerCase()
      );

      if (accountIndex >= 0) {
        const targetEmail = profile.email.trim();
        const emailTakenByAnotherUser = storedAdmins.some(
          (admin, index) =>
            index !== accountIndex &&
            admin.email.toLowerCase() === targetEmail.toLowerCase()
        );

        if (emailTakenByAnotherUser) {
          window.alert("This email is already used by another admin account.");
          return;
        }

        const updatedAdmin = {
          ...storedAdmins[accountIndex],
          name: profile.name.trim(),
          email: targetEmail,
          phone: profile.phone.trim(),
          department: profile.role.trim(),
        };

        storedAdmins[accountIndex] = updatedAdmin;
        localStorage.setItem("medistock_admin_accounts", JSON.stringify(storedAdmins));

        localStorage.setItem(
          "medistock_admin_session",
          JSON.stringify({
            email: targetEmail,
            name: profile.name.trim(),
            phone: profile.phone.trim(),
            role: profile.role.trim(),
            department: profile.role.trim(),
          })
        );
      } else {
        localStorage.setItem(
          "medistock_admin_session",
          JSON.stringify({
            email: profile.email.trim(),
            name: profile.name.trim(),
            phone: profile.phone.trim(),
            role: profile.role.trim(),
            department: profile.role.trim(),
          })
        );
      }
    } catch (error) {
      window.alert("Unable to save profile changes right now.");
      return;
    }

    setEditing(false);
    window.alert("Profile updated successfully.");
  };

  const handlePasswordChange = (event) => {
    event.preventDefault();

    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      window.alert("Please fill in all password fields.");
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      window.alert("New password must be at least 6 characters long.");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      window.alert("New passwords do not match.");
      return;
    }

    try {
      const storedAdmins = JSON.parse(localStorage.getItem("medistock_admin_accounts") || "[]");
      const session = JSON.parse(localStorage.getItem("medistock_admin_session") || "{}");
      const email = (session.email || profile.email || "").trim();
      const accountIndex = storedAdmins.findIndex((admin) => admin.email.toLowerCase() === email.toLowerCase());

      if (accountIndex === -1) {
        window.alert("No matching admin account was found.");
        return;
      }

      if (storedAdmins[accountIndex].password !== passwordForm.currentPassword) {
        window.alert("Current password is incorrect.");
        return;
      }

      storedAdmins[accountIndex].password = passwordForm.newPassword;
      localStorage.setItem("medistock_admin_accounts", JSON.stringify(storedAdmins));
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setShowPasswordForm(false);
      window.alert("Password changed successfully.");
    } catch (error) {
      window.alert("Unable to update the password right now.");
    }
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
          <div className="profile-action-row">
            <button
              className="secondary-btn profile-cancel-btn"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
            <button
              className="primary-btn profile-save-btn"
              onClick={handleSave}
            >
              ✓ Save Changes
            </button>
          </div>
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

        {showPasswordForm && (
          <form className="profile-form" onSubmit={handlePasswordChange} style={{ marginTop: "18px" }}>
            <div className="form-group">
              <label>Current Password</label>
              <input
                type="password"
                value={passwordForm.currentPassword}
                onChange={(event) =>
                  setPasswordForm((previous) => ({
                    ...previous,
                    currentPassword: event.target.value,
                  }))
                }
              />
            </div>

            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                value={passwordForm.newPassword}
                onChange={(event) =>
                  setPasswordForm((previous) => ({
                    ...previous,
                    newPassword: event.target.value,
                  }))
                }
              />
            </div>

            <div className="form-group">
              <label>Confirm New Password</label>
              <input
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(event) =>
                  setPasswordForm((previous) => ({
                    ...previous,
                    confirmPassword: event.target.value,
                  }))
                }
              />
            </div>

            <div className="profile-action-row" style={{ marginTop: "12px" }}>
              <button type="button" className="secondary-btn profile-cancel-btn" onClick={() => setShowPasswordForm(false)}>
                Cancel
              </button>
              <button type="submit" className="primary-btn profile-save-btn">
                Save Password
              </button>
            </div>
          </form>
        )}

        <div className="security-actions">

          <button
            className="secondary-btn"
            onClick={() => setShowPasswordForm((previous) => !previous)}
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
            onClick={() => {
              if (onLogout) {
                onLogout();
                return;
              }

              window.alert(
                "Logout functionality will be connected later."
              );
            }}
          >
            🚪 Logout
          </button>

        </div>

      </section>

    </div>
  );
}

export default Profile;