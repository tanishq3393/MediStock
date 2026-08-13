import React, { useState } from "react";
import hospitals from "../data/hospitals";

function Hospitals() {
  const [search, setSearch] = useState("");

  const filteredHospitals = hospitals.filter((hospital) =>
    `${hospital.name} ${hospital.location} ${hospital.district}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeHospitals = hospitals.filter(
    (hospital) => hospital.status === "Active"
  ).length;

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
          onClick={() =>
            alert("Add Hospital form will open here.")
          }
        >
          + Add Hospital
        </button>
      </div>

      {/* Summary */}
      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon">🏥</div>
          <p>Total Hospitals</p>
          <h2>{hospitals.length}</h2>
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
            {hospitals.reduce(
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
                  onClick={() =>
                    alert(
                      `${hospital.name}\n\nLocation: ${hospital.location}\nContact: ${hospital.contact}\nEmail: ${hospital.email}`
                    )
                  }
                >
                  View Details
                </button>

                <button
                  className="secondary-btn"
                  onClick={() =>
                    alert(
                      `Viewing inventory of ${hospital.name}`
                    )
                  }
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