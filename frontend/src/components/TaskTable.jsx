import { statuses, options } from "../constants";

export default function TaskTable({ tasks, admin, onStatus, onEdit, onDelete }) {
  return (
    <div className="table">
      <table>
        <thead>
          <tr><th>Title</th><th>Project</th><th>User</th><th>Priority</th><th>Due</th><th>Created</th><th>Status</th>{admin && <th>Action</th>}</tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t._id}>
              <td>{t.title}<br /><small>{t.description}</small></td>
              <td>{t.project?.name}</td>
              <td>{t.assignedTo?.name}</td>
              <td>{t.priority}</td>
              <td>{t.dueDate.slice(0, 10)}</td>
              <td>{t.createdAt.slice(0, 10)}</td>
              <td>
                <select value={t.status} onChange={(e) => onStatus(t._id, e.target.value)}>
                  {options(statuses)}
                </select>
              </td>
              {admin && (
                <td>
                  <button onClick={() => onEdit(t)}>Edit</button>
                  <button onClick={() => window.confirm("Delete task?") && onDelete(t._id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
