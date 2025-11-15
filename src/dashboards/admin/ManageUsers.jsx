import React from "react";
import DataTable from "../../components/DataTable";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function ManageUsers() {
  const headers = ["User ID", "Name", "Role", "Status"];
  const data = [
    ["1", "Company A", "Company", "Active"],
    ["2", "Student B", "Student", "Blocked"]
  ];

  return (
    <div className="dashboard-container">
      <Sidebar role="admin" />
      <div className="dashboard-main">
        <Navbar title="Manage Users" />
        <div className="dashboard-content">
          <DataTable headers={headers} data={data} />
        </div>
      </div>
    </div>
  );
}
