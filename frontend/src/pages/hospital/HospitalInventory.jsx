import React, { useState } from "react";

const initialMedicines = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    category: "Tablet",
    batch: "PCM-2026-081",
    expiry: "2027-03-15",
    quantity: 850,
    unit: "tablets",
    mrp: 2.0,
    sellingPrice: 1.5,
    concession: 25,
    listed: true,
  },
  {
    id: 2,
    name: "Amoxicillin 250mg",
    category: "Capsule",
    batch: "AMX-2026-042",
    expiry: "2027-01-20",
    quantity: 180,
    unit: "capsules",
    mrp: 5.0,
    sellingPrice: 4.0,
    concession: 20,
    listed: true,
  },
  {
    id: 3,
    name: "Insulin Injection",
    category: "Injection",
    batch: "INS-2026-019",
    expiry: "2026-11-10",
    quantity: 42,
    unit: "vials",
    mrp: 350,
    sellingPrice: 315,
    concession: 10,
    listed: false,
  },
];

export default function HospitalInventory() {
  const [medicines, setMedicines] =
    useState(initialMedicines);

  const [showForm, setShowForm] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [form, setForm] = useState({
    name: "",
    category: "",
    batch: "",
    expiry: "",
    quantity: "",
    unit: "units",
    mrp: "",
    sellingPrice: "",
  });

  const getExpiryDiscountRule = (expiryDate) => {
    if (!expiryDate) {
      return { valid: false, error: "Please select an expiry date." };
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const expiry = new Date(`${expiryDate}T00:00:00`);
    expiry.setHours(0, 0, 0, 0);

    if (Number.isNaN(expiry.getTime())) {
      return { valid: false, error: "Invalid expiry date." };
    }

    const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { valid: false, error: "Medicine is already expired and cannot be listed." };
    }

    if (diffDays <= 30) {
      return { valid: false, error: "Medicine expires within 1 month and is not valid for listing." };
    }

    if (diffDays <= 90) {
      return { valid: true, discountPercent: 100, sellingPriceMultiplier: 0 };
    }

    if (diffDays <= 180) {
      return { valid: true, discountPercent: 70, sellingPriceMultiplier: 0.3 };
    }

    if (diffDays <= 365) {
      return { valid: true, discountPercent: 50, sellingPriceMultiplier: 0.5 };
    }

    return { valid: true, discountPercent: 0, sellingPriceMultiplier: 1 };
  };

  const calculateSellingPrice = (mrpValue, expiryValue) => {
    const mrp = Number(mrpValue);
    const expiryRule = getExpiryDiscountRule(expiryValue);

    if (!mrp || !expiryValue || !expiryRule.valid) {
      return { valid: false, message: expiryRule.error || "Please provide MRP and expiry date." };
    }

    const calculatedPrice = Number((mrp * expiryRule.sellingPriceMultiplier).toFixed(2));

    return {
      valid: true,
      price: calculatedPrice,
      concession: expiryRule.discountPercent,
      message: "",
    };
  };

  const updateForm = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const calculateConcession = () => {
    const mrp = Number(form.mrp);
    const selling = Number(form.sellingPrice || 0);

    if (!mrp) return 0;
    if (selling === 0) return 100;

    return Math.round(
      ((mrp - selling) / mrp) * 100
    );
  };

  const addMedicine = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.batch ||
      !form.expiry ||
      !form.quantity ||
      !form.mrp
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const pricing = calculateSellingPrice(form.mrp, form.expiry);

    if (!pricing.valid) {
      alert(pricing.message);
      return;
    }

    const mrp = Number(form.mrp);
    const sellingPrice = pricing.price;

    if (sellingPrice > mrp) {
      alert(
        "Selling price cannot be higher than MRP."
      );
      return;
    }

    const newMedicine = {
      id: Date.now(),
      name: form.name,
      category: form.category || "Medicine",
      batch: form.batch,
      expiry: form.expiry,
      quantity: Number(form.quantity),
      unit: form.unit,
      mrp,
      sellingPrice,
      concession: pricing.concession,
      listed: true,
    };

    setMedicines([
      newMedicine,
      ...medicines,
    ]);

    setForm({
      name: "",
      category: "",
      batch: "",
      expiry: "",
      quantity: "",
      unit: "units",
      mrp: "",
      sellingPrice: "",
    });

    setShowForm(false);
  };

  const toggleListing = (id) => {
    setMedicines(
      medicines.map((medicine) =>
        medicine.id === id
          ? {
              ...medicine,
              listed: !medicine.listed,
            }
          : medicine
      )
    );
  };

  const filteredMedicines =
    medicines.filter((medicine) =>
      medicine.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  const totalUnits = medicines.reduce(
    (sum, medicine) =>
      sum + medicine.quantity,
    0
  );

  const activeListings =
    medicines.filter(
      (medicine) => medicine.listed
    ).length;

  const lowStock =
    medicines.filter(
      (medicine) =>
        medicine.quantity <= 50
    ).length;

  return (
    <div className="inventory-page">

      {/* HEADER */}

      <div className="inventory-page-header">

        <div>
          <span className="hospital-header-label">
            HOSPITAL INVENTORY
          </span>

          <h2>
            My Inventory
          </h2>

          <p>
            Manage your medicines and decide
            what you want to offer to other hospitals.
          </p>
        </div>

        <button
          className="hospital-primary-btn inventory-add-btn"
          onClick={() =>
            setShowForm(true)
          }
        >
          + List Medicine
        </button>

      </div>


      {/* STATS */}

      <div className="inventory-stats">

        <div className="inventory-stat-card">
          <span>
            MEDICINE TYPES
          </span>

          <strong>
            {medicines.length}
          </strong>
        </div>

        <div className="inventory-stat-card">
          <span>
            TOTAL UNITS
          </span>

          <strong>
            {totalUnits.toLocaleString()}
          </strong>
        </div>

        <div className="inventory-stat-card">
          <span>
            ACTIVE LISTINGS
          </span>

          <strong>
            {activeListings}
          </strong>
        </div>

        <div className="inventory-stat-card">
          <span>
            LOW STOCK
          </span>

          <strong>
            {lowStock}
          </strong>
        </div>

      </div>


      {/* SEARCH */}

      <div className="inventory-toolbar">

        <input
          type="text"
          placeholder="Search medicines..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>


      {/* INVENTORY TABLE */}

      <div className="inventory-table-card">

        <div className="inventory-table-header">

          <div>
            <h3>
              Medicine Inventory
            </h3>

            <p>
              Medicines currently stored in your hospital.
            </p>
          </div>

        </div>


        <div className="inventory-table-wrapper">

          <table className="inventory-table">

            <thead>
              <tr>
                <th>Medicine</th>
                <th>Batch</th>
                <th>Expiry</th>
                <th>Stock</th>
                <th>MRP</th>
                <th>Your Price</th>
                <th>Concession</th>
                <th>Listing</th>
              </tr>
            </thead>

            <tbody>

              {filteredMedicines.map(
                (medicine) => (

                  <tr key={medicine.id}>

                    <td>
                      <div className="medicine-name-cell">

                        <div className="medicine-icon">
                          💊
                        </div>

                        <div>
                          <strong>
                            {medicine.name}
                          </strong>

                          <span>
                            {medicine.category}
                          </span>
                        </div>

                      </div>
                    </td>


                    <td>
                      {medicine.batch}
                    </td>


                    <td>
                      {medicine.expiry}
                    </td>


                    <td>

                      <strong>
                        {medicine.quantity.toLocaleString()}
                      </strong>

                      <span className="table-unit">
                        {" "}
                        {medicine.unit}
                      </span>

                    </td>


                    <td>
                      ₹{medicine.mrp}
                    </td>


                    <td>
                      <strong className="selling-price">
                        ₹{medicine.sellingPrice}
                      </strong>
                    </td>


                    <td>

                      <span className="concession-badge">
                        {medicine.concession}%
                      </span>

                    </td>


                    <td>

                      <button
                        className={`listing-toggle ${
                          medicine.listed
                            ? "listed"
                            : "not-listed"
                        }`}
                        onClick={() =>
                          toggleListing(
                            medicine.id
                          )
                        }
                      >
                        {medicine.listed
                          ? "Listed"
                          : "Not Listed"}
                      </button>

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* LISTING FORM */}

      {showForm && (

        <div className="inventory-modal-overlay">

          <div className="inventory-modal">

            <div className="inventory-modal-header">

              <div>
                <h2>
                  List Medicine
                </h2>

                <p>
                  Offer your medicine to other verified hospitals.
                </p>
              </div>

              <button
                className="modal-close"
                onClick={() =>
                  setShowForm(false)
                }
              >
                ×
              </button>

            </div>


            <form
              onSubmit={addMedicine}
            >

              <div className="inventory-form-grid">

                <div className="inventory-form-group full">

                  <label>
                    Medicine Name *
                  </label>

                  <input
                    name="name"
                    value={form.name}
                    onChange={updateForm}
                    placeholder="e.g. Paracetamol 500mg"
                  />

                </div>


                <div className="inventory-form-group">

                  <label>
                    Category
                  </label>

                  <input
                    name="category"
                    value={form.category}
                    onChange={updateForm}
                    placeholder="Tablet / Capsule / Injection"
                  />

                </div>


                <div className="inventory-form-group">

                  <label>
                    Batch Number *
                  </label>

                  <input
                    name="batch"
                    value={form.batch}
                    onChange={updateForm}
                    placeholder="Batch number"
                  />

                </div>


                <div className="inventory-form-group">

                  <label>
                    Expiry Date *
                  </label>

                  <input
                    type="date"
                    name="expiry"
                    value={form.expiry}
                    onChange={updateForm}
                  />

                </div>


                <div className="inventory-form-group">

                  <label>
                    Available Quantity *
                  </label>

                  <input
                    type="number"
                    min="1"
                    name="quantity"
                    value={form.quantity}
                    onChange={updateForm}
                    placeholder="Quantity"
                  />

                </div>


                <div className="inventory-form-group">

                  <label>
                    Unit
                  </label>

                  <select
                    name="unit"
                    value={form.unit}
                    onChange={updateForm}
                  >
                    <option value="units">
                      Units
                    </option>

                    <option value="tablets">
                      Tablets
                    </option>

                    <option value="capsules">
                      Capsules
                    </option>

                    <option value="vials">
                      Vials
                    </option>

                    <option value="bottles">
                      Bottles
                    </option>
                  </select>

                </div>


                <div className="inventory-form-group">

                  <label>
                    MRP per Unit *
                  </label>

                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    name="mrp"
                    value={form.mrp}
                    onChange={updateForm}
                    placeholder="₹"
                  />

                </div>


                <div className="inventory-form-group">

                  <label>
                    Selling Price *
                  </label>

                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    name="sellingPrice"
                    value={form.sellingPrice}
                    onChange={updateForm}
                    placeholder="₹"
                  />

                </div>

              </div>


              {/* CONCESSION */}

              <div className="concession-preview">

                <div>

                  <span>
                    CONCESSION YOU ARE OFFERING
                  </span>

                  <strong>
                    {calculateConcession()}%
                  </strong>

                </div>

                <p>
                  Buyer hospitals will see this
                  concession on the marketplace.
                </p>

              </div>


              {/* ACTIONS */}

              <div className="inventory-modal-actions">

                <button
                  type="button"
                  className="hospital-secondary-btn"
                  onClick={() =>
                    setShowForm(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="hospital-primary-btn"
                >
                  Publish Listing
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}