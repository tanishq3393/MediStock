import React from "react";

function NotFound({ setActivePage }) {
  return (
    <div className="page-placeholder not-found-page">
      <div className="not-found-number">
        404
      </div>

      <div className="placeholder-icon">
        🏥
      </div>

      <h1>Page Not Found</h1>

      <p>
        Sorry, the page you are looking for
        does not exist.
      </p>

      <button
        className="add-medicine-btn"
        onClick={() =>
          setActivePage?.("Dashboard")
        }
      >
        ← Back to Dashboard
      </button>
    </div>
  );
}

export default NotFound;