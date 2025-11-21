const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: {
    type: String,
    enum: ["Clothes", "Electronics", "Furniture", "Footwear", "Food"],
    required: true,
  },
  quantity: { type: Number, required: true, min: 1 },
  place: { type: String, required: true, trim: true },

  location: {
    lat: Number,
    lng: Number,
  },

  donor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  // ⏳ For food expiry
  expiresAt: { type: Date, default: null },

  // 📸 Image support
  image: { type: String, default: null },

  claimed: { type: Boolean, default: false },
  claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  dismissed: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("Donation", donationSchema);
