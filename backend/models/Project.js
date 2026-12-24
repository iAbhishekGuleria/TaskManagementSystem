const { Schema, model } = require("mongoose");

module.exports = model("Project", new Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  startDate: { type: Date, required: true },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
  members: [{ type: Schema.Types.ObjectId, ref: "User" }]
}, { timestamps: true }));
