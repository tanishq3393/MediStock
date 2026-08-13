import React, { useState } from "react";

export default function HospitalVerification({ setActivePage }) {
  const [hospitals, setHospitals] = useState([
    {
      id: 1,
      name: "City Hospital",
      registration: "HOSP-2026-001",
      contact: "Dr. Rahul Sharma",
      email: "admin@cityhospital.com",
      city: "Mumbai",
      state: "Maharashtra",
      submitted: "12 Aug 2026",
      status: "Pending",
    },
    {
      id: 2,
      name: "Apollo Medical Centre",
      registration: "HOSP-2026-002",
      contact: "Dr. Priya Mehta",
      email: "admin@apollomedical.com",
      city: "Delhi",
      state: "Delhi",
      submitted: "11 Aug 2026",
      status: "Pending",
    },
    {
      id: 3,
      name: "Green Valley Hospital",
      registration: "HOSP-2026-003",
      contact: "Dr. Arjun Patel",
      email: "admin@greenvalley.com",
      city: "Pune",
      state: "Maharashtra",
      submitted: "10 Aug 2026",
      status: "Pending",
    },
  ]);

  const [selectedHospital, setSelectedHospital] = useState(null);

  const handleApprove = (id) => {
    setHospitals((current) =>
      current.map((hospital) =>
        hospital.id === id
          ? { ...hospital, status: "Verified" }
          : hospital
      )
    );

    setSelectedHospital(null);
  };

  const handleReject = (id) => {
    setHospitals((current) =>
      current.map((hospital) =>
        hospital.id === id
          ? { ...hospital, status: "Rejected" }
          : hospital
      )
    );

    setSelectedHospital(null);
  };

  const handleSuspendReview = (id) => {
    setHospitals((current) =>
      current.map((hospital) =>
        hospital.id === id
          ? { ...hospital, status: "Suspended" }
          : hospital
      )
    );

    setSelectedHospital(null);
  };

  const pendingCount = hospitals.filter(
    (hospital) => hospital.status === "Pending"
  ).length;

  const verifiedCount = hospitals.filter(
    (hospital) => hospital.status === "Verified"
  ).length;

  const rejectedCount = hospitals.filter(
    (hospital) => hospital.status === "Rejected"
  ).length;

  const suspendedCount = hospitals.filter(
    (hospital) => hospital.status === "Suspended"
  ).length;

  return (
    <div
      style={{
        minHeight: "100%",
        background: "#f5f8fc",
        padding: "32px",
        boxSizing: "border-box",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "28px",
          gap: "20px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "13px",
              fontWeight: "700",
              color: "#2563eb",
              letterSpacing: "0.08em",
              marginBottom: "8px",
            }}
          >
            ADMIN PORTAL
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: "32px",
              color: "#0f2747",
            }}
          >
            Hospital Verification
          </h1>

          <p
            style={{
              margin: "8px 0 0",
              color: "#64748b",
              fontSize: "15px",
            }}
          >
            Review hospital registration details and verify submitted
            applications.
          </p>
        </div>

        <button
          onClick={() =>
            setActivePage && setActivePage("Hospitals")
          }
          style={{
            border: "1px solid #d8e2ef",
            background: "#ffffff",
            color: "#2563eb",
            borderRadius: "10px",
            padding: "11px 18px",
            fontWeight: "700",
            cursor: "pointer",
          }}
        >
          ← Hospitals
        </button>
      </div>


      {/* STAT CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "18px",
          marginBottom: "28px",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "22px",
          }}
        >
          <div
            style={{
              fontSize: "25px",
              marginBottom: "12px",
            }}
          >
            ⏳
          </div>

          <div
            style={{
              color: "#64748b",
              fontSize: "14px",
              marginBottom: "5px",
            }}
          >
            Pending Verification
          </div>

          <strong
            style={{
              fontSize: "28px",
              color: "#0f2747",
            }}
          >
            {pendingCount}
          </strong>
        </div>


        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "22px",
          }}
        >
          <div
            style={{
              fontSize: "25px",
              marginBottom: "12px",
            }}
          >
            ✅
          </div>

          <div
            style={{
              color: "#64748b",
              fontSize: "14px",
              marginBottom: "5px",
            }}
          >
            Verified Hospitals
          </div>

          <strong
            style={{
              fontSize: "28px",
              color: "#16a34a",
            }}
          >
            {verifiedCount}
          </strong>
        </div>


        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "22px",
          }}
        >
          <div
            style={{
              fontSize: "25px",
              marginBottom: "12px",
            }}
          >
            ❌
          </div>

          <div
            style={{
              color: "#64748b",
              fontSize: "14px",
              marginBottom: "5px",
            }}
          >
            Rejected Applications
          </div>

          <strong
            style={{
              fontSize: "28px",
              color: "#dc2626",
            }}
          >
            {rejectedCount}
          </strong>
        </div>

        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "22px",
          }}
        >
          <div
            style={{
              fontSize: "25px",
              marginBottom: "12px",
            }}
          >
            ⛔
          </div>

          <div
            style={{
              color: "#64748b",
              fontSize: "14px",
              marginBottom: "5px",
            }}
          >
            Suspended
          </div>

          <strong
            style={{
              fontSize: "28px",
              color: "#7c2d12",
            }}
          >
            {suspendedCount}
          </strong>
        </div>
      </div>


      {/* APPLICATIONS */}

      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "18px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "22px 24px",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "20px",
              color: "#0f2747",
            }}
          >
            Hospital Applications
          </h2>

          <p
            style={{
              margin: "6px 0 0",
              color: "#64748b",
              fontSize: "14px",
            }}
          >
            Review submitted hospital registrations before granting
            access to the MediStock network.
          </p>
        </div>


        {/* TABLE */}

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "850px",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#f8fafc",
                  textAlign: "left",
                }}
              >
                <th style={tableHeader}>Hospital</th>
                <th style={tableHeader}>Registration</th>
                <th style={tableHeader}>Contact</th>
                <th style={tableHeader}>Location</th>
                <th style={tableHeader}>Status</th>
                <th style={tableHeader}>Action</th>
              </tr>
            </thead>

            <tbody>
              {hospitals.map((hospital) => (
                <tr key={hospital.id}>
                  <td style={tableCell}>
                    <div
                      style={{
                        fontWeight: "700",
                        color: "#0f2747",
                      }}
                    >
                      {hospital.name}
                    </div>

                    <div
                      style={{
                        fontSize: "12px",
                        color: "#94a3b8",
                        marginTop: "4px",
                      }}
                    >
                      Submitted {hospital.submitted}
                    </div>
                  </td>

                  <td style={tableCell}>
                    {hospital.registration}
                  </td>

                  <td style={tableCell}>
                    <div>{hospital.contact}</div>

                    <div
                      style={{
                        color: "#64748b",
                        fontSize: "12px",
                        marginTop: "4px",
                      }}
                    >
                      {hospital.email}
                    </div>
                  </td>

                  <td style={tableCell}>
                    {hospital.city}, {hospital.state}
                  </td>

                  <td style={tableCell}>
                    <span
                      style={{
                        ...statusStyle(hospital.status),
                      }}
                    >
                      {hospital.status}
                    </span>
                  </td>

                  <td style={tableCell}>
                    <button
                      onClick={() =>
                        setSelectedHospital(hospital)
                      }
                      style={{
                        border: "1px solid #dbe5f0",
                        background: "#eff6ff",
                        color: "#2563eb",
                        borderRadius: "8px",
                        padding: "8px 13px",
                        fontWeight: "700",
                        cursor: "pointer",
                      }}
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>


      {/* REVIEW MODAL */}

      {selectedHospital && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            zIndex: 1000,
          }}
          onClick={() => setSelectedHospital(null)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "600px",
              background: "#ffffff",
              borderRadius: "20px",
              padding: "30px",
              boxSizing: "border-box",
              boxShadow: "0 25px 70px rgba(15,23,42,0.25)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "24px",
              }}
            >
              <div>
                <div
                  style={{
                    color: "#2563eb",
                    fontSize: "13px",
                    fontWeight: "700",
                    marginBottom: "6px",
                  }}
                >
                  VERIFICATION REVIEW
                </div>

                <h2
                  style={{
                    margin: 0,
                    color: "#0f2747",
                  }}
                >
                  {selectedHospital.name}
                </h2>
              </div>

              <button
                onClick={() => setSelectedHospital(null)}
                style={{
                  border: "none",
                  background: "#f1f5f9",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  fontSize: "18px",
                }}
              >
                ×
              </button>
            </div>


            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              <Info
                label="Registration Number"
                value={selectedHospital.registration}
              />

              <Info
                label="Contact Person"
                value={selectedHospital.contact}
              />

              <Info
                label="Email"
                value={selectedHospital.email}
              />

              <Info
                label="City"
                value={selectedHospital.city}
              />

              <Info
                label="State"
                value={selectedHospital.state}
              />

              <Info
                label="Submitted"
                value={selectedHospital.submitted}
              />
            </div>


            {/* DOCUMENTS */}

            <div
              style={{
                marginTop: "24px",
                padding: "18px",
                background: "#f8fafc",
                borderRadius: "12px",
              }}
            >
              <strong
                style={{
                  color: "#0f2747",
                }}
              >
                Required Documents
              </strong>

              <div
                style={{
                  display: "grid",
                  gap: "9px",
                  marginTop: "12px",
                  color: "#475569",
                  fontSize: "14px",
                }}
              >
                <div>📄 Hospital Registration Certificate</div>
                <div>📄 Hospital License</div>
                <div>📄 GST Certificate</div>
                <div>📄 Authorization Letter</div>
              </div>
            </div>


            {/* ACTIONS */}

            {selectedHospital.status === "Pending" && (
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  marginTop: "26px",
                }}
              >
                <button
                  onClick={() =>
                    handleReject(selectedHospital.id)
                  }
                  style={{
                    flex: 1,
                    height: "48px",
                    border: "1px solid #fecaca",
                    borderRadius: "10px",
                    background: "#fff1f2",
                    color: "#dc2626",
                    fontWeight: "700",
                    cursor: "pointer",
                  }}
                >
                  Reject Application
                </button>

                <button
                  onClick={() =>
                    handleApprove(selectedHospital.id)
                  }
                  style={{
                    flex: 1,
                    height: "48px",
                    border: "none",
                    borderRadius: "10px",
                    background: "#16a34a",
                    color: "#ffffff",
                    fontWeight: "700",
                    cursor: "pointer",
                  }}
                >
                  ✓ Verify Hospital
                </button>
              </div>
            )}

            {selectedHospital.status !== "Pending" && (
              <div
                style={{
                  marginTop: "24px",
                  display: "grid",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    padding: "14px",
                    borderRadius: "10px",
                    background:
                      selectedHospital.status === "Verified"
                        ? "#f0fdf4"
                        : "#fef2f2",
                    color:
                      selectedHospital.status === "Verified"
                        ? "#15803d"
                        : "#dc2626",
                    fontWeight: "700",
                    textAlign: "center",
                  }}
                >
                  This application has already been{" "}
                  {selectedHospital.status.toLowerCase()}.
                </div>

                <button
                  onClick={() =>
                    handleSuspendReview(selectedHospital.id)
                  }
                  style={{
                    height: "48px",
                    border: "1px solid #dbe5f0",
                    borderRadius: "10px",
                    background: "#f8fafc",
                    color: "#0f2747",
                    fontWeight: "700",
                    cursor: "pointer",
                  }}
                >
                  Suspend
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}


/* =========================================================
   SMALL COMPONENTS
   ========================================================= */

function Info({ label, value }) {
  return (
    <div>
      <div
        style={{
          color: "#94a3b8",
          fontSize: "12px",
          fontWeight: "700",
          marginBottom: "5px",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>

      <div
        style={{
          color: "#0f2747",
          fontSize: "14px",
          fontWeight: "600",
        }}
      >
        {value}
      </div>
    </div>
  );
}


/* =========================================================
   STYLES
   ========================================================= */

const tableHeader = {
  padding: "15px 18px",
  color: "#64748b",
  fontSize: "12px",
  fontWeight: "700",
  textTransform: "uppercase",
  borderBottom: "1px solid #e2e8f0",
};

const tableCell = {
  padding: "18px",
  borderBottom: "1px solid #eef2f7",
  color: "#334155",
  fontSize: "14px",
};

function statusStyle(status) {
  if (status === "Verified") {
    return {
      display: "inline-flex",
      padding: "6px 10px",
      borderRadius: "999px",
      background: "#dcfce7",
      color: "#15803d",
      fontSize: "12px",
      fontWeight: "700",
    };
  }

  if (status === "Rejected") {
    return {
      display: "inline-flex",
      padding: "6px 10px",
      borderRadius: "999px",
      background: "#fee2e2",
      color: "#dc2626",
      fontSize: "12px",
      fontWeight: "700",
    };
  }

  if (status === "Suspended") {
    return {
      display: "inline-flex",
      padding: "6px 10px",
      borderRadius: "999px",
      background: "#ffedd5",
      color: "#9a4d00",
      fontSize: "12px",
      fontWeight: "700",
    };
  }

  return {
    display: "inline-flex",
    padding: "6px 10px",
    borderRadius: "999px",
    background: "#fef3c7",
    color: "#b45309",
    fontSize: "12px",
    fontWeight: "700",
  };
}