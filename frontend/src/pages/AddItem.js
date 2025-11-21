import React, { useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

function LocationPicker({ setLocation }) {
  useMapEvents({
    click(e) {
      setLocation(e.latlng);
    },
  });
  return null;
}

export default function AddItem() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Clothes");
  const [quantity, setQuantity] = useState("");
  const [place, setPlace] = useState("");
  const [location, setLocation] = useState(null);
  const [message, setMessage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!location) return alert("Select location from map");

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      formData.append("name", name);
      formData.append("category", category);
      formData.append("quantity", quantity);
      formData.append("place", place);
      formData.append("location", JSON.stringify(location));
      if (imageFile) formData.append("image", imageFile);

      await axios.post("http://localhost:5000/api/donations", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("Item added successfully!");
      setName("");
      setCategory("Clothes");
      setQuantity("");
      setPlace("");
      setLocation(null);
      setImageFile(null);
      setPreview(null);

    } catch (err) {
      setMessage("Error adding item.");
    }
  };

  return (
    <div className="container" style={{ maxWidth: "500px", marginTop: "40px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Add Donation Item</h2>

      <button
        onClick={() => (window.location.href = "/donor")}
        style={{ marginBottom: 15, background: "gray", color: "white", padding: "8px 12px", borderRadius: 5 }}
      >
        ⬅ Back to Dashboard
      </button>

      {message && (
        <p
          style={{
            backgroundColor: message.includes("success") ? "#e6ffed" : "#ffe6e6",
            padding: "10px",
            borderRadius: "6px",
            textAlign: "center",
            color: message.includes("success") ? "green" : "red",
          }}
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <label>Item Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required className="form-control" />

        <label style={{ marginTop: 10 }}>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="form-control">
          <option>Clothes</option>
          <option>Electronics</option>
          <option>Furniture</option>
          <option>Footwear</option>
          <option>Food</option>
        </select>

        <label style={{ marginTop: 10 }}>Quantity</label>
        <input value={quantity} type="number" onChange={(e) => setQuantity(e.target.value)} required className="form-control" />

        <label style={{ marginTop: 10 }}>Pickup Place</label>
        <input value={place} onChange={(e) => setPlace(e.target.value)} required className="form-control" />

        <label style={{ marginTop: 10 }}>Upload Image</label>
        <input type="file" accept="image/*" onChange={handleImageSelect} className="form-control" />

        {/* IMAGE PREVIEW */}
        {preview && (
          <img
            src={preview}
            alt="Preview"
            style={{
              width: "100%",
              height: 200,
              objectFit: "cover",
              marginTop: 10,
              borderRadius: 6,
              border: "1px solid #ccc"
            }}
          />
        )}

        <label style={{ marginTop: 15 }}>Select Location on Map</label>
        <div style={{ height: 280, marginBottom: 10, borderRadius: 6, overflow: "hidden" }}>
          <MapContainer center={[12.9716, 77.5946]} zoom={12} style={{ height: "100%", width: "100%" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <LocationPicker setLocation={setLocation} />
            {location && <Marker position={location} />}
          </MapContainer>
        </div>

        <button className="btn btn-primary w-100" style={{ padding: 12, fontSize: 16 }}>
          Add Item
        </button>
      </form>
    </div>
  );
}
