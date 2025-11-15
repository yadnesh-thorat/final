import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function UploadDocs() {
  const [file, setFile] = useState(null);

  return (
    <div className="dashboard-container">
      <Sidebar role="company" />
      <div className="dashboard-main">
        <Navbar title="Upload Documents" />
        <div className="dashboard-content">
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          {file && <p>Selected: {file.name}</p>}
          <button>Notarize</button>
        </div>
      </div>
    </div>
  );
}
