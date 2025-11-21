import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import axios from "axios";

function LocationPicker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    }
  });
  return position ? <Marker position={position} /> : null;
}

function MapSelectionPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Getting form data passed from DonationPage
  const { foodName, quantity, place } = location.state || {};

  const [position, setPosition] = useState(null);

  const handleSubmit = async () => {
    if (!position) {
      alert("Please select a location on the map");
      return;
    }
    try {
      const newDonation = {
        foodName,
        quantity,
        place,
        latitude: position.lat,
        longitude: position.lng,
        timestamp: new Date().toLocaleString(),
      };
      await axios.post("http://localhost:5000/api/donations", newDonation, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      alert("Donation submitted!");
      navigate("/donor");
    } catch (error) {
      alert("Failed to submit donation");
      console.error(error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Select Location on Map</h2>
      <MapContainer center={[20, 77]} zoom={6} style={{ height: "400px" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <LocationPicker position={position} setPosition={setPosition} />
      </MapContainer>
      <button className="btn btn-primary mt-3" onClick={handleSubmit}>
        Submit Donation
      </button>
    </div>
  );
}

export default MapSelectionPage;
