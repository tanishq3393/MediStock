import React, { useState } from "react";

export default function HospitalIncomingRequests() {
  const [requests, setRequests] = useState([
    {
      id: 1,
      medicine: "Paracetamol 500mg",
      buyer: "Metro Hospital",
      location: "Delhi",
      quantity: 300,
      unit: "tablets",
      price: 1.5,
      concession: 25,
      requestedAt: "10 minutes ago",
      status: "Pending",
    },
    {
      id: 2,
      medicine: "Amoxicillin 250mg",
      buyer: "Care Hospital",
      location: "Pune",
      quantity: 150,
      unit: "capsules",
      price: 4,
      concession: 20,
      requestedAt: "35 minutes ago",
      status: "Pending",
    },
    {
      id: 3,
      medicine: "Insulin Injection",
      buyer: "City Medical Centre",
      location: "Mumbai",
      quantity: 20,
      unit: "vials",
      price: 315,
      concession: 10,
      requestedAt: "1 hour ago",
      status: "Accepted",
    },
    {
      id: 4,
      medicine: "Paracetamol 500mg",
      buyer: "Green Hospital",
      location: "Nashik",
      quantity: 200,
      unit: "tablets",
      price: 1.5,
      concession: 25,
      requestedAt: "2 hours ago",
      status: "Rejected",
    },
  ]);

  const updateRequest = (id, status) => {
    setRequests((current) =>
      current.map((request) =>
        request.id === id
          ? {
              ...request,
              status: status,
            }
          : request
      )
    );
  };

  const pendingRequests = requests.filter(
    (request) => request.status === "Pending"
  );

  const acceptedRequests = requests.filter(
    (request) => request.status === "Accepted"
  );

  const rejectedRequests = requests.filter(
    (request) => request.status === "Rejected"
  );

  return (
    <div className="incoming-requests-page">

      {/* HEADER */}

      <div className="incoming-header">
        <div>
          <span className="hospital-header-label">
            SELLER PORTAL
          </span>

          <h2>
            Incoming Requests
          </h2>

          <p>
            Review medicine purchase requests from
            other hospitals.
          </p>
        </div>
      </div>


      {/* STATISTICS */}

      <div className="incoming-stats">

        <div className="incoming-stat-card">
          <div className="incoming-stat-icon">
            📥
          </div>

          <div>
            <span>
              Pending Requests
            </span>

            <strong>
              {pendingRequests.length}
            </strong>
          </div>
        </div>


        <div className="incoming-stat-card">
          <div className="incoming-stat-icon">
            ✅
          </div>

          <div>
            <span>
              Accepted
            </span>

            <strong>
              {acceptedRequests.length}
            </strong>
          </div>
        </div>


        <div className="incoming-stat-card">
          <div className="incoming-stat-icon">
            ❌
          </div>

          <div>
            <span>
              Rejected
            </span>

            <strong>
              {rejectedRequests.length}
            </strong>
          </div>
        </div>

      </div>


      {/* REQUESTS */}

      <div className="incoming-list">

        {requests.map((request) => (
          <div
            className="incoming-request-card"
            key={request.id}
          >

            {/* TOP */}

            <div className="incoming-card-top">

              <div className="incoming-medicine">

                <div className="incoming-medicine-icon">
                  💊
                </div>

                <div>
                  <h3>
                    {request.medicine}
                  </h3>

                  <span>
                    Requested {request.requestedAt}
                  </span>
                </div>

              </div>


              <StatusBadge
                status={request.status}
              />

            </div>


            {/* BUYER */}

            <div className="incoming-buyer">

              <div className="incoming-buyer-avatar">
                {request.buyer
                  .substring(0, 2)
                  .toUpperCase()}
              </div>

              <div>

                <span>
                  Requesting Hospital
                </span>

                <strong>
                  {request.buyer}
                </strong>

                <small>
                  📍 {request.location}
                </small>

              </div>

            </div>


            {/* DETAILS */}

            <div className="incoming-details">

              <div>
                <span>
                  Quantity
                </span>

                <strong>
                  {request.quantity} {request.unit}
                </strong>
              </div>


              <div>
                <span>
                  Selling Price
                </span>

                <strong>
                  ₹{request.price} / unit
                </strong>
              </div>


              <div>
                <span>
                  Concession
                </span>

                <strong className="concession-text">
                  {request.concession}%
                </strong>
              </div>


              <div>
                <span>
                  Estimated Value
                </span>

                <strong>
                  ₹
                  {(
                    request.quantity *
                    request.price
                  ).toFixed(2)}
                </strong>
              </div>

            </div>


            {/* APPROVE / REJECT */}

            {request.status === "Pending" && (
              <div className="incoming-actions">

                <button
                  className="reject-request-btn"
                  onClick={() =>
                    updateRequest(
                      request.id,
                      "Rejected"
                    )
                  }
                >
                  ✕ Reject
                </button>


                <button
                  className="approve-request-btn"
                  onClick={() =>
                    updateRequest(
                      request.id,
                      "Accepted"
                    )
                  }
                >
                  ✓ Approve Request
                </button>

              </div>
            )}


            {/* ACCEPTED */}

            {request.status === "Accepted" && (
              <div className="accepted-message">
                ✓ Request accepted. Medicine transfer
                can now be initiated.
              </div>
            )}


            {/* REJECTED */}

            {request.status === "Rejected" && (
              <div className="rejected-message">
                ✕ This request was rejected.
              </div>
            )}

          </div>
        ))}

      </div>


      {/* FIRST ACCEPTANCE RULE */}

      <div className="request-rule-card">

        <div className="request-rule-icon">
          🔐
        </div>

        <div>

          <h3>
            First Acceptance Rule
          </h3>

          <p>
            If the same buyer sends requests to
            multiple hospitals, the first hospital
            that accepts the request will secure the
            transaction. Other pending requests will
            automatically be declined by the system.
          </p>

        </div>

      </div>

    </div>
  );
}


/* STATUS BADGE */

function StatusBadge({ status }) {
  return (
    <span
      className={`incoming-status ${status.toLowerCase()}`}
    >
      {status === "Pending" && "⏳"}

      {status === "Accepted" && "✓"}

      {status === "Rejected" && "✕"}

      {" "}

      {status}
    </span>
  );
}