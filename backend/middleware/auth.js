const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    const token = (req.headers.authorization || "").split(" ")[1];
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(id);
  } catch {
    req.user = null;
  }
  if (!req.user) return res.status(401).json({ message: "Please login" });
  next();
};

const adminOnly = (req, res, next) => {
  if (req.user.role !== "Admin") return res.status(403).json({ message: "Admin only" });
  next();
};

module.exports = { protect, adminOnly };
