const express = require("express");
const jwt = require("jsonwebtoken");
const Donation = require("../models/Donation");
const Claim = require("../models/Claim");
const cloudinary = require("../utils/cloudinary");
const multer = require("multer");

const upload = multer({ storage: multer.memoryStorage() });
const router = express.Router();

// Extract user ID from token
function getUserId(req) {
  try {
    return jwt.verify(
      req.headers.authorization?.split(" ")[1],
      "jwt_secret"
    ).id;
  } catch {
    return null;
  }
}

/* =========================================================
   ADD DONATION (DONOR)
========================================================= */
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const { name, category, quantity, place, location } = req.body;
    let image = null;

    if (req.file) {
      const uploadResult = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { folder: "givingloop" },
          (err, result) => (err ? reject(err) : resolve(result))
        ).end(req.file.buffer);
      });
      image = uploadResult.secure_url;
    }

    const donation = new Donation({
      name,
      category,
      quantity,
      place,
      location: JSON.parse(location),
      donor: userId,
      image,
    });

    if (category === "Food") {
      donation.expiresAt = new Date(Date.now() + 6 * 60 * 60 * 1000);
    }

    await donation.save();
    res.json({ message: "Donation added successfully!", donation });
  } catch (err) {
    console.error("Add donation error:", err);
    res.status(500).json({ error: "Error adding donation" });
  }
});

/* =========================================================
   GET AVAILABLE ITEMS (BENEFICIARY)
========================================================= */
router.get("/all", async (req, res) => {
  const now = new Date();
  const donations = await Donation.find({
    claimed: false,
    $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }],
  });

  res.json(donations);
});

/* =========================================================
   CLAIM ITEM (BENEFICIARY)
========================================================= */
router.post("/claim/:id", async (req, res) => {
  const userId = getUserId(req);
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const donation = await Donation.findById(req.params.id);
  if (!donation) return res.status(404).json({ error: "Not found" });

  donation.claimed = true;
  donation.claimedBy = userId;
  await donation.save();

  await Claim.create({
    donation: donation._id,
    beneficiary: userId,
    claimedAt: new Date(),
  });

  res.json({ message: "Claim successful", donation });
});

/* =========================================================
   GET CLAIMED ITEMS (BENEFICIARY)
========================================================= */
router.get("/claimed", async (req, res) => {
  const userId = getUserId(req);
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const claimed = await Donation.find({ claimedBy: userId });
  res.json(claimed);
});

/* =========================================================
   GET DONOR'S OWN DONATION HISTORY
========================================================= */
router.get("/mine", async (req, res) => {
  const userId = getUserId(req);
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const donations = await Donation.find({ donor: userId })
    .sort({ createdAt: -1 });

  res.json(donations);
});

/* =========================================================
   ADMIN VIEW ALL DONATIONS
========================================================= */
router.get("/admin/all", async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate("donor", "name email")
      .populate("claimedBy", "name email")
      .sort({ createdAt: -1 });

    res.json(donations);
  } catch (err) {
    console.error("Admin load error:", err);
    res.status(500).json({ error: "Error loading donations" });
  }
});

module.exports = router;
