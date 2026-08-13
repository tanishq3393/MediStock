import React, { useState } from "react";

const initialRequests = [
  {
    id: "REQ-1001",
    medicine: "Insulin Injection",
    quantity: 20,
    hospital: "District Hospital",
    requestedBy: "City Hospital",
    date: "12 Aug 2026",
    status: "Pending",
  },
  {
    id: "REQ-1002",
    medicine: "Amoxicillin 250mg",
    quantity: 40,
    hospital: "General Hospital",
    requestedBy: "City Hospital",
    date: "11 Aug 2026",
    status: "Approved",
  },
  {
    id: "REQ-1003",
    medicine: "Vitamin B Complex",
    quantity: 50,
    hospital: "Rural Hospital",
    requestedBy: "City Hospital",
    date: "10 Aug 2026",
    status: "Completed",
  },
];

function Orders({ setActivePage }) {
  const [requests, setRequests] =
    useState(initialRequests);

  const [activeFilter, setActiveFilter] =
    useState("All");

  const filteredRequests =
    activeFilter === "All"
      ? requests
      : requests.filter(
          (request) =>
            request.status === activeFilter
        );

  const cancelRequest = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this request?"
    );

    if (!confirmed) return;

    setRequests((current) =>
      current.filter(
        (request) => request.id !== id
      )
    );
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Approved":
        return "approved";

      case "Completed":
        return "completed";

      case "Rejected":
        return "rejected";

      default:
        return "pending";
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="welcome-section">
        <div>
          <p className="welcome-small">
            MEDICINE REQUESTS
          </p>

          <h1>My Requests</h1>

          <p className="welcome-description">
            Track medicine requests and hospital
            transfer orders.
          </p>
        </div>

        <button
          className="add-medicine-btn"
          onClick={() =>
            setActivePage?.("Search Medicines")
          }
        >
          + Request Medicine
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">
              📋
            </div>
          </div>

          <p className="stat-title">
            Total Requests
          </p>

          <h2>{requests.length}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">
              ⏳
            </div>
          </div>

          <p className="stat-title">
            Pending
          </p>

          <h2>
            {
              requests.filter(
                (item) =>
                  item.status === "Pending"
              ).length
            }
          </h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">
              ✅
            </div>
          </div>

          <p className="stat-title">
            Approved
          </p>

          <h2>
            {
              requests.filter(
                (item) =>
                  item.status === "Approved"
              ).length
            }
          </h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">
              📦
            </div>
          </div>

          <p className="stat-title">
            Completed
          </p>

          <h2>
            {
              requests.filter(
                (item) =>
                  item.status === "Completed"
              ).length
            }
          </h2>
        </div>
      </div>

      {/* Requests */}
      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Medicine Requests</h2>

            <p>
              View and manage your medicine requests.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="request-filters">
          {[
            "All",
            "Pending",
            "Approved",
            "Completed",
            "Rejected",
          ].map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter
                  ? "request-filter active"
                  : "request-filter"
              }
              onClick={() =>
                setActiveFilter(filter)
              }
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Request List */}
        <div className="request-list">
          {filteredRequests.length > 0 ? (
            filteredRequests.map(
              (request) => (
                <div
                  className="request-row"
                  key={request.id}
                >
                  {/* Medicine */}
                  <div className="request-medicine">
                    <div className="request-icon">
                      💊
                    </div>

                    <div>
                      <strong>
                        {request.medicine}
                      </strong>

                      <small>
                        Request ID:{" "}
                        {request.id}
                      </small>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="request-info">
                    <span>Quantity</span>
                    <strong>
                      {request.quantity} units
                    </strong>
                  </div>

                  {/* Hospital */}
                  <div className="request-info">
                    <span>From Hospital</span>
                    <strong>
                      🏥 {request.hospital}
                    </strong>
                  </div>

                  {/* Date */}
                  <div className="request-info">
                    <span>Requested</span>
                    <strong>
                      {request.date}
                    </strong>
                  </div>

                  {/* Status */}
                  <div className="request-status-area">
                    <span
                      className={`transfer-status ${getStatusClass(
                        request.status
                      )}`}
                    >
                      {request.status}
                    </span>

                    {request.status ===
                      "Pending" && (
                      <button
                        className="cancel-request-btn"
                        onClick={() =>
                          cancelRequest(
                            request.id
                          )
                        }
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              )
            )
          ) : (
            <div className="page-placeholder">
              <div className="placeholder-icon">
                📋
              </div>

              <h2>
                No requests found
              </h2>

              <p>
                There are no requests with this
                status.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Transfer information */}
      <div className="dashboard-card transfer-info-banner">
        <div className="transfer-banner-icon">
          🔄
        </div>

        <div>
          <h3>
            Need medicine urgently?
          </h3>

          <p>
            Our transfer system can help identify
            hospitals with excess medicine stock.
          </p>
        </div>

        <button
          className="view-btn"
          onClick={() =>
            setActivePage?.(
              "Transfer Requests"
            )
          }
        >
          Find Medicine →
        </button>
      </div>
    </div>
  );
}

export default Orders;