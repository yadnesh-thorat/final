import React from "react";
import "../styles/navbar.css";

export default function Navbar({ title }) {
  return (
    <div className="navbar">
      <h1 className="navbar-title">{title}</h1>
    </div>
  );
}
