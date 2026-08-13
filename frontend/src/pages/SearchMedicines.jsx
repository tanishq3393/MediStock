import React, { useState } from "react";
import medicines from "../data/medicines";
import hospitals from "../data/hospitals";

function SearchMedicines() {
  const [search, setSearch] = useState("");
  const [hospitalFilter, setHospitalFilter] = useState("All");
  const [availability, setAvailability] = useState("All");

  const filteredMedicines = medicines.filter((medicine) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      medicine.name.toLowerCase().includes(searchText) ||
      medicine.genericName?.toLowerCase().includes(searchText) ||
      medicine.category?.toLowerCase().includes(searchText);

    const matchesHospital =
      hospitalFilter === "All" ||
      medicine.hospital === hospitalFilter;

    let matchesAvailability = true;

    if (availability === "Available") {
      matchesAvailability = medicine.stock > 0;
    }

    if (availability === "Low Stock") {
      matchesAvailability =
        medicine.stock <= medicine.minimumStock;
    }

    if (availability === "Out of Stock") {
      matchesAvailability = medicine.stock === 0;
    }

    return (
      matchesSearch &&
      matchesHospital &&
      matchesAvailability
    );
  });

  const handleView = (medicine) => {
    window.alert(
      `Medicine Details\n\n` +
        `Name: ${medicine.name}\n` +
        `Generic Name: ${medicine.genericName || "N/A"}\n` +
        `Category: ${medicine.category}\n` +
        `Hospital: ${medicine.hospital}\n` +
        `Stock: ${medicine.stock} ${medicine.unit}\n` +
        `Expiry: ${medicine.expiry}`
    );
  };

  return (
    <div className="search-medicines-page">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Search Medicines</h1>

          <p>
            Quickly find medicine availability
            across connected hospitals.
          </p>
        </div>
      </div>

      {/* Search Box */}
      <div className="medicine-search-main">

        <div className="large-search-box">
          🔍

          <input
            type="text"
            placeholder="Search medicine name, generic name or category..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              className="clear-search"
            >
              ×
            </button>
          )}
        </div>

      </div>

      {/* Filters */}
      <div className="inventory-toolbar">

        <select
          value={hospitalFilter}
          onChange={(e) =>
            setHospitalFilter(e.target.value)
          }
        >
          <option value="All">
            All Hospitals
          </option>

          {hospitals.map((hospital) => (
            <option
              value={hospital.name}
              key={hospital.id}
            >
              {hospital.name}
            </option>
          ))}
        </select>

        <select
          value={availability}
          onChange={(e) =>
            setAvailability(e.target.value)
          }
        >
          <option value="All">
            All Availability
          </option>

          <option value="Available">
            Available
          </option>

          <option value="Low Stock">
            Low Stock
          </option>

          <option value="Out of Stock">
            Out of Stock
          </option>
        </select>

      </div>

      {/* Result */}
      <div className="search-result-header">

        <div>
          <h2>
            Medicine Availability
          </h2>

          <p>
            {filteredMedicines.length} medicines
            found
          </p>
        </div>

        {search && (
          <span className="search-query">
            Results for "{search}"
          </span>
        )}

      </div>

      {/* Medicine Results */}
      {filteredMedicines.length > 0 ? (
        <div className="search-results-grid">

          {filteredMedicines.map((medicine) => {

            const isLowStock =
              medicine.stock <=
              medicine.minimumStock;

            const isOutOfStock =
              medicine.stock === 0;

            return (
              <div
                className="search-medicine-card"
                key={medicine.id}
              >

                {/* Header */}
                <div className="search-card-header">

                  <div className="large-medicine-icon">
                    💊
                  </div>

                  <span
                    className={
                      isOutOfStock
                        ? "stock-badge out"
                        : isLowStock
                        ? "stock-badge low"
                        : "stock-badge available"
                    }
                  >
                    {isOutOfStock
                      ? "Out of Stock"
                      : isLowStock
                      ? "Low Stock"
                      : "Available"}
                  </span>

                </div>

                {/* Medicine Information */}
                <div className="search-card-content">

                  <h2>
                    {medicine.name}
                  </h2>

                  <p className="generic-name">
                    {medicine.genericName ||
                      "Generic name unavailable"}
                  </p>

                  <span className="category-badge">
                    {medicine.category}
                  </span>

                </div>

                {/* Details */}
                <div className="search-card-details">

                  <div>
                    <span>🏥 Hospital</span>

                    <strong>
                      {medicine.hospital}
                    </strong>
                  </div>

                  <div>
                    <span>📦 Current Stock</span>

                    <strong
                      className={
                        isLowStock
                          ? "stock-danger"
                          : "stock-normal"
                      }
                    >
                      {medicine.stock}{" "}
                      {medicine.unit}
                    </strong>
                  </div>

                  <div>
                    <span>📋 Minimum Stock</span>

                    <strong>
                      {medicine.minimumStock}{" "}
                      {medicine.unit}
                    </strong>
                  </div>

                  <div>
                    <span>📅 Expiry</span>

                    <strong>
                      {medicine.expiry}
                    </strong>
                  </div>

                </div>

                {/* Action */}
                <div className="search-card-actions">

                  <button
                    className="view-btn"
                    onClick={() =>
                      handleView(medicine)
                    }
                  >
                    View Details
                  </button>

                  {!isOutOfStock && (
                    <button
                      className="secondary-btn"
                      onClick={() =>
                        window.alert(
                          `Transfer request for ${medicine.name} from ${medicine.hospital}.`
                        )
                      }
                    >
                      🔄 Request Transfer
                    </button>
                  )}

                </div>

              </div>
            );
          })}

        </div>
      ) : (
        <div className="empty-state large">

          <span>🔍</span>

          <h3>
            No medicines found
          </h3>

          <p>
            Try another medicine name, hospital or
            availability filter.
          </p>

        </div>
      )}

    </div>
  );
}

export default SearchMedicines;