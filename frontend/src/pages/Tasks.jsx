import { useEffect, useState } from "react";
import api from "../api";
import TaskForm from "../components/TaskForm";
import TaskTable from "../components/TaskTable";
import { statuses, priorities, options } from "../constants";

const empty = { title: "", description: "", project: "", assignedTo: "", priority: "Medium", status: "Pending", dueDate: "" };

export default function Tasks({ user }) {
  const admin = user.role === "Admin";
  const [data, setData] = useState(null);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ search: "", status: "", priority: "", assignedTo: "", page: 1, limit: 10 });
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  const load = () =>
    api("/tasks?" + new URLSearchParams(filters)).then(setData).catch((e) => setError(e.message));

  useEffect(() => {
    load();
  }, [filters]);

  useEffect(() => {
    if (!admin) return;
    api("/projects").then(setProjects).catch((e) => setError(e.message));
    api("/users").then(setUsers).catch((e) => setError(e.message));
  }, []);

  const filter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value, page: 1 });

  const run = async (action) => {
    setError("");
    try {
      await action();
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    run(async () => {
      await api(form._id ? `/tasks/${form._id}` : "/tasks", form._id ? "PUT" : "POST", form);
      setForm(empty);
    });
  };

  const edit = (t) =>
    setForm({ ...t, project: t.project._id, assignedTo: t.assignedTo._id, dueDate: t.dueDate.slice(0, 10) });

  return (
    <>
      {error && <p className="error">{error}</p>}
      {admin && (
        <TaskForm form={form} setForm={setForm} projects={projects} onSubmit={submit} onCancel={() => setForm(empty)} />
      )}
      <div className="box">
        <input name="search" placeholder="Search title" value={filters.search} onChange={filter} />
        <select name="status" value={filters.status} onChange={filter}>
          <option value="">All status</option>
          {options(statuses)}
        </select>
        <select name="priority" value={filters.priority} onChange={filter}>
          <option value="">All priority</option>
          {options(priorities)}
        </select>
        {admin && (
          <select name="assignedTo" value={filters.assignedTo} onChange={filter}>
            <option value="">All users</option>
            {users.map((u) => <option key={u._id} value={u._id}>{u.name}</option>)}
          </select>
        )}
        <select name="limit" value={filters.limit} onChange={filter}>
          {[5, 10, 20].map((n) => <option key={n} value={n}>{n} per page</option>)}
        </select>
      </div>
      {!data ? <p>Loading...</p> : (
        <>
          <TaskTable
            tasks={data.tasks}
            admin={admin}
            onStatus={(id, status) => run(() => api(`/tasks/${id}`, "PUT", { status }))}
            onEdit={edit}
            onDelete={(id) => run(() => api(`/tasks/${id}`, "DELETE"))}
          />
          {data.total === 0 && <p>No tasks found.</p>}
          <button disabled={data.page <= 1} onClick={() => setFilters({ ...filters, page: data.page - 1 })}>Prev</button>
          <span> Page {data.page} of {data.pages} </span>
          <button disabled={data.page >= data.pages} onClick={() => setFilters({ ...filters, page: data.page + 1 })}>Next</button>
        </>
      )}
    </>
  );
}
