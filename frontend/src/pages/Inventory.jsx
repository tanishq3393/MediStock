import React, { useMemo, useState } from "react";
import MedicineTable from "../components/MedicineTable";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";

const initialMedicines = [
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
    hospital: "City Hospital",
  },
  {
    id: 4,
    name: "Cough Syrup",
    category: "Syrup",
    stock: 180,
    required: 120,
    expiry: "2027-01-10",
    price: 95,
    hospital: "City Hospital",
  },
  {
    id: 5,
    name: "Azithromycin 500mg",
    category: "Tablet",
    stock: 240,
    required: 200,
    expiry: "2026-11-18",
    price: 110,
    hospital: "City Hospital",
  },
  {
    id: 6,
    name: "Vitamin B Complex",
    category: "Tablet",
    stock: 35,
    required: 100,
    expiry: "2026-10-05",
    price: 60,
    hospital: "City Hospital",
  },
];

function Inventory({ setActivePage }) {
  const [medicines, setMedicines] = useState(
    initialMedicines
  );

  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    category: "All",
    stock: "All",
    expiry: "All",
    sort: "expiry",
  });

  const [showForm, setShowForm] = useState(false);

  const [newMedicine, setNewMedicine] = useState({
    name: "",
    category: "Tablet",
    stock: "",
    required: "",
    expiry: "",
    price: "",
  });

  /* =========================
     FILTER MEDICINES
  ========================= */

  const filteredMedicines = useMemo(() => {
    let result = [...medicines];

    /* Search */
    if (search.trim()) {
      const searchText = search.toLowerCase();

      result = result.filter((medicine) =>
        `${medicine.name} ${medicine.category} ${medicine.hospital}`
          .toLowerCase()
          .includes(searchText)
      );
    }

    /* Category */
    if (filters.category !== "All") {
      result = result.filter(
        (medicine) =>
          medicine.category === filters.category
      );
    }

    /* Stock */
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

    /* Expiry */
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
          const expiryDate = new Date(
            medicine.expiry
          );

          return (
            expiryDate >= today &&
            expiryDate <= limit
          );
        });
      }
    }

    /* Sorting */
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

  /* =========================
     ADD MEDICINE
  ========================= */

  const handleInputChange = (e) => {
    setNewMedicine({
      ...newMedicine,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddMedicine = (e) => {
    e.preventDefault();

    if (
      !newMedicine.name ||
      !newMedicine.stock ||
      !newMedicine.required ||
      !newMedicine.expiry
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const medicine = {
      id: Date.now(),
      name: newMedicine.name,
      category: newMedicine.category,
      stock: Number(newMedicine.stock),
      required: Number(newMedicine.required),
      expiry: newMedicine.expiry,
      price: Number(newMedicine.price || 0),
      hospital: "City Hospital",
    };

    setMedicines([
      ...medicines,
      medicine,
    ]);

    setNewMedicine({
      name: "",
      category: "Tablet",
      stock: "",
      required: "",
      expiry: "",
      price: "",
    });

    setShowForm(false);
  };

  /* =========================
     EDIT MEDICINE
  ========================= */

  const handleEdit = (medicine) => {
    const newStock = window.prompt(
      `Enter new stock for ${medicine.name}:`,
      medicine.stock
    );

    if (newStock === null) return;

    const updatedStock = Number(newStock);

    if (Number.isNaN(updatedStock)) {
      alert("Please enter a valid number.");
      return;
    }

    setMedicines((current) =>
      current.map((item) =>
        item.id === medicine.id
          ? {
              ...item,
              stock: updatedStock,
            }
          : item
      )
    );
  };

  /* =========================
     DELETE MEDICINE
  ========================= */

  const handleDelete = (medicine) => {
    const confirmed = window.confirm(
      `Delete ${medicine.name} from inventory?`
    );

    if (!confirmed) return;

    setMedicines((current) =>
      current.filter(
        (item) => item.id !== medicine.id
      )
    );
  };

  /* =========================
     RESET FILTER
  ========================= */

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
      {/* Header */}
      <div className="welcome-section">
        <div>
          <p className="welcome-small">
            MEDICINE INVENTORY
          </p>

          <h1>Inventory Management</h1>

          <p className="welcome-description">
            Monitor medicine stock, expiry dates and
            hospital requirements.
          </p>
        </div>

        <button
          className="add-medicine-btn"
          onClick={() =>
            setShowForm(!showForm)
          }
        >
          <span>+</span>
          Add Medicine
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">
              💊
            </div>
          </div>

          <p className="stat-title">
            Total Medicines
          </p>

          <h2>{medicines.length}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">
              📦
            </div>
          </div>

          <p className="stat-title">
            Total Stock
          </p>

          <h2>
            {medicines.reduce(
              (total, item) =>
                total + item.stock,
              0
            )}
          </h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">
              ⚠️
            </div>
          </div>

          <p className="stat-title">
            Low Stock
          </p>

          <h2>
            {
              medicines.filter(
                (item) =>
                  item.stock > 0 &&
                  item.stock <
                    item.required
              ).length
            }
          </h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon">
              ⏳
            </div>
          </div>

          <p className="stat-title">
            Expiring Soon
          </p>

          <h2>
            {
              medicines.filter((item) => {
                const today =
                  new Date();

                const expiry =
                  new Date(
                    item.expiry
                  );

                const difference =
                  expiry - today;

                const days =
                  difference /
                  (1000 *
                    60 *
                    60 *
                    24);

                return (
                  days >= 0 &&
                  days <= 30
                );
              }).length
            }
          </h2>
        </div>
      </div>

      {/* Add Medicine Form */}
      {showForm && (
        <div className="dashboard-card inventory-form-card">
          <div className="card-header">
            <div>
              <h2>Add New Medicine</h2>

              <p>
                Enter medicine stock information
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
            onSubmit={handleAddMedicine}
          >
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Medicine Name *
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Paracetamol 500mg"
                  value={
                    newMedicine.name
                  }
                  onChange={
                    handleInputChange
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Category *
                </label>

                <select
                  name="category"
                  value={
                    newMedicine.category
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
                  Current Stock *
                </label>

                <input
                  type="number"
                  name="stock"
                  min="0"
                  placeholder="Enter quantity"
                  value={
                    newMedicine.stock
                  }
                  onChange={
                    handleInputChange
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Required Quantity *
                </label>

                <input
                  type="number"
                  name="required"
                  min="0"
                  placeholder="Enter required quantity"
                  value={
                    newMedicine.required
                  }
                  onChange={
                    handleInputChange
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Expiry Date *
                </label>

                <input
                  type="date"
                  name="expiry"
                  value={
                    newMedicine.expiry
                  }
                  onChange={
                    handleInputChange
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Price per Unit
                </label>

                <input
                  type="number"
                  name="price"
                  min="0"
                  placeholder="₹"
                  value={
                    newMedicine.price
                  }
                  onChange={
                    handleInputChange
                  }
                />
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
                Save Medicine
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search + Filters */}
      <div className="dashboard-card inventory-controls">
        <div className="card-header">
          <div>
            <h2>Medicine List</h2>

            <p>
              {filteredMedicines.length} medicines
              found
            </p>
          </div>
        </div>

        <div className="inventory-search-section">
          <SearchBar
            value={search}
            onChange={setSearch}
            onClear={() =>
              setSearch("")
            }
            placeholder="Search medicine, category or hospital..."
          />

          <FilterPanel
            filters={filters}
            onFilterChange={setFilters}
            onReset={resetFilters}
          />
        </div>
      </div>

      {/* Medicine Table */}
      <div className="dashboard-card">
        <MedicineTable
          medicines={filteredMedicines}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Transfer suggestion */}
      <div className="dashboard-card inventory-transfer-banner">
        <div>
          <div className="transfer-banner-icon">
            🔄
          </div>

          <div>
            <h3>
              Have excess medicines?
            </h3>

            <p>
              Transfer available excess stock to
              hospitals that need it and help reduce
              medicine wastage.
            </p>
          </div>
        </div>

        <button
          className="add-medicine-btn"
          onClick={() =>
            setActivePage?.(
              "Transfer Requests"
            )
          }
        >
          View Transfer Requests →
        </button>
      </div>
    </div>
  );
}

export default Inventory;