import React from "react";
import "../styles/table.css";

export default function DataTable({ headers, data }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {headers.map((h, idx) => <th key={idx}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((row, idx) => (
            <tr key={idx}>
              {row.map((cell, i) => <td key={i}>{cell}</td>)}
            </tr>
          ))
        ) : (
          <tr><td colSpan={headers.length}>No data available</td></tr>
        )}
      </tbody>
    </table>
  );
}
