import React, { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";

export default function BeneficiaryDashboard({ user }) {
  const [tab, setTab] = useState("available");
  const [available, setAvailable] = useState([]);
  const [claimed, setClaimed] = useState([]);

  // 🔥 FIXED - stable memoized headers
  const headers = useMemo(
    () => ({
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    }),
    []
  );

  const loadAvailable = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/donations/all", { headers });
      setAvailable(res.data);
    } catch (error) {
      console.error("Error loading available:", error);
    }
  }, [headers]);

  const loadClaimed = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/donations/claimed", { headers });
      setClaimed(res.data);
    } catch (error) {
      console.error("Error loading claimed:", error);
    }
  }, [headers]);

  const handleClaim = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/donations/claim/${id}`, {}, { headers });
      loadAvailable();
      loadClaimed();
    } catch (err) {
      console.error("Claim error:", err);
      alert("Failed to claim item.");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  useEffect(() => {
    loadAvailable();
    loadClaimed();
  }, [loadAvailable, loadClaimed]);

  const renderCard = (item, showClaimBtn = false) => (
    <div key={item._id} style={styles.card}>
      {item.image ? (
        <img src={item.image} alt="Donation" style={styles.image} />
      ) : (
        <div style={styles.noImage}>No Image</div>
      )}

      <h3>{item.name}</h3>
      <p><b>Category:</b> {item.category}</p>
      <p><b>Quantity:</b> {item.quantity}</p>
      <p><b>Pickup Place:</b> {item.place}</p>

      {showClaimBtn && (
        <button style={styles.claimBtn} onClick={() => handleClaim(item._id)}>
          Claim Item
        </button>
      )}
    </div>
  );

  return (
    <div style={{ padding: 30 }}>
      <h2>Welcome Beneficiary</h2>

      <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>

      <div style={styles.tabWrapper}>
        <button style={tab === "available" ? styles.activeTab : styles.tab} onClick={() => setTab("available")}>
          Available
        </button>
        <button style={tab === "claimed" ? styles.activeTab : styles.tab} onClick={() => setTab("claimed")}>
          My Claims
        </button>
      </div>

      {tab === "available" && (
        <>
          <h2>Available Items</h2>
          {available.length === 0 ? <p>No available items.</p> : available.map(item => renderCard(item, true))}
        </>
      )}

      {tab === "claimed" && (
        <>
          <h2>My Claimed Items</h2>
          {claimed.length === 0 ? <p>No claimed items yet.</p> : claimed.map(item => renderCard(item))}
        </>
      )}
    </div>
  );
}

/* ---------------- STYLES ---------------- */
const styles = {
  card: {
    border: "1px solid #ddd",
    padding: 16,
    borderRadius: 10,
    marginBottom: 14,
    background: "#fff",
    maxWidth: 600,
  },
  image: {
    width: "100%",
    borderRadius: 8,
    marginBottom: 10,
  },
  noImage: {
    width: "100%",
    height: 200,
    background: "#eee",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    marginBottom: 10,
  },
  claimBtn: {
    background: "green",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: 6,
    cursor: "pointer",
  },
  logoutBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: 6,
    cursor: "pointer",
    marginBottom: 15,
  },
  tabWrapper: { display: "flex", gap: 6 },
  tab: {
    padding: "8px 12px",
    borderRadius: 6,
    background: "#ddd",
    border: "none",
  },
  activeTab: {
    padding: "8px 12px",
    borderRadius: 6,
    background: "#007bff",
    color: "white",
    border: "none",
  },
};
