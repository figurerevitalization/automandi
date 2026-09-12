const User = require("../models/User");
const generateToken = require("../utils/generateToken");

function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    city: user.city,
    role: user.role,
  };
}

async function register(req, res) {
  const { name, email, password, phone, city, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    return res.status(400).json({ message: "An account with this email already exists" });
  }

  const user = await User.create({
    name,
    email,
    password,
    phone,
    city,
    role: role === "seller" ? "seller" : "buyer",
  });

  res.status(201).json({
    user: sanitizeUser(user),
    token: generateToken(user._id),
  });
}

async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.json({
    user: sanitizeUser(user),
    token: generateToken(user._id),
  });
}

async function getMe(req, res) {
  res.json({ user: sanitizeUser(req.user) });
}

module.exports = { register, login, getMe };
