const Project = require("../models/Project");
const Task = require("../models/Task");

const fields = ["name", "description", "startDate", "dueDate", "status", "members"];

const fail = (message) => Object.assign(new Error(message), { status: 400 });

const save = async (project, body = {}) => {
  fields.forEach((f) => body[f] !== undefined && project.set(f, body[f]));
  await project.validate();
  if (project.dueDate < project.startDate) throw fail("Due date cannot be before start date");
  const removed = await Task.exists({ project: project._id, assignedTo: { $nin: project.members } });
  if (removed) throw fail("Cannot remove a member who has tasks");
  return project.save();
};

const getProjects = async (req, res) => {
  const filter = req.user.role === "Admin" ? {} : { members: req.user._id };
  res.json(await Project.find(filter).populate("members", "name").sort("-createdAt"));
};

const createProject = async (req, res) => {
  res.status(201).json(await save(new Project(), req.body));
};

const updateProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json(await save(project, req.body));
};

const deleteProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  await Task.deleteMany({ project: project._id });
  await project.deleteOne();
  res.json({ message: "Project and its tasks deleted" });
};

module.exports = { getProjects, createProject, updateProject, deleteProject };
