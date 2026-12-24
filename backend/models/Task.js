const { Schema, model } = require("mongoose");

module.exports = model("Task", new Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  project: { type: Schema.Types.ObjectId, ref: "Project", required: true },
  assignedTo: { type: Schema.Types.ObjectId, ref: "User", required: true },
  priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
  status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
  dueDate: { type: Date, required: true }
}, { timestamps: true }));
