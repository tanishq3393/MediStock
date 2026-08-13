import React from "react";

function StatCard({
  title,
  value,
  icon = "📊",
  description,
  type = "default",
}) {
  return (
    <div className={`stat-card ${type}`}>
      <div className="stat-top">
        <div className="stat-icon">
          {icon}
        </div>
      </div>

      <p className="stat-title">
        {title}
      </p>

      <h2>{value}</h2>

      {description && (
        <p className="stat-description">
          {description}
        </p>
      )}
    </div>
  );
}

export default StatCard;