import { statuses, priorities, options } from "../constants";

export default function TaskForm({ form, setForm, projects, onSubmit, onCancel }) {
  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value, ...(e.target.name === "project" && { assignedTo: "" }) });

  const members = projects.find((p) => p._id === form.project)?.members || [];

  return (
    <form className="box" onSubmit={onSubmit}>
      <input name="title" placeholder="Task title" value={form.title} onChange={change} required />
      <input name="description" placeholder="Description" value={form.description} onChange={change} />
      <select name="project" value={form.project} onChange={change} required>
        <option value="">Select project</option>
        {projects.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
      </select>
      <select name="assignedTo" value={form.assignedTo} onChange={change} required>
        <option value="">Assign to</option>
        {members.map((m) => <option key={m._id} value={m._id}>{m.name}</option>)}
      </select>
      <select name="priority" value={form.priority} onChange={change}>{options(priorities)}</select>
      <select name="status" value={form.status} onChange={change}>{options(statuses)}</select>
      <input type="date" name="dueDate" value={form.dueDate} onChange={change} required />
      <button>{form._id ? "Update" : "Create"}</button>
      {form._id && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
