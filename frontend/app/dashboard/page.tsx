"use client";

import { useEffect, useState } from "react";

interface Task {
  _id: string;
  title: string;
  description: string;
  completed: boolean;
  userId: string;
}

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  // GET TASKS
  const getTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login first");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tasks`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setTasks(data);
        setMessage("");
      } else {
        setMessage(data.message || "Failed to get tasks");
      }
    } catch (error) {
      setMessage("Cannot connect to backend");
    }
  };

  // LOAD TASKS
  useEffect(() => {
    getTasks();
  }, []);

  // CREATE TASK
  const createTask = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!title.trim()) {
      setMessage("Task title is required");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login first");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tasks`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            description,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Task created successfully");
        setTitle("");
        setDescription("");
        getTasks();
      } else {
        setMessage(data.message || "Failed to create task");
      }
    } catch (error) {
      setMessage("Cannot connect to backend");
    }
  };

  // UPDATE TASK
  const updateTask = async (id: string) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login first");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            completed: true,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Task completed successfully");
        getTasks();
      } else {
        setMessage(data.message || "Failed to update task");
      }
    } catch (error) {
      setMessage("Cannot connect to backend");
    }
  };

  // DELETE TASK
  const deleteTask = async (id: string) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login first");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Task deleted successfully");
        getTasks();
      } else {
        setMessage(data.message || "Failed to delete task");
      }
    } catch (error) {
      setMessage("Cannot connect to backend");
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <main>
      <h1>Task Manager Dashboard</h1>

      <button onClick={logout}>
        Logout
      </button>

      <hr />

      {message && <p>{message}</p>}

      <h2>Create Task</h2>

      <form onSubmit={createTask}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br />
        <br />

        <textarea
          placeholder="Task description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <br />
        <br />

        <button type="submit">
          Create Task
        </button>
      </form>

      <hr />

      <h2>Your Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        tasks.map((task) => (
          <div key={task._id}>
            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>
              Status:{" "}
              {task.completed
                ? "Completed"
                : "Pending"}
            </p>

            {!task.completed && (
              <button
                onClick={() =>
                  updateTask(task._id)
                }
              >
                Complete
              </button>
            )}

            {" "}

            <button
              onClick={() =>
                deleteTask(task._id)
              }
            >
              Delete
            </button>

            <hr />
          </div>
        ))
      )}
    </main>
  );
}