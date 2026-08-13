import React from "react";
import dashboardData from "../data/dashboard";
import medicines from "../data/medicines";
import requirements from "../data/requirements";
import transfers from "../data/transfers";
import hospitals from "../data/hospitals";

function Reports() {
  const totalStock = medicines.reduce(
    (total, medicine) => total + medicine.stock,
    0
  );

  const totalShortage = requirements.reduce(
    (total, item) => total + item.shortage,
    0
  );

  const completedTransfers = transfers.filter(
    (item) => item.status === "Completed"
  ).length;

  const pendingTransfers = transfers.filter(
    (item) => item.status === "Pending"
  ).length;

  const lowStock = medicines.filter(
    (medicine) =>
      medicine.stock <= medicine.minimumStock
  ).length;

  const expiringSoon = medicines.filter((medicine) => {
    const expiry = new Date(medicine.expiry);
    const today = new Date();

    const days =
      (expiry - today) /
      (1000 * 60 * 60 * 24);

    return days >= 0 && days <= 30;
  }).length;

  const handleExport = () => {
    window.alert(
      "Report export feature will be connected to CSV/PDF generation."
    );
  };

  return (
    <div className="reports-page">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Reports & Analytics</h1>

          <p>
            View medicine inventory, shortages,
            expiry and transfer statistics.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={handleExport}
        >
          ↓ Export Report
        </button>
      </div>

      {/* Summary */}
      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon">💊</div>

          <p>Total Stock</p>

          <h2>
            {totalStock.toLocaleString()}
          </h2>

          <span>Medicine units</span>
        </div>

        <div className="stat-card danger">
          <div className="stat-icon">🔴</div>

          <p>Low Stock</p>

          <h2>{lowStock}</h2>

          <span>Medicines below minimum</span>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">⚠️</div>

          <p>Expiring Soon</p>

          <h2>{expiringSoon}</h2>

          <span>Within 30 days</span>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">🔄</div>

          <p>Completed Transfers</p>

          <h2>{completedTransfers}</h2>

          <span>Successfully delivered</span>
        </div>

      </div>

      {/* Analytics Grid */}
      <div className="reports-grid">

        {/* Stock Distribution */}
        <section className="dashboard-panel">

          <div className="panel-header">
            <div>
              <h2>Stock Distribution</h2>

              <p>
                Current medicine inventory status
              </p>
            </div>

            <span className="panel-icon">
              📊
            </span>
          </div>

          <div className="report-bars">

            <div className="report-bar-item">
              <div className="report-bar-label">
                <span>Available</span>
                <strong>
                  {dashboardData.stockOverview.available}
                </strong>
              </div>

              <div className="report-bar">
                <div
                  className="report-bar-fill available"
                  style={{
                    width: `${dashboardData.stockOverview.available}%`,
                  }}
                />
              </div>
            </div>

            <div className="report-bar-item">
              <div className="report-bar-label">
                <span>Low Stock</span>
                <strong>
                  {dashboardData.stockOverview.lowStock}
                </strong>
              </div>

              <div className="report-bar">
                <div
                  className="report-bar-fill low"
                  style={{
                    width: `${dashboardData.stockOverview.lowStock}%`,
                  }}
                />
              </div>
            </div>

            <div className="report-bar-item">
              <div className="report-bar-label">
                <span>Critical</span>
                <strong>
                  {dashboardData.stockOverview.critical}
                </strong>
              </div>

              <div className="report-bar">
                <div
                  className="report-bar-fill critical"
                  style={{
                    width: `${dashboardData.stockOverview.critical}%`,
                  }}
                />
              </div>
            </div>

            <div className="report-bar-item">
              <div className="report-bar-label">
                <span>Expired</span>
                <strong>
                  {dashboardData.stockOverview.expired}
                </strong>
              </div>

              <div className="report-bar">
                <div
                  className="report-bar-fill expired"
                  style={{
                    width: `${dashboardData.stockOverview.expired}%`,
                  }}
                />
              </div>
            </div>

          </div>
        </section>

        {/* Transfer Activity */}
        <section className="dashboard-panel">

          <div className="panel-header">
            <div>
              <h2>Transfer Activity</h2>

              <p>
                Monthly medicine redistribution
              </p>
            </div>

            <span className="panel-icon">
              🔄
            </span>
          </div>

          <div className="simple-chart">

            {dashboardData.monthlyTransfers.map(
              (item) => {
                const maxValue = Math.max(
                  ...dashboardData.monthlyTransfers.map(
                    (x) => x.transfers
                  )
                );

                const height =
                  (item.transfers / maxValue) *
                  140;

                return (
                  <div
                    className="chart-column"
                    key={item.month}
                  >
                    <span className="chart-value">
                      {item.transfers}
                    </span>

                    <div
                      className="chart-bar"
                      style={{
                        height: `${height}px`,
                      }}
                    />

                    <span className="chart-label">
                      {item.month}
                    </span>
                  </div>
                );
              }
            )}

          </div>
        </section>

      </div>

      {/* Key Metrics */}
      <section className="dashboard-panel">

        <div className="panel-header">

          <div>
            <h2>Key Performance Indicators</h2>

            <p>
              Overall MediStock performance
            </p>
          </div>

          <span className="panel-icon">
            📈
          </span>

        </div>

        <div className="kpi-grid">

          <div className="kpi-card">
            <span>🏥</span>

            <div>
              <strong>
                {hospitals.length}
              </strong>

              <p>
                Connected Hospitals
              </p>
            </div>
          </div>

          <div className="kpi-card">
            <span>📦</span>

            <div>
              <strong>
                {totalShortage.toLocaleString()}
              </strong>

              <p>
                Total Shortage Units
              </p>
            </div>
          </div>

          <div className="kpi-card">
            <span>⏳</span>

            <div>
              <strong>
                {pendingTransfers}
              </strong>

              <p>
                Pending Transfers
              </p>
            </div>
          </div>

          <div className="kpi-card">
            <span>♻️</span>

            <div>
              <strong>
                {completedTransfers}
              </strong>

              <p>
                Successful Redistributions
              </p>
            </div>
          </div>

        </div>

      </section>

      {/* Report Tables */}
      <div className="reports-grid">

        {/* Low Stock Report */}
        <section className="dashboard-panel">

          <div className="panel-header">

            <div>
              <h2>Low Stock Report</h2>

              <p>
                Medicines requiring replenishment
              </p>
            </div>

            <span className="panel-icon">
              🔴
            </span>

          </div>

          <div className="report-list">

            {medicines
              .filter(
                (medicine) =>
                  medicine.stock <=
                  medicine.minimumStock
              )
              .map((medicine) => (
                <div
                  className="report-list-row"
                  key={medicine.id}
                >

                  <div>
                    <strong>
                      {medicine.name}
                    </strong>

                    <span>
                      {medicine.hospital}
                    </span>
                  </div>

                  <strong className="stock-danger">
                    {medicine.stock}
                  </strong>

                </div>
              ))}

          </div>

        </section>

        {/* Expiry Report */}
        <section className="dashboard-panel">

          <div className="panel-header">

            <div>
              <h2>Expiry Report</h2>

              <p>
                Medicines nearing expiry
              </p>
            </div>

            <span className="panel-icon">
              ⚠️
            </span>

          </div>

          <div className="report-list">

            {medicines
              .filter((medicine) => {
                const expiry = new Date(
                  medicine.expiry
                );

                const today = new Date();

                const days =
                  (expiry - today) /
                  (1000 * 60 * 60 * 24);

                return days >= 0 && days <= 30;
              })
              .map((medicine) => (
                <div
                  className="report-list-row"
                  key={medicine.id}
                >

                  <div>
                    <strong>
                      {medicine.name}
                    </strong>

                    <span>
                      {medicine.expiry}
                    </span>
                  </div>

                  <strong className="expiry-text">
                    {medicine.stock}
                  </strong>

                </div>
              ))}

          </div>

        </section>

      </div>

    </div>
  );
}

export default Reports;