const User = require("../models/User");

async function register(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "name, email, and password are required." });
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    return res.status(409).json({ message: "Email already registered." });
  }

  const user = await User.create({ name, email, password });
  return res.status(201).json({
    message: "Registered successfully.",
    token: String(user._id),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
}

async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required." });
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  return res.json({
    message: "Login successful.",
    token: String(user._id),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
}

async function me(req, res) {
  const user = await User.findById(req.userId).select("-password");
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }
  return res.json({ user });
}

module.exports = { register, login, me };
