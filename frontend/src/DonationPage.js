import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function DonationPage() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Food");
  const [quantity, setQuantity] = useState("");
  const [place, setPlace] = useState("");
  const [location, setLocation] = useState(null);
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSelectLocation = () => {
    navigate("/select-location", { state: { setLocation } });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreviewUrl(URL.createObjectURL(file)); // preview!
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!location) {
      setMessage("❌ Please select pickup location from map.");
      return;
    }

    const token = localStorage.getItem("token");

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("category", category);
      formData.append("quantity", quantity);
      formData.append("place", place);
      formData.append("location", JSON.stringify(location));
      if (image) formData.append("image", image);

      await axios.post("http://localhost:5000/api/donations", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("🚀 Donation added successfully!");
      setName("");
      setCategory("Food");
      setQuantity("");
      setPlace("");
      setLocation(null);
      setImage(null);
      setPreviewUrl(null);

    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to add donation.");
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 600 }}>
      <h2>Make a Donation</h2>

      {message && <p className="alert alert-info">{message}</p>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Item Name:</label>
          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Category:</label>
          <select
            className="form-control"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Food</option>
            <option>Clothes</option>
            <option>Electronics</option>
            <option>Furniture</option>
            <option>Footwear</option>
          </select>
        </div>

        <div className="mb-3">
          <label>Quantity:</label>
          <input
            type="number"
            className="form-control"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Pickup Place:</label>
          <input
            className="form-control"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            required
          />
        </div>

        <button
          type="button"
          className="btn btn-secondary mb-3"
          onClick={handleSelectLocation}
        >
          Select Location on Map
        </button>

        {location && (
          <p className="text-success">
            📍 Location Selected: ({location.lat.toFixed(3)}, {location.lng.toFixed(3)})
          </p>
        )}

        <div className="mb-3">
          <label>Upload Image: </label>
          <input type="file" accept="image/*" className="form-control" onChange={handleImageChange} />
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Preview"
              style={{ width: "100%", maxHeight: 250, marginTop: 10, borderRadius: 6 }}
            />
          )}
        </div>

        <button type="submit" className="btn btn-primary">
          Submit Donation
        </button>
      </form>
    </div>
  );
}

export default DonationPage;
