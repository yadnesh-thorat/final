import React from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function CompanyDashboard() {
  return (
    <div className="dashboard-container">
      <Sidebar role="company" />
      <div className="dashboard-main">
        <Navbar title="Company Dashboard" />
        <div className="dashboard-content">
          <h2>Welcome, Company</h2>
          <div className="card-grid">
            <div className="card">Uploaded Docs: 25</div>
            <div className="card">Verified Docs: 22</div>
            <div className="card">Pending Docs: 3</div>
          </div>
        </div>
      </div>
    </div>
  );
}
