const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");

console.log("LOADING AUTH ROUTES...");

// @route   POST api/auth/signup
// @desc    Register new user - FULLY WORKING
router.post("/signup", async (req, res) => {
  console.log(" SIGNUP CALLED");
  console.log(" BODY:", req.body);

  try {
    const { username, email, password } = req.body;

    // Validation
    if (!username || !email || !password) {
      console.log(" MISSING DATA");
      return res.status(400).json({
        msg: "Missing username, email, or password",
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });
    if (existingUser) {
      console.log(" USER EXISTS");
      return res.status(400).json({
        msg: "User already exists with this email or username",
      });
    }

    // Create user with REAL model
    const user = new User({
      username,
      email,
      password, // Will be hashed automatically by pre-save middleware
      role: "user",
    });

    await user.save();
    console.log(" USER SAVED:", user.username);

    // Generate REAL JWT token
    const payload = {
      id: user._id,
      username: user.username,
      role: user.role,
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET || "mySuperSecretKey1234567890changeLater",
      {
        expiresIn: "7d",
      }
    );

    console.log(" TOKEN GENERATED");

    res.status(201).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(" SIGNUP ERROR:", error.message);
    res.status(500).json({ msg: "Server error: " + error.message });
  }
});

// @route   POST api/auth/login
router.post("/login", async (req, res) => {
  console.log(" LOGIN CALLED");

  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    // Generate token
    const payload = {
      id: user._id,
      username: user.username,
      role: user.role,
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET || "mySuperSecretKey1234567890changeLater",
      {
        expiresIn: "7d",
      }
    );

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(" LOGIN ERROR:", error.message);
    res.status(500).json({ msg: "Server error" });
  }
});

// @route   GET api/auth/me
router.get("/me", (req, res) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({ msg: "No token, authorization denied" });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "mySuperSecretKey1234567890changeLater"
    );
    res.json(decoded);
  } catch (error) {
    res.status(401).json({ msg: "Token is not valid" });
  }
});

module.exports = router;
