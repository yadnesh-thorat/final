import React from "react";
import DataTable from "../../components/DataTable";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function CompanyHistory() {
  const headers = ["Doc ID", "Filename", "Hash", "Date"];
  const data = [
    ["101", "contract.pdf", "0xabc123...", "2025-10-01"],
    ["102", "nda.pdf", "0xdef456...", "2025-10-02"]
  ];

  return (
    <div className="dashboard-container">
      <Sidebar role="company" />
      <div className="dashboard-main">
        <Navbar title="Document History" />
        <div className="dashboard-content">
          <DataTable headers={headers} data={data} />
        </div>
      </div>
    </div>
  );
}
