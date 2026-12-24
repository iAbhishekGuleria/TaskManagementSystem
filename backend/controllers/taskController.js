const Task = require("../models/Task");
const Project = require("../models/Project");

const fields = ["title", "description", "project", "assignedTo", "priority", "status", "dueDate"];

const save = async (task, body) => {
  fields.forEach((f) => body[f] !== undefined && task.set(f, body[f]));
  await task.validate();
  const member = await Project.exists({ _id: task.project, members: task.assignedTo });
  if (!member) {
    throw Object.assign(new Error("Assigned user must be a member of the project"), { status: 400 });
  }
  return task.save();
};

const getTasks = async (req, res) => {
  const { search, status, priority, assignedTo } = req.query;
  const filter = {};
  if (search) filter.title = { $regex: String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (assignedTo) filter.assignedTo = assignedTo;
  if (req.user.role !== "Admin") filter.assignedTo = req.user._id;

  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
  const total = await Task.countDocuments(filter);
  const tasks = await Task.find(filter)
    .populate("project", "name")
    .populate("assignedTo", "name")
    .sort("-createdAt")
    .skip((page - 1) * limit)
    .limit(limit);
  res.json({ tasks, total, page, pages: Math.ceil(total / limit) || 1 });
};

const createTask = async (req, res) => {
  res.status(201).json(await save(new Task(), req.body || {}));
};

const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  const body = req.body || {};
  const admin = req.user.role === "Admin";
  if (!admin && !task.assignedTo.equals(req.user._id)) {
    return res.status(403).json({ message: "Not your task" });
  }
  const statusOnly = Object.keys(body).join() === "status";
  if (!admin && !statusOnly) return res.status(403).json({ message: "You can only change status" });
  if (statusOnly && body.status === "Completed" && task.status === "Completed") {
    return res.status(400).json({ message: "Task is already completed" });
  }
  res.json(await save(task, body));
};

const deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
