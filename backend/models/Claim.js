const mongoose = require("mongoose");

const claimSchema = new mongoose.Schema({
  donation: { type: mongoose.Schema.Types.ObjectId, ref: "Donation" },
  beneficiary: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  claimedAt: Date,
});

module.exports = mongoose.model("Claim", claimSchema);
