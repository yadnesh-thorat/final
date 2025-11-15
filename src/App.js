import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Admin pages
import AdminDashboard from "./dashboards/admin/AdminDashboard";
import ManageUsers from "./dashboards/admin/ManageUsers";
import ManageNotarizations from "./dashboards/admin/ManageNotarizations";
import SystemLogs from "./dashboards/admin/SystemLogs";

import CompanyDashboard from "./dashboards/company/CompanyDashboard";
import UploadDocs from "./dashboards/company/UploadDocs";
import VerifyDocs from "./dashboards/company/VerifyDocs";
import CompanyHistory from "./dashboards/company/CompanyHistory";









import "./App.css"; 

function App() {
  const [theme, setTheme] = useState("light-theme");

  // Toggle light <-> dark
  const toggleTheme = () => {
    setTheme(theme === "light-theme" ? "dark-theme" : "light-theme");
  };

  return (
    <Router>
      <div className={`welcome-page ${theme}`}>
        {/* Theme Toggle Button */}
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light-theme" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>

        <Routes>
          {/* Default Route */}
          <Route
            path="*"
            element={
              <>
                <div className="welcome-header">
                  <h1>
                    Welcome to <span className="highlight">Notarix</span>
                  </h1>
                  <p>Select your role to continue:</p>
                </div>

                <div className="info-section">
                  <h2>How Notarix Works?</h2>
                  <ul>
                    <li>📄 Upload your documents securely</li>
                    <li>🔒 Blockchain ensures tamper-proof notarization</li>
                    <li>✅ Get instant verification with transparency</li>
                    <li>🤝 Trusted by admins, companies & students</li>
                  </ul>
                </div>

                <div className="role-section">
                  <h2>Choose Your Role</h2>
                  <div className="role-buttons">
                    <a href="/admin/dashboard" className="btn">
                      Admin Dashboard
                    </a>
                    <a href="/company/dashboard" className="btn">
                      Company Dashboard
                    </a>
                 
                  </div>
                </div>

                <footer className="welcome-footer">
                  <p>
                    © {new Date().getFullYear()} Notarix. All rights reserved.
                  </p>
                  <p>
                    Blockchain-powered Document Verification & Notarization
                    System.
                  </p>
                </footer>
              </>
            }
          />

          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/manage-users" element={<ManageUsers />} />
          <Route
            path="/admin/manage-notarizations"
            element={<ManageNotarizations />}
          />
          <Route path="/admin/system-logs" element={<SystemLogs />} />

          <Route path="/company/dashboard" element={<CompanyDashboard />} />
          <Route path="/company/upload" element={<UploadDocs />} />
          <Route path="/company/verify" element={<VerifyDocs />} />
          <Route path="/company/history" element={<CompanyHistory />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
