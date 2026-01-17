"use client";

import axios from "axios";
import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/tasks";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description,setDiscription] =useState(" ")
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editStatus, setEditStatus] = useState("pending");



  const getTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(API_URL);
      const data = await res.json()
      setTasks(data);
      console.log("tasks", tasks)
    } catch (err) {
      setError("Failed to load tasks");
    }

    setLoading(false);
  };


  const createTask = async () => {
    if (!title) return;

    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          status: "pending",
        }),
      });

      setTitle("");
      setDiscription("");
      getTasks();
    } catch (err) {
      setError("Failed to create task");
    }
  };


  const completeTask = async (id: any) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "completed" }),
      });

      getTasks();
    } catch (err) {
      setError("Failed to update task");
    }
  };


  const deleteTask = async (id: any) => {
    try {
      await axios(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      getTasks();
    } catch (err) {
      setError("Failed to delete task");
    }
  };

  const editTask = async () => {
    try {
      await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle,
          description: editDescription,
          status: editStatus,
        }),
      });

      setShowModal(false);
      getTasks();
    } catch (error) {
      setError("Failed to edit task");
    }
  };


  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div>
      <h2>Task Manager</h2>


      <div>
        <input
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDiscription(e.target.value)}
        />
        <button onClick={createTask}>Add</button>
      </div>


      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}


      {tasks.map((task: any) => (
        <div key={task._id} className="task">
          <p>
            {task.title} -{" "}
            {task.description} -{" "}
            <b>{task.status}</b>
          </p>

          {task.status !== "completed" && (
            <button onClick={() => completeTask(task._id)}>
              Complete
            </button>
          )}

          <button onClick={() => deleteTask(task._id)}>
            Delete
          </button>

          <button
            onClick={() => {
              setEditId(task._id);
              setEditTitle(task.title);
              setEditDescription(task.description || "");
              setEditStatus(task.status);
              setShowModal(true);
            }}
          >
            Edit
          </button>

        </div>
      ))}

      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              width: "300px",
            }}
          >
            <h3>Edit Task</h3>

            <input
              placeholder="Title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />

            <br /><br />

            <textarea
              placeholder="Description"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
            />

            <br /><br />

            <select
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>

            <br /><br />

            <button onClick={editTask}>Save</button>
            <button onClick={() => setShowModal(false)}>Cancel</button>
          </div>
        </div>
      )}

    </div>


  );
}
