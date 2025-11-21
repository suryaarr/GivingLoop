const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;
  
  // Add allowed role check
  if (!["donor", "beneficiary", "admin"].includes(role)) {
    return res.status(400).json({ error: "Invalid role" });
  }

  if (await User.findOne({ email })) return res.status(400).json({ error: "Email already exists" });
  const hash = await bcrypt.hash(password, 10);
  const user = new User({ name, email, password: hash, role });
  await user.save();
  res.json({ message: "Registered!" });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: "Invalid email or password" });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ error: "Invalid email or password" });
  const token = jwt.sign({ id: user._id }, "jwt_secret");
  res.json({ token, user: { email: user.email, name: user.name, role: user.role } });
});

router.get("/user", async (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    const decoded = jwt.verify(token, "jwt_secret");
    const user = await User.findById(decoded.id).select("-password");
    res.json(user);
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
});

module.exports = router;
