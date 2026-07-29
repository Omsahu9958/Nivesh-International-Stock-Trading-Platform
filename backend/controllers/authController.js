// controllers/authController.js
// Handles registration, login and reading the current user's profile.
// Passwords are hashed in the User model itself (pre-save hook) - this
// controller never touches raw bcrypt.

const User = require("../models/User");
const Fund = require("../models/Fund");
const generateToken = require("../utils/generateToken");

// @route  POST /api/auth/register
// @access Public
const register = async (req, res, next) => {
  try {
    const { fullName, email, password, country, phone } = req.body;

    if (!fullName || !email || !password) {
      res.status(400);
      throw new Error("Full name, email and password are required");
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      res.status(409);
      throw new Error("An account with this email already exists");
    }

    const user = await User.create({ fullName, email, password, country, phone });

    // Give every new user a starting virtual balance so they can trade immediately.
    await Fund.create({ user: user._id });

    res.status(201).json({
      success: true,
      token: generateToken(user._id),
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        country: user.country,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/auth/login
// @access Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error("Email and password are required");
    }

    // password has `select: false` on the schema, so it must be explicitly requested
    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
      res.status(401);
      throw new Error("Invalid email or password");
    }

    res.json({
      success: true,
      token: generateToken(user._id),
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        country: user.country,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/auth/profile
// @access Private
const getProfile = async (req, res, next) => {
  try {
    // req.user was set by the `protect` middleware
    res.json({ success: true, user: req.user });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getProfile };
