import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import api from "../lib/api";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import { isAuthenticated } from "../utils/auth";

export default function Dashboard() {
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    if (!isAuthenticated()) router.push("/");
    else fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        const res = await api.put(`/tasks/${editing._id}`, {
          title,
          description,
        });
        setTasks((prev) =>
          prev.map((t) => (t._id === res.data._id ? res.data : t))
        );
        setEditing(null);
      } else {
        const res = await api.post("/tasks", { title, description });
        setTasks((prev) => [res.data, ...prev]);
      }
      setTitle("");
      setDescription("");
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  };

  return (
    <>
      <Navbar />
      <main className="center-wrapper flex-col">
        <div className="card w-full max-w-3xl text-center">
          <h1 className="text-3xl mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Your Tasks
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col items-center gap-3 mb-8">
            <input
              placeholder="Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              rows="3"
              placeholder="Task Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <button className="btn-gradient">
              {editing ? "Update Task" : "Create Task"}
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={setEditing}
                onDelete={deleteTask}
              />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
