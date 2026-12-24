const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const publicUser = (u) => ({ _id: u._id, name: u.name, email: u.email, role: u.role });

const register = async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email) || typeof password !== "string" || password.length < 6) {
    return res.status(400).json({ message: "Enter name, valid email and password of 6+ characters" });
  }
  const role = (await User.countDocuments()) === 0 ? "Admin" : "Team Member";
  const user = await User.create({ name, email, role, password: await bcrypt.hash(password, 10) });
  res.status(201).json(publicUser(user));
};

const login = async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select("+password");
  if (!user || !(await bcrypt.compare(String(password), user.password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.json({ token, user: publicUser(user) });
};

const me = (req, res) => res.json(publicUser(req.user));

module.exports = { register, login, me };
