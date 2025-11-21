import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";

export default function AdminDashboard({ user }) {
  const [donations, setDonations] = useState([]);
  const [filter, setFilter] = useState("all");

  const headers = useMemo(
    () => ({
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    }),
    []
  );

  const loadDonations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/donations/admin/all", {
        headers,
      });
      setDonations(res.data);
    } catch (err) {
      alert("Error loading donations");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const filtered = donations.filter((d) => {
    if (filter === "claimed") return d.claimed;
    if (filter === "unclaimed") return !d.claimed;
    return true;
  });

  useEffect(() => {
    loadDonations();
  }, []);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2>Welcome Admin</h2>
        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </header>

      <h3 style={styles.title}>All Donation Activity</h3>

      {/* Tabs */}
      <div style={styles.tabs}>
        <button
          onClick={() => setFilter("all")}
          style={filter === "all" ? styles.activeTab : styles.tab}
        >
          All
        </button>

        <button
          onClick={() => setFilter("claimed")}
          style={filter === "claimed" ? styles.activeTab : styles.tab}
        >
          Claimed
        </button>

        <button
          onClick={() => setFilter("unclaimed")}
          style={filter === "unclaimed" ? styles.activeTab : styles.tab}
        >
          Unclaimed
        </button>
      </div>

      {/* Donation Cards */}
      {filtered.length === 0 && <p style={styles.empty}>No items found</p>}

      {filtered.map((item) => (
        <div key={item._id} style={styles.card}>
          <div style={styles.cardHeader}>
            <h3>{item.name}</h3>
            {item.claimed ? (
              <span style={styles.claimedBadge}>Claimed</span>
            ) : (
              <span style={styles.unclaimedBadge}>Unclaimed</span>
            )}
          </div>

          {item.image && (
            <img src={item.image} alt="donation" style={styles.image} />
          )}

          <p><strong>Category: </strong>{item.category}</p>
          <p><strong>Quantity: </strong>{item.quantity}</p>
          <p><strong>Place: </strong>{item.place}</p>

          <p><strong>Donor: </strong>{item.donor?.name || "Unknown"}</p>

          {item.claimed && (
            <>
              <p><strong>Claimed By: </strong>{item.claimedBy?.name}</p>
              <p><strong>Claimed At: </strong>{new Date(item.updatedAt).toLocaleString()}</p>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------
   STYLE DEFINITIONS
------------------------------------------------ */
const styles = {
  container: {
    padding: "40px",
    maxWidth: 900,
    margin: "0 auto",
    fontFamily: "Arial",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  logout: {
    background: "red",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: "bold",
  },
  title: {
    marginTop: 10,
  },
  tabs: {
    display: "flex",
    gap: 10,
    marginBottom: 20,
  },
  tab: {
    padding: "8px 14px",
    background: "#eee",
    border: "1px solid #ccc",
    borderRadius: 6,
    cursor: "pointer",
  },
  activeTab: {
    padding: "8px 14px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: 6,
    fontWeight: "bold",
  },
  empty: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 18,
    color: "#666",
  },
  card: {
    background: "white",
    borderRadius: 10,
    padding: 16,
    border: "1px solid #ddd",
    marginBottom: 15,
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  claimedBadge: {
    background: "green",
    color: "white",
    padding: "4px 8px",
    borderRadius: 6,
    fontSize: 12,
  },
  unclaimedBadge: {
    background: "#d9534f",
    color: "white",
    padding: "4px 8px",
    borderRadius: 6,
    fontSize: 12,
  },
  image: {
    width: "100%",
    maxHeight: 250,
    objectFit: "cover",
    borderRadius: 8,
    marginTop: 8,
    marginBottom: 10,
  },
};
