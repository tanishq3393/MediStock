import React, { useMemo, useState } from "react";

const initialRequirements = [
  {
    id: 1,
    medicine: "Paracetamol 500mg",
    category: "Tablet",
    required: 500,
    available: 300,
    shortage: 200,
    priority: "High",
    hospital: "District Hospital",
    status: "Open",
  },
  {
    id: 2,
    medicine: "Insulin Injection",
    category: "Injection",
    required: 100,
    available: 42,
    shortage: 58,
    priority: "Critical",
    hospital: "City Hospital",
    status: "Open",
  },
  {
    id: 3,
    medicine: "Amoxicillin 250mg",
    category: "Capsule",
    required: 200,
    available: 85,
    shortage: 115,
    priority: "High",
    hospital: "General Hospital",
    status: "Open",
  },
  {
    id: 4,
    medicine: "Vitamin B Complex",
    category: "Tablet",
    required: 150,
    available: 100,
    shortage: 50,
    priority: "Medium",
    hospital: "Rural Hospital",
    status: "Open",
  },
  {
    id: 5,
    medicine: "Cough Syrup",
    category: "Syrup",
    required: 150,
    available: 145,
    shortage: 5,
    priority: "Low",
    hospital: "Community Health Center",
    status: "Fulfilled",
  },
];

function Requirements({ setActivePage }) {
  const [requirements, setRequirements] = useState(
    initialRequirements
  );

  const [search, setSearch] = useState("");

  const [priorityFilter, setPriorityFilter] =
    useState("All");

  const [showForm, setShowForm] = useState(false);

  const [newRequirement, setNewRequirement] =
    useState({
      medicine: "",
      category: "Tablet",
      required: "",
      available: "",
      priority: "Medium",
      hospital: "City Hospital",
    });

  const filteredRequirements = useMemo(() => {
    return requirements.filter((item) => {
      const matchesSearch =
        `${item.medicine} ${item.hospital} ${item.category}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesPriority =
        priorityFilter === "All" ||
        item.priority === priorityFilter;

      return (
        matchesSearch && matchesPriority
      );
    });
  }, [
    requirements,
    search,
    priorityFilter,
  ]);

  const totalShortage = requirements.reduce(
    (sum, item) => sum + item.shortage,
    0
  );

  const criticalCount = requirements.filter(
    (item) => item.priority === "Critical"
  ).length;

  const openCount = requirements.filter(
    (item) => item.status === "Open"
  ).length;

  const handleInputChange = (e) => {
    setNewRequirement({
      ...newRequirement,
      [e.target.name]: e.target.value,
    });
  };

  const addRequirement = (e) => {
    e.preventDefault();

    if (
      !newRequirement.medicine ||
      !newRequirement.required ||
      !newRequirement.available
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const required = Number(
      newRequirement.required
    );

    const available = Number(
      newRequirement.available
    );

    const shortage = Math.max(
      required - available,
      0
    );

    const newItem = {
      id: Date.now(),
      medicine: newRequirement.medicine,
      category: newRequirement.category,
      required,
      available,
      shortage,
      priority: newRequirement.priority,
      hospital: newRequirement.hospital,
      status:
        shortage === 0
          ? "Fulfilled"
          : "Open",
    };

    setRequirements([
      newItem,
      ...requirements,
    ]);

    setNewRequirement({
      medicine: "",
      category: "Tablet",
      required: "",
      available: "",
      priority: "Medium",
      hospital: "City Hospital",
    });

    setShowForm(false);
  };

  const updateRequirementStatus = (
    id,
    status
  ) => {
    setRequirements((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, status }
          : item
      )
    );
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case "Critical":
        return "critical";

      case "High":
        return "high";

      case "Medium":
        return "medium";

      default:
        return "low";
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="welcome-section">
        <div>
          <p className="welcome-small">
            HOSPITAL REQUIREMENTS
          </p>

          <h1>Medicine Requirements</h1>

          <p className="welcome-description">
            Track medicine demand and identify
            shortages across hospitals.
          </p>
        </div>

        <button
          className="add-medicine-btn"
          onClick={() =>
            setShowForm(!showForm)
          }
        >
          + Add Requirement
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
            Total Requirements
          </p>

          <h2>{requirements.length}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">
              📉
            </div>
          </div>

          <p className="stat-title">
            Total Shortage
          </p>

          <h2>{totalShortage}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">
              🔴
            </div>
          </div>

          <p className="stat-title">
            Critical
          </p>

          <h2>{criticalCount}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">
              ⏳
            </div>
          </div>

          <p className="stat-title">
            Open Requests
          </p>

          <h2>{openCount}</h2>
        </div>
      </div>

      {/* Add Requirement Form */}
      {showForm && (
        <div className="dashboard-card inventory-form-card">
          <div className="card-header">
            <div>
              <h2>
                Add Medicine Requirement
              </h2>

              <p>
                Enter the medicine quantity required
                by a hospital.
              </p>
            </div>

            <button
              className="view-btn"
              onClick={() =>
                setShowForm(false)
              }
            >
              Close ✕
            </button>
          </div>

          <form
            className="medicine-form"
            onSubmit={addRequirement}
          >
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Medicine *
                </label>

                <input
                  type="text"
                  name="medicine"
                  placeholder="e.g. Paracetamol 500mg"
                  value={
                    newRequirement.medicine
                  }
                  onChange={
                    handleInputChange
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Category
                </label>

                <select
                  name="category"
                  value={
                    newRequirement.category
                  }
                  onChange={
                    handleInputChange
                  }
                >
                  <option>
                    Tablet
                  </option>

                  <option>
                    Capsule
                  </option>

                  <option>
                    Injection
                  </option>

                  <option>
                    Syrup
                  </option>

                  <option>
                    Drops
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label>
                  Required Quantity *
                </label>

                <input
                  type="number"
                  name="required"
                  min="0"
                  placeholder="Required quantity"
                  value={
                    newRequirement.required
                  }
                  onChange={
                    handleInputChange
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Available Quantity *
                </label>

                <input
                  type="number"
                  name="available"
                  min="0"
                  placeholder="Available quantity"
                  value={
                    newRequirement.available
                  }
                  onChange={
                    handleInputChange
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Priority
                </label>

                <select
                  name="priority"
                  value={
                    newRequirement.priority
                  }
                  onChange={
                    handleInputChange
                  }
                >
                  <option>
                    Critical
                  </option>

                  <option>
                    High
                  </option>

                  <option>
                    Medium
                  </option>

                  <option>
                    Low
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label>
                  Hospital
                </label>

                <select
                  name="hospital"
                  value={
                    newRequirement.hospital
                  }
                  onChange={
                    handleInputChange
                  }
                >
                  <option>
                    City Hospital
                  </option>

                  <option>
                    District Hospital
                  </option>

                  <option>
                    General Hospital
                  </option>

                  <option>
                    Rural Hospital
                  </option>

                  <option>
                    Community Health Center
                  </option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() =>
                  setShowForm(false)
                }
              >
                Cancel
              </button>

              <button
                type="submit"
                className="save-medicine-btn"
              >
                Save Requirement
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and Filters */}
      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>
              Hospital Medicine Requirements
            </h2>

            <p>
              Find medicines that hospitals need.
            </p>
          </div>
        </div>

        <div className="hospital-controls">
          <div className="hospital-search">
            🔍

            <input
              type="text"
              placeholder="Search medicine or hospital..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            {search && (
              <button
                onClick={() =>
                  setSearch("")
                }
              >
                ✕
              </button>
            )}
          </div>

          <div className="request-filters">
            {[
              "All",
              "Critical",
              "High",
              "Medium",
              "Low",
            ].map((priority) => (
              <button
                key={priority}
                className={
                  priorityFilter ===
                  priority
                    ? "request-filter active"
                    : "request-filter"
                }
                onClick={() =>
                  setPriorityFilter(
                    priority
                  )
                }
              >
                {priority}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Requirement List */}
      <div className="dashboard-card">
        <div className="requirement-list">
          {filteredRequirements.length >
          0 ? (
            filteredRequirements.map(
              (item) => (
                <div
                  className="requirement-row"
                  key={item.id}
                >
                  {/* Medicine */}
                  <div className="requirement-medicine">
                    <div className="requirement-icon">
                      💊
                    </div>

                    <div>
                      <strong>
                        {item.medicine}
                      </strong>

                      <small>
                        {item.category}
                      </small>
                    </div>
                  </div>

                  {/* Hospital */}
                  <div className="request-info">
                    <span>
                      Hospital
                    </span>

                    <strong>
                      🏥 {item.hospital}
                    </strong>
                  </div>

                  {/* Required */}
                  <div className="request-info">
                    <span>
                      Required
                    </span>

                    <strong>
                      {item.required}
                    </strong>
                  </div>

                  {/* Available */}
                  <div className="request-info">
                    <span>
                      Available
                    </span>

                    <strong>
                      {item.available}
                    </strong>
                  </div>

                  {/* Shortage */}
                  <div className="shortage-info">
                    <span>
                      Shortage
                    </span>

                    <strong>
                      {item.shortage}
                    </strong>
                  </div>

                  {/* Priority */}
                  <span
                    className={`priority-badge ${getPriorityClass(
                      item.priority
                    )}`}
                  >
                    {item.priority}
                  </span>

                  {/* Status */}
                  <span
                    className={`transfer-status ${
                      item.status ===
                      "Fulfilled"
                        ? "completed"
                        : "pending"
                    }`}
                  >
                    {item.status}
                  </span>

                  {/* Action */}
                  {item.status === "Open" &&
                    item.shortage > 0 && (
                      <button
                        className="view-btn"
                        onClick={() =>
                          setActivePage?.(
                            "Transfer Requests"
                          )
                        }
                      >
                        Find Stock →
                      </button>
                    )}

                  {item.status ===
                    "Fulfilled" && (
                    <button
                      className="view-btn"
                      onClick={() =>
                        updateRequirementStatus(
                          item.id,
                          "Open"
                        )
                      }
                    >
                      Reopen
                    </button>
                  )}
                </div>
              )
            )
          ) : (
            <div className="page-placeholder">
              <div className="placeholder-icon">
                📋
              </div>

              <h2>
                No requirements found
              </h2>

              <p>
                Try changing your search or
                priority filter.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Smart Matching */}
      <div className="dashboard-card transfer-info-banner">
        <div className="transfer-banner-icon">
          🤖
        </div>

        <div>
          <h3>
            Smart Requirement Matching
          </h3>

          <p>
            Open shortages can be matched with
            hospitals that have excess medicine stock,
            creating automatic transfer suggestions.
          </p>
        </div>

        <button
          className="add-medicine-btn"
          onClick={() =>
            setActivePage?.(
              "Transfer Requests"
            )
          }
        >
          Find Matching Stock →
        </button>
      </div>
    </div>
  );
}

export default Requirements;