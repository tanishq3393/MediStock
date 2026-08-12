import React, { useMemo, useState } from "react";
import MedicineCard from "../components/MedicineCard";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";

const medicinesData = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    category: "Tablet",
    stock: 520,
    required: 300,
    expiry: "2026-12-20",
    price: 25,
    hospital: "City Hospital",
  },
  {
    id: 2,
    name: "Amoxicillin 250mg",
    category: "Capsule",
    stock: 85,
    required: 150,
    expiry: "2026-09-15",
    price: 80,
    hospital: "City Hospital",
  },
  {
    id: 3,
    name: "Insulin Injection",
    category: "Injection",
    stock: 42,
    required: 80,
    expiry: "2026-08-28",
    price: 350,
    hospital: "District Hospital",
  },
  {
    id: 4,
    name: "Cough Syrup",
    category: "Syrup",
    stock: 180,
    required: 120,
    expiry: "2027-01-10",
    price: 95,
    hospital: "Rural Hospital",
  },
  {
    id: 5,
    name: "Azithromycin 500mg",
    category: "Tablet",
    stock: 240,
    required: 200,
    expiry: "2026-11-18",
    price: 110,
    hospital: "General Hospital",
  },
  {
    id: 6,
    name: "Vitamin B Complex",
    category: "Tablet",
    stock: 35,
    required: 100,
    expiry: "2026-10-05",
    price: 60,
    hospital: "District Hospital",
  },
];

function SearchMedicines({ setActivePage }) {
  const [medicines] = useState(medicinesData);

  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    category: "All",
    stock: "All",
    expiry: "All",
    sort: "expiry",
  });

  const [selectedMedicine, setSelectedMedicine] =
    useState(null);

  const [cart, setCart] = useState([]);

  const filteredMedicines = useMemo(() => {
    let result = [...medicines];

    // Search
    if (search.trim()) {
      const text = search.toLowerCase();

      result = result.filter((medicine) =>
        `${medicine.name} ${medicine.category} ${medicine.hospital}`
          .toLowerCase()
          .includes(text)
      );
    }

    // Category
    if (filters.category !== "All") {
      result = result.filter(
        (medicine) =>
          medicine.category === filters.category
      );
    }

    // Stock
    if (filters.stock === "Available") {
      result = result.filter(
        (medicine) =>
          medicine.stock >= medicine.required
      );
    }

    if (filters.stock === "Low") {
      result = result.filter(
        (medicine) =>
          medicine.stock > 0 &&
          medicine.stock < medicine.required
      );
    }

    if (filters.stock === "Out") {
      result = result.filter(
        (medicine) => medicine.stock <= 0
      );
    }

    // Expiry
    if (filters.expiry !== "All") {
      const today = new Date();

      if (filters.expiry === "Expired") {
        result = result.filter(
          (medicine) =>
            new Date(medicine.expiry) < today
        );
      } else {
        const days = Number(filters.expiry);

        const limit = new Date();
        limit.setDate(
          limit.getDate() + days
        );

        result = result.filter((medicine) => {
          const expiry = new Date(
            medicine.expiry
          );

          return expiry >= today && expiry <= limit;
        });
      }
    }

    // Sort
    if (filters.sort === "expiry") {
      result.sort(
        (a, b) =>
          new Date(a.expiry) -
          new Date(b.expiry)
      );
    }

    if (filters.sort === "price-low") {
      result.sort(
        (a, b) => a.price - b.price
      );
    }

    if (filters.sort === "price-high") {
      result.sort(
        (a, b) => b.price - a.price
      );
    }

    if (filters.sort === "stock-low") {
      result.sort(
        (a, b) => a.stock - b.stock
      );
    }

    if (filters.sort === "stock-high") {
      result.sort(
        (a, b) => b.stock - a.stock
      );
    }

    return result;
  }, [medicines, search, filters]);

  const handleAddToCart = (medicine) => {
    setCart((current) => {
      const exists = current.find(
        (item) => item.id === medicine.id
      );

      if (exists) {
        return current.map((item) =>
          item.id === medicine.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...current,
        {
          ...medicine,
          quantity: 1,
        },
      ];
    });
  };

  const handleViewDetails = (medicine) => {
    setSelectedMedicine(medicine);
  };

  const resetFilters = () => {
    setSearch("");

    setFilters({
      category: "All",
      stock: "All",
      expiry: "All",
      sort: "expiry",
    });
  };

  return (
    <div>
      {/* Page Header */}
      <div className="welcome-section">
        <div>
          <p className="welcome-small">
            MEDICINE NETWORK
          </p>

          <h1>Search Medicines</h1>

          <p className="welcome-description">
            Find medicines available across connected
            hospitals and request stock when needed.
          </p>
        </div>

        <button
          className="add-medicine-btn"
          onClick={() =>
            setActivePage?.("Orders")
          }
        >
          📦 My Requests
        </button>
      </div>

      {/* Search */}
      <div className="dashboard-card search-page-controls">
        <div className="card-header">
          <div>
            <h2>Find a Medicine</h2>

            <p>
              Search across the connected hospital
              network.
            </p>
          </div>

          {cart.length > 0 && (
            <button
              className="add-medicine-btn"
              onClick={() =>
                setActivePage?.("Orders")
              }
            >
              🛒 {cart.length} Request
              {cart.length > 1 ? "s" : ""}
            </button>
          )}
        </div>

        <div className="search-controls-body">
          <SearchBar
            value={search}
            onChange={setSearch}
            onClear={() => setSearch("")}
            placeholder="Search medicine or hospital..."
          />

          <FilterPanel
            filters={filters}
            onFilterChange={setFilters}
            onReset={resetFilters}
          />
        </div>
      </div>

      {/* Result Summary */}
      <div className="search-result-header">
        <div>
          <h2>
            Available Medicines
          </h2>

          <p>
            {filteredMedicines.length} result
            {filteredMedicines.length !== 1
              ? "s"
              : ""}{" "}
            found
          </p>
        </div>

        {search && (
          <span className="search-query">
            Searching for: "{search}"
          </span>
        )}
      </div>

      {/* Medicine Cards */}
      {filteredMedicines.length > 0 ? (
        <div className="medicine-card-grid">
          {filteredMedicines.map((medicine) => (
            <MedicineCard
              key={medicine.id}
              medicine={medicine}
              onAddToCart={handleAddToCart}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>
      ) : (
        <div className="page-placeholder">
          <div className="placeholder-icon">
            🔍
          </div>

          <h2>No medicines found</h2>

          <p>
            Try changing your search term or
            adjusting the filters.
          </p>

          <button
            className="add-medicine-btn"
            onClick={resetFilters}
          >
            Reset Search
          </button>
        </div>
      )}

      {/* Details Modal */}
      {selectedMedicine && (
        <div
          className="modal-overlay"
          onClick={() =>
            setSelectedMedicine(null)
          }
        >
          <div
            className="medicine-details-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            <div className="modal-header">
              <div>
                <span className="medicine-category">
                  {selectedMedicine.category}
                </span>

                <h2>
                  {selectedMedicine.name}
                </h2>
              </div>

              <button
                className="modal-close"
                onClick={() =>
                  setSelectedMedicine(null)
                }
              >
                ✕
              </button>
            </div>

            <div className="medicine-details-grid">
              <div>
                <span>Hospital</span>
                <strong>
                  🏥 {selectedMedicine.hospital}
                </strong>
              </div>

              <div>
                <span>Available Stock</span>
                <strong>
                  {selectedMedicine.stock}
                </strong>
              </div>

              <div>
                <span>Required Stock</span>
                <strong>
                  {selectedMedicine.required}
                </strong>
              </div>

              <div>
                <span>Price / Unit</span>
                <strong>
                  ₹{selectedMedicine.price}
                </strong>
              </div>

              <div>
                <span>Expiry Date</span>
                <strong>
                  {new Date(
                    selectedMedicine.expiry
                  ).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </strong>
              </div>
            </div>

            <button
              className="add-medicine-btn modal-request-btn"
              onClick={() => {
                handleAddToCart(
                  selectedMedicine
                );

                setSelectedMedicine(null);

                alert(
                  "Medicine added to your request."
                );
              }}
            >
              Request This Medicine →
            </button>
          </div>
        </div>
      )}

      {/* Transfer Information */}
      <div className="dashboard-card transfer-info-banner">
        <div className="transfer-banner-icon">
          🔄
        </div>

        <div>
          <h3>
            Can't find the medicine you need?
          </h3>

          <p>
            Submit a transfer request and our system
            can identify hospitals with excess stock.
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
          Find Excess Stock →
        </button>
      </div>
    </div>
  );
}

export default SearchMedicines;