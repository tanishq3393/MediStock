import React, { useMemo, useState } from "react";

const listings = [
  {
    id: 1,
    medicine: "Paracetamol 500mg",
    category: "Tablet",
    seller: "City Hospital",
    location: "Mumbai",
    batch: "PCM-2026-081",
    expiry: "2027-03-15",
    available: 850,
    unit: "tablets",
    mrp: 2,
    price: 1.5,
    concession: 25,
  },
  {
    id: 2,
    medicine: "Paracetamol 500mg",
    category: "Tablet",
    seller: "Metro Hospital",
    location: "Delhi",
    batch: "PCM-2026-092",
    expiry: "2027-04-10",
    available: 500,
    unit: "tablets",
    mrp: 2,
    price: 1.6,
    concession: 20,
  },
  {
    id: 3,
    medicine: "Amoxicillin 250mg",
    category: "Capsule",
    seller: "Care Hospital",
    location: "Pune",
    batch: "AMX-2026-042",
    expiry: "2027-01-20",
    available: 180,
    unit: "capsules",
    mrp: 5,
    price: 4,
    concession: 20,
  },
  {
    id: 4,
    medicine: "Insulin Injection",
    category: "Injection",
    seller: "Apollo Medical",
    location: "Bangalore",
    batch: "INS-2026-019",
    expiry: "2026-11-10",
    available: 42,
    unit: "vials",
    mrp: 350,
    price: 315,
    concession: 10,
  },
];

export default function HospitalMarketplace() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [quantity, setQuantity] = useState("");

  const categories = [
    "All",
    "Tablet",
    "Capsule",
    "Injection",
  ];

  const filteredListings = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const normalizedCategory = (category || "All").trim();

    return listings.filter((item) => {
      const medicineMatches = item.medicine
        .toLowerCase()
        .includes(normalizedSearch);

      const sellerMatches = item.seller
        .toLowerCase()
        .includes(normalizedSearch);

      const matchesSearch =
        normalizedSearch === "" ||
        medicineMatches ||
        sellerMatches;

      const matchesCategory =
        normalizedCategory === "All" ||
        item.category.toLowerCase() === normalizedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const openRequest = (medicine) => {
    setSelectedMedicine(medicine);
    setQuantity("");
  };

  const submitRequest = (e) => {
    e.preventDefault();

    const requestedQuantity =
      Number(quantity);

    if (!requestedQuantity || requestedQuantity <= 0) {
      alert("Enter a valid quantity.");
      return;
    }

    if (
      requestedQuantity >
      selectedMedicine.available
    ) {
      alert(
        `Only ${selectedMedicine.available} ${selectedMedicine.unit} are available.`
      );
      return;
    }

    alert(
      `Request sent to ${selectedMedicine.seller} for ${requestedQuantity} ${selectedMedicine.unit} of ${selectedMedicine.medicine}.`
    );

    setSelectedMedicine(null);
    setQuantity("");
  };

  return (
    <div className="marketplace-page">

      {/* HEADER */}

      <div className="marketplace-header">

        <div>
          <span className="hospital-header-label">
            MEDICINE MARKETPLACE
          </span>

          <h2>
            Find Medicines
          </h2>

          <p>
            Find medicines offered by verified
            hospitals at available prices and
            concessions.
          </p>
        </div>

      </div>


      {/* SEARCH + FILTER */}

      <div className="marketplace-toolbar">

        <div className="marketplace-search">

          <span>
            🔍
          </span>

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
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >

          {categories.map((item) => (
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          ))}

        </select>

      </div>


      {/* RESULTS */}

      <div className="marketplace-results-header">

        <div>
          <h3>
            Available Medicines
          </h3>

          <span>
            {filteredListings.length} listings found
          </span>
        </div>

      </div>


      <div className="marketplace-grid">

        {filteredListings.map((item) => (

          <div
            className="marketplace-card"
            key={item.id}
          >

            {/* CARD TOP */}

            <div className="marketplace-card-top">

              <div className="marketplace-medicine-icon">
                💊
              </div>

              <span className="marketplace-category">
                {item.category}
              </span>

            </div>


            {/* MEDICINE */}

            <h3>
              {item.medicine}
            </h3>


            {/* SELLER */}

            <div className="marketplace-seller">

              <div className="seller-avatar">
                {item.seller
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div>

                <strong>
                  {item.seller}
                </strong>

                <span>
                  📍 {item.location}
                </span>

              </div>

            </div>


            {/* DETAILS */}

            <div className="marketplace-details">

              <div>
                <span>
                  Available
                </span>

                <strong>
                  {item.available.toLocaleString()}
                  {" "}
                  {item.unit}
                </strong>
              </div>


              <div>
                <span>
                  Batch
                </span>

                <strong>
                  {item.batch}
                </strong>
              </div>


              <div>
                <span>
                  Expiry
                </span>

                <strong>
                  {item.expiry}
                </strong>
              </div>

            </div>


            {/* PRICE */}

            <div className="marketplace-price">

              <div>

                <span>
                  MRP
                </span>

                <del>
                  ₹{item.mrp}
                </del>

              </div>


              <div>

                <span>
                  Hospital Price
                </span>

                <strong>
                  ₹{item.price}
                </strong>

                <small>
                  / {item.unit.replace(/s$/, "")}
                </small>

              </div>


              <span className="marketplace-concession">
                {item.concession}% OFF
              </span>

            </div>


            {/* REQUEST */}

            <button
              className="marketplace-request-btn"
              onClick={() =>
                openRequest(item)
              }
            >
              Request Medicine →
            </button>

          </div>

        ))}

      </div>


      {filteredListings.length === 0 && (

        <div className="marketplace-empty">

          <div>
            🔍
          </div>

          <h3>
            No medicines found
          </h3>

          <p>
            Try searching for another medicine
            or changing the category.
          </p>

        </div>

      )}


      {/* REQUEST MODAL */}

      {selectedMedicine && (

        <div className="marketplace-modal-overlay">

          <div className="marketplace-modal">

            <button
              className="marketplace-modal-close"
              onClick={() =>
                setSelectedMedicine(null)
              }
            >
              ×
            </button>


            <div className="marketplace-modal-icon">
              💊
            </div>


            <span className="hospital-header-label">
              MEDICINE REQUEST
            </span>


            <h2>
              {selectedMedicine.medicine}
            </h2>


            <p>
              Request this medicine from{" "}
              <strong>
                {selectedMedicine.seller}
              </strong>
            </p>


            <div className="request-summary">

              <div>
                <span>
                  Hospital Price
                </span>

                <strong>
                  ₹{selectedMedicine.price}
                </strong>
              </div>


              <div>
                <span>
                  Concession
                </span>

                <strong>
                  {selectedMedicine.concession}%
                </strong>
              </div>


              <div>
                <span>
                  Available
                </span>

                <strong>
                  {selectedMedicine.available}
                </strong>
              </div>

            </div>


            <form onSubmit={submitRequest}>

              <label>
                Quantity Required
              </label>

              <input
                type="number"
                min="1"
                max={
                  selectedMedicine.available
                }
                placeholder={`Maximum ${selectedMedicine.available}`}
                value={quantity}
                onChange={(e) =>
                  setQuantity(e.target.value)
                }
              />


              {quantity && (
                <div className="request-total">

                  <span>
                    Estimated Total
                  </span>

                  <strong>
                    ₹
                    {(
                      Number(quantity) *
                      selectedMedicine.price
                    ).toFixed(2)}
                  </strong>

                </div>
              )}


              <p className="request-note">
                You can send requests to multiple
                hospitals. If multiple sellers accept,
                the first confirmed acceptance will
                secure the medicine and other requests
                will be automatically declined.
              </p>


              <div className="marketplace-modal-actions">

                <button
                  type="button"
                  className="hospital-secondary-btn"
                  onClick={() =>
                    setSelectedMedicine(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="hospital-primary-btn"
                >
                  Send Request
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}