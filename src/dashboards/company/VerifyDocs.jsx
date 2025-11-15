import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function VerifyDocs() {
  const [hash, setHash] = useState("");

  return (
    <div className="dashboard-container">
      <Sidebar role="company" />
      <div className="dashboard-main">
        <Navbar title="Verify Documents" />
        <div className="dashboard-content">
          <input
            type="text"
            placeholder="Enter Document Hash"
            value={hash}
            onChange={(e) => setHash(e.target.value)}
          />
          <button>Verify</button>
        </div>
      </div>
    </div>
  );
}
