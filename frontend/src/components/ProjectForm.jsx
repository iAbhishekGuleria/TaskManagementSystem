import { options, statuses } from "../constants";

export default function ProjectForm({ form, setForm, users, onSubmit, onCancel }) {
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const toggle = (id) => {
    const members = form.members.includes(id) ? form.members.filter((m) => m !== id) : [...form.members, id];
    setForm({ ...form, members });
  };

  return (
    <form className="box" onSubmit={onSubmit}>
      <input name="name" placeholder="Project name" value={form.name} onChange={change} required />
      <input name="description" placeholder="Description" value={form.description} onChange={change} />
      <label>Start <input type="date" name="startDate" value={form.startDate} onChange={change} required /></label>
      <label>Due <input type="date" name="dueDate" value={form.dueDate} min={form.startDate} onChange={change} required /></label>
      <select name="status" value={form.status} onChange={change}>
        {options(statuses)}
      </select>
      <div>
        Members:
        {users.map((u) => (
          <label key={u._id}>
            <input type="checkbox" checked={form.members.includes(u._id)} onChange={() => toggle(u._id)} /> {u.name}
          </label>
        ))}
      </div>
      <button>{form._id ? "Update" : "Create"}</button>
      {form._id && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
