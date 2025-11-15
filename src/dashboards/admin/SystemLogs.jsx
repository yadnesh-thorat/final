import React from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function SystemLogs() {
  return (
    <div className="dashboard-container">
      <Sidebar role="admin" />
      <div className="dashboard-main">
        <Navbar title="System Logs" />
        <div className="dashboard-content">
          <pre>
            [12:00] Document 101 notarized by Company A  
            [12:05] User Student B blocked by Admin  
            [12:10] Document 102 pending approval  
          </pre>
        </div>
      </div>
    </div>
  );
}
