import React, { useState } from "react";
import transfers from "../data/transfers";

function Transfers() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [transferList, setTransferList] = useState(transfers);

  const filteredTransfers = transferList.filter((transfer) => {
    const matchesSearch =
      `${transfer.medicine} ${transfer.fromHospital} ${transfer.toHospital}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      status === "All" ||
      transfer.status === status;

    return matchesSearch && matchesStatus;
  });

  const pending = transferList.filter(
    (item) => item.status === "Pending"
  ).length;

  const approved = transferList.filter(
    (item) => item.status === "Approved"
  ).length;

  const inTransit = transferList.filter(
    (item) => item.status === "In Transit"
  ).length;

  const completed = transferList.filter(
    (item) => item.status === "Completed"
  ).length;

  const handleApprove = (transfer) => {
    setTransferList((current) =>
      current.map((item) =>
        item.id === transfer.id
          ? { ...item, status: "Approved" }
          : item
      )
    );
  };

  const handleReject = (transfer) => {
    const confirmReject = window.confirm(
      `Reject transfer of ${transfer.medicine}?`
    );

    if (confirmReject) {
      setTransferList((current) =>
        current.map((item) =>
          item.id === transfer.id
            ? { ...item, status: "Rejected" }
            : item
        )
      );
    }
  };

  const handleCreateTransfer = () => {
    alert(
      "Create Transfer form will open here."
    );
  };

  return (
    <div className="transfers-page">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Medicine Transfers</h1>

          <p>
            Manage medicine redistribution between
            hospitals.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={handleCreateTransfer}
        >
          + New Transfer
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">

        <div className="stat-card warning">
          <div className="stat-icon">
            ⏳
          </div>

          <p>Pending</p>

          <h2>{pending}</h2>

          <span>Awaiting approval</span>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">
            ✓
          </div>

          <p>Approved</p>

          <h2>{approved}</h2>

          <span>Ready for dispatch</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            🚚
          </div>

          <p>In Transit</p>

          <h2>{inTransit}</h2>

          <span>Currently moving</span>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">
            ✓
          </div>

          <p>Completed</p>

          <h2>{completed}</h2>

          <span>Successfully delivered</span>
        </div>

      </div>

      {/* Smart Transfer Suggestion */}
      <section className="transfer-suggestion">

        <div className="suggestion-icon">
          💡
        </div>

        <div className="suggestion-content">

          <span className="suggestion-label">
            SMART TRANSFER SUGGESTION
          </span>

          <h2>
            Excess stock can reduce a hospital
            shortage
          </h2>

          <p>
            Community Health Center has excess
            ORS Powder while Rural Hospital has
            an active requirement.
          </p>

        </div>

        <button
          className="suggestion-btn"
          onClick={() =>
            alert(
              "Recommended transfer:\n\n200 ORS Powder\nCommunity Health Center → Rural Hospital"
            )
          }
        >
          View Recommendation →
        </button>

      </section>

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
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option value="All">
            All Status
          </option>

          <option value="Pending">
            Pending
          </option>

          <option value="Approved">
            Approved
          </option>

          <option value="In Transit">
            In Transit
          </option>

          <option value="Completed">
            Completed
          </option>

          <option value="Rejected">
            Rejected
          </option>
        </select>

      </div>

      {/* Transfer List */}
      <div className="table-container">

        <div className="table-header">

          <div>
            <h2>Transfer Requests</h2>

            <p>
              {filteredTransfers.length} transfers
              found
            </p>
          </div>

        </div>

        {filteredTransfers.length > 0 ? (
          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Quantity</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredTransfers.map(
                  (transfer) => (
                    <tr key={transfer.id}>

                      {/* Medicine */}
                      <td>
                        <div className="table-medicine">

                          <div className="small-medicine-icon">
                            💊
                          </div>

                          <div>
                            <strong>
                              {transfer.medicine}
                            </strong>

                            <span>
                              Expiry:{" "}
                              {transfer.expiry}
                            </span>
                          </div>

                        </div>
                      </td>

                      {/* From */}
                      <td>
                        <div className="table-hospital">

                          <strong>
                            {transfer.fromHospital}
                          </strong>

                          <span>
                            {transfer.fromCode}
                          </span>

                        </div>
                      </td>

                      {/* To */}
                      <td>
                        <div className="table-hospital">

                          <strong>
                            {transfer.toHospital}
                          </strong>

                          <span>
                            {transfer.toCode}
                          </span>

                        </div>
                      </td>

                      {/* Quantity */}
                      <td>
                        <strong>
                          {transfer.quantity}
                        </strong>{" "}
                        {transfer.unit}
                      </td>

                      {/* Priority */}
                      <td>
                        <span
                          className={`priority-badge ${transfer.priority.toLowerCase()}`}
                        >
                          {transfer.priority}
                        </span>
                      </td>

                      {/* Status */}
                      <td>
                        <span
                          className={`transfer-status ${transfer.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {transfer.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td>

                        {transfer.status ===
                          "Pending" ? (
                          <div className="action-buttons">

                            <button
                              className="approve-btn"
                              onClick={() =>
                                handleApprove(
                                  transfer
                                )
                              }
                            >
                              ✓
                            </button>

                            <button
                              className="reject-btn"
                              onClick={() =>
                                handleReject(
                                  transfer
                                )
                              }
                            >
                              ×
                            </button>

                          </div>
                        ) : (
                          <button
                            className="view-btn"
                            onClick={() =>
                              alert(
                                `Transfer Status: ${transfer.status}`
                              )
                            }
                          >
                            View
                          </button>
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

            <span>🔄</span>

            <h3>
              No transfers found
            </h3>

            <p>
              Try changing your search or status
              filter.
            </p>

          </div>
        )}

      </div>

    </div>
  );
}

export default Transfers;