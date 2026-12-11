import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  // Get all tasks from the server
  const loadTasks = async () => {
    try {
      const res = await axios.get(API);
      setTasks(res.data);
      setError("");
    } catch {
      setError("Can't reach the server. Is it running on port 5000?");
    }
  };

  // Runs once, when the page first opens
  useEffect(() => {
    loadTasks();
  }, []);

  // Runs when you click Add or press Enter (the form's submit event)
  const addTask = async (e) => {
    e.preventDefault(); // stops the page from reloading
    if (!title.trim()) return;
    try {
      await axios.post(API, { title: title.trim() });
      setTitle("");
      loadTasks();
    } catch {
      setError("Couldn't add the task. Try again.");
    }
  };

  const toggleTask = async (id) => {
    try {
      await axios.put(`${API}/${id}`);
      loadTasks();
    } catch {
      setError("Couldn't update the task. Try again.");
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      loadTasks();
    } catch {
      setError("Couldn't delete the task. Try again.");
    }
  };

  const doneCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="page">
      <div className="card">
        <h1>My tasks</h1>
        <p className="subtitle">
          {doneCount} of {tasks.length} done
        </p>

        <form className="add-form" onSubmit={addTask}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a task"
          />
          <button type="submit">Add</button>
        </form>

        {error && <p className="error">{error}</p>}

        <ul className="task-list">
          {tasks.map((task) => (
            <li className="task" key={task._id}>
              <button
                className={`check ${task.completed ? "checked" : ""}`}
                onClick={() => toggleTask(task._id)}
                aria-label="Mark task done or not done"
              >
                {task.completed ? "✓" : ""}
              </button>

              <span
                className={`task-title ${task.completed ? "done" : ""}`}
                onClick={() => toggleTask(task._id)}
              >
                {task.title}
              </span>

              <button
                className="delete"
                onClick={() => deleteTask(task._id)}
                aria-label="Delete task"
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && !error && (
          <p className="empty">No tasks yet. Add your first one above.</p>
        )}
      </div>
    </div>
  );
}

export default App;