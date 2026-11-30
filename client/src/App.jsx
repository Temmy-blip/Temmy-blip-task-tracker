import { useState, useEffect } from "react";
import "./App.css";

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
                              onClick={() => {
                                setConfirmDeleteId(null);
                                setEditingId(t.id);
                                setEditTitle(t.title);
                              }}
                            >
                              Edit
                            </button>
                            <button onClick={() => toggleDone(t)}>
                              {t.done ? "Reopen" : "Complete"}
                            </button>
                            <button
                              className="btn-delete"
                              onClick={() => {
                                setEditingId(null);
                                setConfirmDeleteId(t.id);
                              }}
                            >
                              Delete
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