import React from "react";
import DataTable from "../../components/DataTable";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function ManageNotarizations() {
  const headers = ["Doc ID", "Hash", "Company", "Status"];
  const data = [
    ["101", "0xabc123...", "Company A", "Approved"],
    ["102", "0xdef456...", "Company B", "Pending"]
  ];

  return (
    <div className="dashboard-container">
      <Sidebar role="admin" />
      <div className="dashboard-main">
        <Navbar title="Manage Notarizations" />
        <div className="dashboard-content">
          <DataTable headers={headers} data={data} />
        </div>
      </div>
    </div>
  );
}
