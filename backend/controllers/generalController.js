const User = require("../models/User");
const Project = require("../models/Project");
const Task = require("../models/Task");

const getUsers = async (req, res) => {
  res.json(await User.find().sort("name"));
};

const getDashboard = async (req, res) => {
  const admin = req.user.role === "Admin";
  const mine = admin ? {} : { assignedTo: req.user._id };
  res.json({
    "Total projects": await Project.countDocuments(admin ? {} : { members: req.user._id }),
    "Total tasks": await Task.countDocuments(mine),
    "Pending": await Task.countDocuments({ ...mine, status: "Pending" }),
    "In progress": await Task.countDocuments({ ...mine, status: "In Progress" }),
    "Completed": await Task.countDocuments({ ...mine, status: "Completed" }),
    "Assigned to me": await Task.countDocuments({ assignedTo: req.user._id })
  });
};

module.exports = { getUsers, getDashboard };
