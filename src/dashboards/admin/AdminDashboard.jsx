import React from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import "../../styles/dashboard.css";

export default function AdminDashboard() {
  return (
    <div className="dashboard-container">
      <Sidebar role="admin" />
      <div className="dashboard-main">
        <Navbar title="Admin Dashboard" />
        <div className="dashboard-content">
          <h2>Welcome, Admin</h2>
          <div className="card-grid">
            <div className="card">Total Users: 120</div>
            <div className="card">Total Notarizations: 350</div>
            <div className="card">Pending Approvals: 12</div>
          </div>
        </div>
      </div>
    </div>
  );
}
