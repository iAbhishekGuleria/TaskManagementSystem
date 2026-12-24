export default function ProjectCard({ project, admin, onEdit, onDelete }) {
  const remove = () => window.confirm("Delete project and its tasks?") && onDelete(project._id);

  return (
    <div className="box project">
      <h3>{project.name} - {project.status}</h3>
      <p>{project.description}</p>
      <p>{project.startDate.slice(0, 10)} to {project.dueDate.slice(0, 10)}</p>
      <p>Members: {project.members.map((m) => m.name).join(", ") || "None"}</p>
      {admin && (
        <>
          <button onClick={() => onEdit(project)}>Edit</button>
          <button onClick={remove}>Delete</button>
        </>
      )}
    </div>
  );
}
