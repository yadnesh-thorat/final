import React from "react";
import "../styles/sidebar.css";

export default function Sidebar({ role }) {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">{role === "admin" ? "Admin" : "Company"} Menu</h2>
      <ul>
        {role === "admin" ? (
          <>
            <li><a href="/admin/dashboard">Dashboard</a></li>
            <li><a href="/admin/users">Manage Users</a></li>
            <li><a href="/admin/notarizations">Notarizations</a></li>
            <li><a href="/admin/logs">System Logs</a></li>
          </>
        ) : (
          <>
            <li><a href="/company/dashboard">Dashboard</a></li>
            <li><a href="/company/upload">Upload Documents</a></li>
            <li><a href="/company/verify">Verify Documents</a></li>
            <li><a href="/company/history">History</a></li>
          </>
        )}
      </ul>
    </div>
  );
}
