import React, { useState } from "react";
import type { Task, TaskPriority, TaskStatus } from "../types/kanban.types";
import { useKanban } from "../hooks/useKanban";

export default function Form() {
  const { addTask } = useKanban();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [error, setError] = useState("");
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title must be required");
      return;
    }
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      createdAt: new Date().toISOString(),
    };
    addTask(newTask);
    setTitle("");
    setDescription("");
    setStatus("todo");
    setPriority("medium");
    setError("");
  };
  return (
    <div>
      <h1>Add Task Form</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError("");
            }}
            placeholder="Title..."
          />
        </div>
        <div>
          <label>Description</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description..."
          />
        </div>
        <div>
          <label>Status</label>
          <select onChange={(e) => setStatus(e.target.value as TaskStatus)}>
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div>
          <label>Priority</label>
          <select onChange={(e) => setPriority(e.target.value as TaskPriority)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        {error && <p className="text-red-500">{error}</p>}
        <button type="submit">Add Task</button>
      </form>
    </div>
  );
}
