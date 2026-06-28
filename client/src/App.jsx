import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // GET TASKS
  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ADD TASK
  const addTask = async () => {
    if (!title.trim()) {
      alert("Task cannot be empty");
      return;
    }

    await axios.post(API, { title });
    setTitle("");
    fetchTasks();
  };

  // DELETE
  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  // UPDATE
  const updateTask = async (id, oldTitle) => {
    const newTitle = prompt("Edit task:", oldTitle);

    if (!newTitle || !newTitle.trim()) return;

    await axios.put(`${API}/${id}`, { title: newTitle });
    fetchTasks();
  };

  return (
    <div className="container">
      <div className="card">
        <h1>📝 Task Tracker</h1>

        <div className="inputBox">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your task..."
          />
          <button onClick={addTask}>Add</button>
        </div>

        <div className="taskList">
          {tasks.length === 0 ? (
            <p className="empty">No tasks found</p>
          ) : (
            tasks.map((task) => (
              <div key={task._id} className="task">
                <span>{task.title}</span>

                <div className="btns">
                  <button
                    className="edit"
                    onClick={() => updateTask(task._id, task.title)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* STYLE */}
      <style>{`
        body {
          margin: 0;
          font-family: Arial;
          background: #f4f6f8;
        }

        .container {
          display: flex;
          justify-content: center;
          padding: 20px;
        }

        .card {
          width: 100%;
          max-width: 500px;
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        h1 {
          text-align: center;
        }

        .inputBox {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        input {
          flex: 1;
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 8px;
        }

        button {
          padding: 10px 15px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }

        .inputBox button {
          background: #28a745;
          color: white;
        }

        .task {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px;
          border: 1px solid #eee;
          margin-bottom: 10px;
          border-radius: 8px;
        }

        .btns {
          display: flex;
          gap: 5px;
        }

        .edit {
          background: #007bff;
          color: white;
        }

        .delete {
          background: #dc3545;
          color: white;
        }

        .empty {
          text-align: center;
          color: gray;
        }

        /* RESPONSIVE */
        @media (max-width: 600px) {
          .inputBox {
            flex-direction: column;
          }

          .task {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }

          .btns {
            width: 100%;
            justify-content: space-between;
          }
        }
      `}</style>
    </div>
  );
}

export default App;