import React, { useEffect, useState } from 'react';
import { FaBell } from 'react-icons/fa';

export default function NotificationBell({ token }) {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = () => {
      fetch("http://localhost:5000/api/donations/notifications", {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => setNotifications(data))
        .catch(console.error);
    };

    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, [token]);

  const dismissNotification = (id) => {
    fetch(`http://localhost:5000/api/donations/dismiss/${id}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(() => setNotifications(notifications.filter(notif => notif._id !== id)))
      .catch(console.error);
  };

  return (
    <div style={{ position: "relative", display: "inline-block", marginRight: "10px" }}>
      <FaBell size={24} />
      {notifications.length > 0 && (
        <span style={{
          position: "absolute",
          top: "-5px",
          right: "-5px",
          background: "red",
          color: "white",
          borderRadius: "50%",
          padding: "3px 6px",
          fontSize: "12px"
        }}>
          {notifications.length}
        </span>
      )}
      <div style={{
        background: "#fff",
        border: "1px solid #ccc",
        marginTop: "5px",
        padding: "5px",
        width: "250px",
        position: "absolute",
        zIndex: 100
      }}>
        {notifications.length === 0 ? (
          <p>No new notifications.</p>
        ) : (
          notifications.map(notif => (
            <div key={notif._id} style={{ borderBottom: "1px solid #eee", marginBottom: 6, paddingBottom: 4 }}>
              <b>{notif.foodName}</b> claimed by <b>{notif.claimedBy?.name || 'Someone'}</b>
              <button
                style={{ float: "right", marginLeft: 10 }}
                onClick={() => dismissNotification(notif._id)}
              >
                OK
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
