import React, { useState } from "react";
import "./HospitalVerification.css";

const initialRequests = [
  {
    id: 1,
    name: "City Hospital",
    registrationNo: "HSP-2026-001",
    contact: "Dr. Amit Sharma",
    email: "admin@cityhospital.com",
    phone: "+91 9876543210",
    city: "Mumbai",
    state: "Maharashtra",
    submitted: "13 Aug 2026",
    status: "Pending",
  },
  {
    id: 2,
    name: "Metro Care Hospital",
    registrationNo: "HSP-2026-002",
    contact: "Dr. Priya Mehta",
    email: "admin@metrocare.com",
    phone: "+91 9876501234",
    city: "Delhi",
    state: "Delhi",
    submitted: "12 Aug 2026",
    status: "Pending",
  },
  {
    id: 3,
    name: "Sunrise Medical Centre",
    registrationNo: "HSP-2026-003",
    contact: "Dr. Rahul Verma",
    email: "contact@sunrisemedical.com",
    phone: "+91 9820012345",
    city: "Pune",
    state: "Maharashtra",
    submitted: "11 Aug 2026",
    status: "Pending",
  },
];

export default function HospitalVerification() {
  const [requests, setRequests] = useState(initialRequests);
  const [selectedHospital, setSelectedHospital] = useState(null);

  const approveHospital = (id) => {
    setRequests((current) =>
      current.map((hospital) =>
        hospital.id === id
          ? { ...hospital, status: "Approved" }
          : hospital
      )
    );

    setSelectedHospital(null);
  };

  const rejectHospital = (id) => {
    setRequests((current) =>
      current.map((hospital) =>
        hospital.id === id
          ? { ...hospital, status: "Rejected" }
          : hospital
      )
    );

    setSelectedHospital(null);
  };

  const pendingCount = requests.filter(
    (hospital) => hospital.status === "Pending"
  ).length;

  return (
    <div className="verification-page">

      {/* HEADER */}
      <div className="verification-header">
        <div>
          <span className="verification-label">
            ADMIN PORTAL
          </span>

          <h1>Hospital Verification</h1>

          <p>
            Review and verify hospitals before they can access
            the MediStock network.
          </p>
        </div>

        <div className="verification-summary">
          <span>Pending Verification</span>
          <strong>{pendingCount}</strong>
        </div>
      </div>

      {/* INFORMATION BANNER */}
      <div className="verification-info">
        <div className="verification-info-icon">
          🛡️
        </div>

        <div>
          <strong>Hospital verification required</strong>
          <p>
            Review the hospital registration details and submitted
            documents before approving access to the platform.
          </p>
        </div>
      </div>

      {/* REQUESTS */}
      <div className="verification-card">

        <div className="verification-card-header">
          <div>
            <h2>Registration Requests</h2>
            <p>
              Hospitals waiting for administrator verification.
            </p>
          </div>

          <span className="verification-count">
            {pendingCount} Pending
          </span>
        </div>

        <div className="verification-list">

          {requests.map((hospital) => (
            <div
              className="verification-row"
              key={hospital.id}
            >

              <div className="verification-hospital-icon">
                🏥
              </div>

              <div className="verification-hospital-info">
                <strong>{hospital.name}</strong>

                <span>
                  Registration No: {hospital.registrationNo}
                </span>

                <small>
                  {hospital.city}, {hospital.state}
                </small>
              </div>

              <div className="verification-contact">
                <strong>{hospital.contact}</strong>
                <span>{hospital.email}</span>
              </div>

              <div className="verification-date">
                <span>Submitted</span>
                <strong>{hospital.submitted}</strong>
              </div>

              <div>
                <span
                  className={`verification-status ${hospital.status.toLowerCase()}`}
                >
                  {hospital.status}
                </span>
              </div>

              <button
                className="verification-view-btn"
                onClick={() =>
                  setSelectedHospital(hospital)
                }
              >
                Review
              </button>

            </div>
          ))}

        </div>
      </div>

      {/* REVIEW MODAL */}
      {selectedHospital && (
        <div
          className="verification-modal-overlay"
          onClick={() => setSelectedHospital(null)}
        >
          <div
            className="verification-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="verification-modal-header">
              <div>
                <span>HOSPITAL APPLICATION</span>
                <h2>{selectedHospital.name}</h2>
              </div>

              <button
                className="verification-close"
                onClick={() =>
                  setSelectedHospital(null)
                }
              >
                ×
              </button>
            </div>

            <div className="verification-details">

              <div className="detail-item">
                <span>Registration Number</span>
                <strong>
                  {selectedHospital.registrationNo}
                </strong>
              </div>

              <div className="detail-item">
                <span>Authorized Contact</span>
                <strong>
                  {selectedHospital.contact}
                </strong>
              </div>

              <div className="detail-item">
                <span>Email</span>
                <strong>
                  {selectedHospital.email}
                </strong>
              </div>

              <div className="detail-item">
                <span>Phone</span>
                <strong>
                  {selectedHospital.phone}
                </strong>
              </div>

              <div className="detail-item">
                <span>City</span>
                <strong>
                  {selectedHospital.city}
                </strong>
              </div>

              <div className="detail-item">
                <span>State</span>
                <strong>
                  {selectedHospital.state}
                </strong>
              </div>

            </div>

            {/* DOCUMENTS */}
            <div className="documents-section">

              <h3>Submitted Documents</h3>

              <div className="document-list">

                <div className="document-item">
                  <span>📄</span>
                  <div>
                    <strong>
                      Hospital Registration Certificate
                    </strong>
                    <small>Submitted</small>
                  </div>

                  <button>View</button>
                </div>

                <div className="document-item">
                  <span>📄</span>
                  <div>
                    <strong>
                      Hospital License
                    </strong>
                    <small>Submitted</small>
                  </div>

                  <button>View</button>
                </div>

                <div className="document-item">
                  <span>📄</span>
                  <div>
                    <strong>
                      GST Certificate
                    </strong>
                    <small>Submitted</small>
                  </div>

                  <button>View</button>
                </div>

                <div className="document-item">
                  <span>📄</span>
                  <div>
                    <strong>
                      Authorization Letter
                    </strong>
                    <small>Submitted</small>
                  </div>

                  <button>View</button>
                </div>

              </div>
            </div>

            {/* ACTIONS */}
            {selectedHospital.status === "Pending" && (
              <div className="verification-actions">

                <button
                  className="reject-btn"
                  onClick={() =>
                    rejectHospital(selectedHospital.id)
                  }
                >
                  ✕ Reject Hospital
                </button>

                <button
                  className="approve-btn"
                  onClick={() =>
                    approveHospital(selectedHospital.id)
                  }
                >
                  ✓ Approve & Verify
                </button>

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}