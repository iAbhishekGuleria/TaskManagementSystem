import { useEffect, useState } from "react";
import api from "../api";
import ProjectForm from "../components/ProjectForm";
import ProjectCard from "../components/ProjectCard";

const empty = { name: "", description: "", startDate: "", dueDate: "", status: "Pending", members: [] };

export default function Projects({ user }) {
  const admin = user.role === "Admin";
  const [projects, setProjects] = useState(null);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  const load = () => api("/projects").then(setProjects).catch((e) => setError(e.message));

  useEffect(() => {
    load();
    if (admin) api("/users").then(setUsers).catch((e) => setError(e.message));
  }, []);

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
      await api(form._id ? `/projects/${form._id}` : "/projects", form._id ? "PUT" : "POST", form);
      setForm(empty);
    });
  };

  const edit = (p) =>
    setForm({ ...p, startDate: p.startDate.slice(0, 10), dueDate: p.dueDate.slice(0, 10), members: p.members.map((m) => m._id) });

  return (
    <>
      {error && <p className="error">{error}</p>}
      {admin && (
        <ProjectForm form={form} setForm={setForm} users={users} onSubmit={submit} onCancel={() => setForm(empty)} />
      )}
      {!projects ? <p>Loading...</p> : projects.length === 0 ? <p>No projects yet.</p> : projects.map((p) => (
        <ProjectCard
          key={p._id}
          project={p}
          admin={admin}
          onEdit={edit}
          onDelete={(id) => run(() => api(`/projects/${id}`, "DELETE"))}
        />
      ))}
    </>
  );
}
