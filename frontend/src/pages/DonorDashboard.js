import React, { useEffect, useState, useCallback, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function DonorDashboard({ user }) {
  const [myDonations, setMyDonations] = useState([]);
  const navigate = useNavigate();

  const headers = useMemo(
    () => ({
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    }),
    []
  );

  const loadMyDonations = useCallback(async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/donations/mine",
        { headers }
      );
      console.log("My Donations:", res.data);
      setMyDonations(res.data);
    } catch (err) {
      console.error("Donor fetch error:", err);
      alert("Error loading donation history");
    }
  }, [headers]);

  useEffect(() => {
    loadMyDonations();
  }, [loadMyDonations]);

  const handleAdd = () => navigate("/add-item");
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Welcome Donor</h2>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>

      <button
        onClick={handleAdd}
        style={{
          background: "#007bff",
          color: "white",
          padding: "8px 12px",
          borderRadius: 6,
          marginRight: 8,
        }}
      >
        ➕ Add Donation Item
      </button>

      <button
        onClick={handleLogout}
        style={{
          background: "red",
          color: "white",
          padding: "8px 12px",
          borderRadius: 6,
        }}
      >
        Logout
      </button>

      <h2 style={{ marginTop: 30 }}>My Donation History</h2>

      {myDonations.length === 0 ? (
        <p>You haven’t donated anything yet.</p>
      ) : (
        myDonations.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              background: "white",
              padding: 15,
              marginBottom: 12,
              maxWidth: 700,
            }}
          >
            {item.image ? (
              <img
                src={item.image}
                alt="donation"
                style={{
                  width: "100%",
                  borderRadius: 8,
                  marginBottom: 8,
                  objectFit: "cover",
                }}
              />
            ) : (
              <div
                style={{
                  height: 200,
                  background: "#eee",
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#666",
                  marginBottom: 8,
                }}
              >
                No Image
              </div>
            )}

            <h3>{item.name}</h3>
            <p><strong>Category:</strong> {item.category}</p>
            <p><strong>Quantity:</strong> {item.quantity}</p>
            <p><strong>Pickup Place:</strong> {item.place}</p>

            {item.claimed ? (
              <p style={{ color: "green" }}>
                ✔ Claimed by: {item.claimedBy?.name}
              </p>
            ) : (
              <p style={{ color: "red" }}>⏳ Not claimed yet</p>
            )}
          </div>
        ))
      )}
    </div>
  );
}
