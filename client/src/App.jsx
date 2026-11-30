import { useState, useEffect } from "react";
import "./App.css";

function Icon({ children, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function EditIcon() {
  return (
    <Icon>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </Icon>
  );
}

// Empty circle: task is pending (click to complete)
function PendingIcon() {
  return (
    <Icon size={18}>
      <circle cx="12" cy="12" r="9" />
    </Icon>
  );
}

// Green filled circle with a tick: task is done (click to reopen)
function DoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#16a34a" />
      <polyline
        points="7.5 12.5 10.5 15.5 16.5 9"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <Icon>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </Icon>
  );
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  function addTask(e) {
    e.preventDefault();
    fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title, priority: priority, due_date: dueDate }),
    })
      .then((res) => res.json())
      .then((task) => {
        setTasks([task, ...tasks]);
        setTitle("");
        setPriority("medium");
        setDueDate("");
      });
  }

  function toggleDone(t) {
    // Send a PUT request to update this task in the database.
    // Preserve the existing title, priority, and due date, but reverse its done value.
    fetch("/api/tasks/" + t.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: t.title, priority: t.priority, due_date: t.due_date, done: !t.done }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((x) => (x.id === updated.id ? updated : x)));
      });
  }

  function saveEdit(t) {
    fetch("/api/tasks/" + t.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle, priority: t.priority, due_date: t.due_date, done: t.done }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((x) => (x.id === updated.id ? updated : x)));
        setEditingId(null);
      });
  }

  function deleteTask(id) {
    fetch("/api/tasks/" + id, { method: "DELETE" }).then(() => {
      setTasks(tasks.filter((x) => x.id !== id));
      setConfirmDeleteId(null);
    });
  }

  let shown = tasks;
  if (filter === "active") shown = tasks.filter((t) => !t.done);
  if (filter === "done") shown = tasks.filter((t) => t.done);

  const total = tasks.length;
  const pending = tasks.filter((t) => !t.done).length;
  const completed = total - pending;

  return (
    <div className="app">
      <h1>Task tracker</h1>

      <div className="summary">
        <div className="card">
          <span className="card-label">Total</span>
          <span className="card-number">{total}</span>
        </div>
        <div className="card card-pending">
          <span className="card-label">Pending</span>
          <span className="card-number">{pending}</span>
        </div>
        <div className="card card-done">
          <span className="card-label">Completed</span>
          <span className="card-number">{completed}</span>
        </div>
      </div>

      <form className="add-form" onSubmit={addTask}>
        <input
          className="task-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a task"
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        <button type="submit" className="btn-primary">Add</button>
      </form>

      <div className="filters">
        <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>All</button>
        <button className={filter === "active" ? "active" : ""} onClick={() => setFilter("active")}>Active</button>
        <button className={filter === "done" ? "active" : ""} onClick={() => setFilter("done")}>Done</button>
      </div>

      <div className="table-wrap">
        <table className="task-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Priority</th>
              <th>Due</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((t) => {
              const isEditing = editingId === t.id;
              const isConfirming = confirmDeleteId === t.id;

              let rowClass = "";
              if (isEditing) rowClass = "edit-row";
              else if (isConfirming) rowClass = "delete-row";
              else if (t.done) rowClass = "done-row";

              return (
                <tr key={t.id} className={rowClass}>
                  <td>
                    {isEditing ? (
                      <input
                        className="edit-input"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                      />
                    ) : (
                      t.title
                    )}
                  </td>
                  <td className={"priority " + t.priority}>{t.priority}</td>
                  <td>{t.due_date}</td>

                  {isConfirming ? (
                    <td colSpan="2">
                      <div className="actions">
                        <span className="confirm-text">Delete?</span>
                        <button className="btn-danger" onClick={() => deleteTask(t.id)}>Yes</button>
                        <button onClick={() => setConfirmDeleteId(null)}>No</button>
                      </div>
                    </td>
                  ) : (
                    <>
                      <td>
                        <span className={"badge " + (t.done ? "badge-done" : "badge-pending")}>
                          {t.done ? "Completed" : "Pending"}
                        </span>
                      </td>
                      <td>
                        {isEditing ? (
                          <div className="actions">
                            <button className="btn-primary" onClick={() => saveEdit(t)}>Save</button>
                            <button onClick={() => setEditingId(null)}>Cancel</button>
                          </div>
                        ) : (
                          <div className="actions">
                            <button
                              className="icon-btn"
                              title="Edit"
                              aria-label="Edit task"
                              onClick={() => {
                                setConfirmDeleteId(null);
                                setEditingId(t.id);
                                setEditTitle(t.title);
                              }}
                            >
                              <EditIcon />
                            </button>
                            <button
                              className="icon-btn"
                              title={t.done ? "Reopen" : "Complete"}
                              aria-label={t.done ? "Reopen task" : "Complete task"}
                              onClick={() => toggleDone(t)}
                            >
                              {t.done ? <DoneIcon /> : <PendingIcon />}
                            </button>
                            <button
                              className="icon-btn btn-delete"
                              title="Delete"
                              aria-label="Delete task"
                              onClick={() => {
                                setEditingId(null);
                                setConfirmDeleteId(t.id);
                              }}
                            >
                              <TrashIcon />
                            </button>
                          </div>
                        )}
                      </td>
                    </>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}