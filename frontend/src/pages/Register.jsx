import React, { useState } from "react";
import requirements from "../data/requirements";

function Requirements() {
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");
  const [status, setStatus] = useState("All");

  const filteredRequirements = requirements.filter((item) => {
    const matchesSearch =
      item.medicine
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      item.hospital
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesPriority =
      priority === "All" ||
      item.priority === priority;

    const matchesStatus =
      status === "All" ||
      item.status === status;

    return (
      matchesSearch &&
      matchesPriority &&
      matchesStatus
    );
  });

  const openRequirements = requirements.filter(
    (item) => item.status === "Open"
  ).length;

  const criticalRequirements = requirements.filter(
    (item) => item.priority === "Critical"
  ).length;

  const totalShortage = requirements.reduce(
    (total, item) => total + item.shortage,
    0
  );

  const handleTransfer = (item) => {
    alert(
      `Transfer suggestion for ${item.medicine}\n\n` +
      `From: Another hospital with excess stock\n` +
      `To: ${item.hospital}\n` +
      `Required: ${item.required}\n` +
      `Shortage: ${item.shortage}`
    );
  };

  return (
    <div className="requirements-page">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Hospital Requirements</h1>
          <p>
            Monitor medicine demands and shortages
            across hospitals.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() =>
            alert(
              "New medicine requirement form will open here."
            )
          }
        >
          + New Requirement
        </button>
      </div>

      {/* Summary */}
      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon">
            📋
          </div>

          <p>Total Requirements</p>

          <h2>
            {requirements.length}
          </h2>

          <span>
            Submitted requests
          </span>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">
            ⏳
          </div>

          <p>Open Requirements</p>

          <h2>
            {openRequirements}
          </h2>

          <span>
            Awaiting fulfillment
          </span>
        </div>

        <div className="stat-card danger">
          <div className="stat-icon">
            🔴
          </div>

          <p>Critical Requests</p>

          <h2>
            {criticalRequirements}
          </h2>

          <span>
            Immediate attention
          </span>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">
            📦
          </div>

          <p>Total Shortage</p>

          <h2>
            {totalShortage.toLocaleString()}
          </h2>

          <span>
            Units required
          </span>
        </div>

      </div>

      {/* Filters */}
      <div className="inventory-toolbar">

        <div className="search-box">
          🔍

          <input
            type="text"
            placeholder="Search medicine or hospital..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value)
          }
        >
          <option value="All">
            All Priorities
          </option>

          <option value="Critical">
            Critical
          </option>

          <option value="High">
            High
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="Low">
            Low
          </option>
        </select>

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option value="All">
            All Status
          </option>

          <option value="Open">
            Open
          </option>

          <option value="Fulfilled">
            Fulfilled
          </option>
        </select>

      </div>

      {/* Requirement Table */}
      <div className="table-container">

        <div className="table-header">
          <div>
            <h2>Medicine Requirements</h2>

            <p>
              {filteredRequirements.length}{" "}
              requirements found
            </p>
          </div>
        </div>

        {filteredRequirements.length > 0 ? (
          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Hospital</th>
                  <th>Required</th>
                  <th>Available</th>
                  <th>Shortage</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredRequirements.map(
                  (item) => (
                    <tr key={item.id}>

                      {/* Medicine */}
                      <td>
                        <div className="table-medicine">

                          <div className="small-medicine-icon">
                            💊
                          </div>

                          <div>
                            <strong>
                              {item.medicine}
                            </strong>

                            <span>
                              {item.category}
                            </span>
                          </div>

                        </div>
                      </td>

                      {/* Hospital */}
                      <td>
                        <div className="table-hospital">

                          <strong>
                            {item.hospital}
                          </strong>

                          <span>
                            {item.hospitalCode}
                          </span>

                        </div>
                      </td>

                      {/* Required */}
                      <td>
                        <strong>
                          {item.required}
                        </strong>
                      </td>

                      {/* Available */}
                      <td>
                        {item.available}
                      </td>

                      {/* Shortage */}
                      <td>
                        <strong className="stock-danger">
                          {item.shortage}
                        </strong>
                      </td>

                      {/* Priority */}
                      <td>
                        <span
                          className={`priority-badge ${item.priority.toLowerCase()}`}
                        >
                          {item.priority}
                        </span>
                      </td>

                      {/* Status */}
                      <td>
                        <span
                          className={`requirement-status ${item.status.toLowerCase()}`}
                        >
                          {item.status}
                        </span>
                      </td>

                      {/* Action */}
                      <td>

                        {item.status === "Open" ? (
                          <button
                            className="action-btn"
                            onClick={() =>
                              handleTransfer(item)
                            }
                          >
                            🔄 Find Stock
                          </button>
                        ) : (
                          <span className="fulfilled-text">
                            ✓ Fulfilled
                          </span>
                        )}

                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>
        ) : (
          <div className="empty-state large">

            <span>📋</span>

            <h3>
              No requirements found
            </h3>

            <p>
              Try changing your search or filters.
            </p>

          </div>
        )}

      </div>

    </div>
  );
}

export default Requirements;