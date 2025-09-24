import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

const router = express.Router();
const ADMIN_EMAIL = "admin@example.com";
const ADMIN_PASSWORD = "admin123";

// Signup (only for normal users)
router.post("/signup", async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body;

    // Prevent signing up as admin
    if (email === ADMIN_EMAIL) {
      return res.status(400).json({ msg: "Cannot register as admin!" });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "User Already Exists!!" });

    const hashed = await bcrypt.hash(password, 10);
    const newUser = new User({ firstName, lastName, email, password: hashed, role: "user" });
    await newUser.save();

    res.status(201).json({ msg: "New User Created !!" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Signin (admin and normal users)
router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Hardcoded admin login
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const token = jwt.sign({ _id: "adminId", role: "admin" }, process.env.JWT_SECRET, {
        expiresIn: "1d",
      });
      return res.json({ token, user: { _id: "adminId", email, role: "admin" } });
    }

    // Normal user login
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ msg: "Invalid Credentials" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ msg: "Invalid Credentials" });

    const token = jwt.sign({ _id: user._id, role: "user" }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({
      token,
      user: {
        _id: user._id,
        email: user.email,
        role: "user",
      },
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;
