import React, { useEffect, useState } from "react";

export default function ClaimHistory({ token }) {
  const [claims, setClaims] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/donations/claims/history", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setClaims(data))
      .catch(console.error);
  }, [token]);

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h2>Claim History</h2>
      <table border="1" cellPadding={8} width="100%">
        <thead>
          <tr>
            <th>Food Name</th>
            <th>Quantity</th>
            <th>Place</th>
            <th>Claimed By</th>
            <th>Claimed At</th>
          </tr>
        </thead>
        <tbody>
          {claims.map((claim) => (
            <tr key={claim._id}>
              <td>{claim.donation?.foodName || "-"}</td>
              <td>{claim.donation?.quantity || "-"}</td>
              <td>{claim.donation?.place || "-"}</td>
              <td>{claim.beneficiary?.name || "Unknown"}</td>
              <td>{claim.claimedAt ? new Date(claim.claimedAt).toLocaleString() : "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
