import React, { useState } from "react";
import hospitals from "../data/hospitals";

const initialFormData = {
  name: "",
  code: "",
  type: "Government Hospital",
  location: "",
  district: "",
  state: "",
  contact: "",
  email: "",
  totalMedicines: 0,
  status: "Active",
  inventory: [],
};

function Hospitals() {
  const [search, setSearch] = useState("");
  const [hospitalList, setHospitalList] = useState(hospitals);
  const [showForm, setShowForm] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [selectedInventoryHospital, setSelectedInventoryHospital] = useState(null);
  const [formData, setFormData] = useState(initialFormData);

  const filteredHospitals = hospitalList.filter((hospital) =>
    `${hospital.name} ${hospital.location} ${hospital.district}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeHospitals = hospitalList.filter(
    (hospital) => hospital.status === "Active"
  ).length;

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "totalMedicines" ? Number(value) || 0 : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name || !formData.location || !formData.email) {
      alert("Please fill in the hospital name, location, and email.");
      return;
    }

    const newHospital = {
      ...formData,
      id: Date.now(),
      inventory: formData.inventory.length
        ? formData.inventory
        : [{ name: "General Medicines", stock: 0, minimumStock: 0 }],
    };

    setHospitalList((prev) => [newHospital, ...prev]);
    setFormData(initialFormData);
    setShowForm(false);
  };

  return (
    <div className="hospitals-page">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Hospitals</h1>
          <p>
            Manage hospitals connected to the MediStock network.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setShowForm(true)}
        >
          + Add Hospital
        </button>
      </div>

      {showForm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            zIndex: 1000,
          }}
          onClick={() => setShowForm(false)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "720px",
              background: "#fff",
              borderRadius: "18px",
              boxShadow: "0 20px 45px rgba(15, 23, 42, 0.18)",
              padding: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "20px",
              }}
            >
              <div>
                <h2 style={{ margin: 0, color: "#0f172a" }}>Add New Hospital</h2>
                <p style={{ margin: "6px 0 0", color: "#475569" }}>
                  Register a hospital to the MediStock network.
                </p>
              </div>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setShowForm(false)}
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "16px",
                }}
              >
                <label style={{ display: "grid", gap: "8px" }}>
                  <span>Hospital Name</span>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="City Hospital"
                    required
                  />
                </label>

                <label style={{ display: "grid", gap: "8px" }}>
                  <span>Hospital Code</span>
                  <input
                    name="code"
                    value={formData.code}
                    onChange={handleInputChange}
                    placeholder="HSP-010"
                  />
                </label>

                <label style={{ display: "grid", gap: "8px" }}>
                  <span>Hospital Type</span>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                  >
                    <option>Government Hospital</option>
                    <option>Private Hospital</option>
                    <option>Health Center</option>
                    <option>Clinic</option>
                  </select>
                </label>

                <label style={{ display: "grid", gap: "8px" }}>
                  <span>Location</span>
                  <input
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Mumbai"
                    required
                  />
                </label>

                <label style={{ display: "grid", gap: "8px" }}>
                  <span>District</span>
                  <input
                    name="district"
                    value={formData.district}
                    onChange={handleInputChange}
                    placeholder="Mumbai"
                  />
                </label>

                <label style={{ display: "grid", gap: "8px" }}>
                  <span>State</span>
                  <input
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    placeholder="Maharashtra"
                  />
                </label>

                <label style={{ display: "grid", gap: "8px" }}>
                  <span>Contact</span>
                  <input
                    name="contact"
                    value={formData.contact}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43215"
                  />
                </label>

                <label style={{ display: "grid", gap: "8px" }}>
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="hospital@example.com"
                    required
                  />
                </label>

                <label style={{ display: "grid", gap: "8px" }}>
                  <span>Total Medicines</span>
                  <input
                    type="number"
                    name="totalMedicines"
                    value={formData.totalMedicines}
                    onChange={handleInputChange}
                    min="0"
                  />
                </label>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "12px",
                  marginTop: "24px",
                }}
              >
                <button type="button" className="secondary-btn" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="primary-btn">
                  Save Hospital
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedHospital && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            zIndex: 1100,
          }}
          onClick={() => setSelectedHospital(null)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "680px",
              background: "#fff",
              borderRadius: "18px",
              boxShadow: "0 20px 45px rgba(15, 23, 42, 0.18)",
              padding: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              <div>
                <div style={{ fontSize: "34px", marginBottom: "10px" }}>🏥</div>
                <h2 style={{ margin: 0, color: "#0f172a" }}>{selectedHospital.name}</h2>
                <p style={{ margin: "6px 0 0", color: "#475569" }}>{selectedHospital.type}</p>
              </div>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setSelectedHospital(null)}
              >
                Close
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "12px 16px",
              }}
            >
              <div><strong>Code:</strong> {selectedHospital.code || "-"}</div>
              <div><strong>Status:</strong> {selectedHospital.status || "-"}</div>
              <div><strong>Location:</strong> {selectedHospital.location || "-"}</div>
              <div><strong>District:</strong> {selectedHospital.district || "-"}</div>
              <div><strong>State:</strong> {selectedHospital.state || "-"}</div>
              <div><strong>Contact:</strong> {selectedHospital.contact || "-"}</div>
              <div><strong>Email:</strong> {selectedHospital.email || "-"}</div>
              <div><strong>Total Medicines:</strong> {selectedHospital.totalMedicines ?? 0}</div>
            </div>

            <div style={{ marginTop: "20px" }}>
              <h4 style={{ margin: "0 0 10px", color: "#0f172a" }}>Inventory Preview</h4>
              {selectedHospital.inventory && selectedHospital.inventory.length > 0 ? (
                <ul style={{ margin: 0, paddingLeft: "18px", color: "#334155" }}>
                  {selectedHospital.inventory.slice(0, 5).map((item, index) => (
                    <li key={`${selectedHospital.id}-${index}`}>
                      {item.name} — Stock: {item.stock}, Minimum: {item.minimumStock}
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ margin: 0, color: "#64748b" }}>No inventory recorded yet.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {selectedInventoryHospital && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            zIndex: 1200,
          }}
          onClick={() => setSelectedInventoryHospital(null)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "700px",
              background: "#fff",
              borderRadius: "18px",
              boxShadow: "0 20px 45px rgba(15, 23, 42, 0.18)",
              padding: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                marginBottom: "18px",
              }}
            >
              <div>
                <h2 style={{ margin: 0, color: "#0f172a" }}>{selectedInventoryHospital.name}</h2>
                <p style={{ margin: "6px 0 0", color: "#475569" }}>Hospital Inventory</p>
              </div>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setSelectedInventoryHospital(null)}
              >
                Close
              </button>
            </div>

            {selectedInventoryHospital.inventory && selectedInventoryHospital.inventory.length > 0 ? (
              <div style={{ display: "grid", gap: "12px" }}>
                {selectedInventoryHospital.inventory.map((medicine, index) => (
                  <div
                    key={`${selectedInventoryHospital.id}-${index}`}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      padding: "12px 14px",
                    }}
                  >
                    <div>
                      <strong style={{ display: "block", color: "#0f172a" }}>{medicine.name}</strong>
                      <small style={{ color: "#64748b" }}>Minimum stock: {medicine.minimumStock}</small>
                    </div>
                    <span
                      style={{
                        background: medicine.stock <= medicine.minimumStock ? "#fee2e2" : "#dcfce7",
                        color: medicine.stock <= medicine.minimumStock ? "#b91c1c" : "#166534",
                        borderRadius: "999px",
                        padding: "6px 10px",
                        fontWeight: 700,
                      }}
                    >
                      Stock: {medicine.stock}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ margin: 0, color: "#64748b" }}>No inventory items recorded for this hospital.</p>
            )}
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon">🏥</div>
          <p>Total Hospitals</p>
          <h2>{hospitalList.length}</h2>
          <span>Registered hospitals</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✓</div>
          <p>Active Hospitals</p>
          <h2>{activeHospitals}</h2>
          <span>Currently connected</span>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">💊</div>
          <p>Total Medicines</p>
          <h2>
            {hospitalList.reduce(
              (total, hospital) =>
                total + hospital.totalMedicines,
              0
            )}
          </h2>
          <span>Across hospitals</span>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">🔄</div>
          <p>Network Status</p>
          <h2>Online</h2>
          <span>All systems operational</span>
        </div>

      </div>

      {/* Search */}
      <div className="inventory-toolbar">

        <div className="search-box">
          🔍
          <input
            type="text"
            placeholder="Search hospital, city or district..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

      </div>

      {/* Hospital Grid */}
      {filteredHospitals.length > 0 ? (
        <div className="hospital-grid">

          {filteredHospitals.map((hospital) => (
            <div
              className="hospital-card"
              key={hospital.id}
            >

              {/* Card Header */}
              <div className="hospital-card-header">

                <div className="hospital-icon">
                  🏥
                </div>

                <span
                  className={`hospital-status ${
                    hospital.status.toLowerCase()
                  }`}
                >
                  ● {hospital.status}
                </span>

              </div>

              {/* Hospital Info */}
              <div className="hospital-card-content">

                <h2>{hospital.name}</h2>

                <p className="hospital-type">
                  {hospital.type}
                </p>

                <div className="hospital-info-row">
                  <span>📍 Location</span>
                  <strong>
                    {hospital.location}
                  </strong>
                </div>

                <div className="hospital-info-row">
                  <span>🏷️ Hospital Code</span>
                  <strong>
                    {hospital.code}
                  </strong>
                </div>

                <div className="hospital-info-row">
                  <span>💊 Medicines</span>
                  <strong>
                    {hospital.totalMedicines}
                  </strong>
                </div>

                <div className="hospital-info-row">
                  <span>📞 Contact</span>
                  <strong>
                    {hospital.contact}
                  </strong>
                </div>

              </div>

              {/* Inventory Preview */}
              <div className="hospital-inventory">

                <h4>Inventory Preview</h4>

                {hospital.inventory
                  ?.slice(0, 2)
                  .map((medicine, index) => {

                    const lowStock =
                      medicine.stock <=
                      medicine.minimumStock;

                    return (
                      <div
                        className="hospital-medicine-row"
                        key={index}
                      >

                        <div>
                          <span>
                            💊 {medicine.name}
                          </span>

                          <small>
                            Minimum:{" "}
                            {medicine.minimumStock}
                          </small>
                        </div>

                        <strong
                          className={
                            lowStock
                              ? "stock-danger"
                              : "stock-normal"
                          }
                        >
                          {medicine.stock}
                        </strong>

                      </div>
                    );
                  })}

              </div>

              {/* Actions */}
              <div className="hospital-card-actions">

                <button
                  className="view-btn"
                  onClick={() => setSelectedHospital(hospital)}
                >
                  View Details
                </button>

                <button
                  className="secondary-btn"
                  onClick={() => setSelectedInventoryHospital(hospital)}
                >
                  View Inventory
                </button>

              </div>

            </div>
          ))}

        </div>
      ) : (
        <div className="empty-state large">
          <span>🏥</span>
          <h3>No hospitals found</h3>
          <p>
            Try searching with a different hospital
            name or location.
          </p>
        </div>
      )}

    </div>
  );
}

export default Hospitals;