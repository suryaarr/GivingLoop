import React from "react";

export default function Dashboard({ user }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f7fa",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          width: "400px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#333" }}>Welcome, {user?.name || "User"} 🎉</h2>
        <p style={{ color: "#555", marginTop: "10px" }}>
          Email: {user?.email}
        </p>
        <p style={{ color: "#777", marginTop: "10px" }}>
          Role: {user?.role}
        </p>

        <div style={{ marginTop: "20px" }}>
          <a
            href="/add-item"
            style={{
              textDecoration: "none",
              backgroundColor: "#007bff",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: "6px",
            }}
          >
            ➕ Add Item
          </a>
        </div>

        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#dc3545",
            color: "#fff",
            cursor: "pointer",
          }}
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
