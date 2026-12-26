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
      <form
        onSubmit={handleSubmit}
        className="bg-slate-100 mx-auto max-w-2xl p-4 "
      >
        <h1 className="text-center text-3xl font-bold py-3">Add Task Form</h1>
        <div>
          <label>Title</label>
          <input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError("");
            }}
            className="w-full border border-green-500 p-2 focus:border-black focus:outline-none my-4"
            placeholder="Title..."
          />
        </div>
        <div>
          <label>Description</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description..."
            className="w-full border border-green-500 p-2 focus:border-black focus:outline-none my-4"
          />
        </div>
        <div>
          <label>Status</label>
          <select
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
            className="w-full border border-green-500 p-2 focus:border-black focus:outline-none my-4"
          >
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div>
          <label>Priority</label>
          <select
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
            className="w-full border border-green-500 p-2 focus:border-black focus:outline-none my-4"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        {error && <p className="text-red-500">{error}</p>}
        <button
          className="w-full bg-blue-500 py-2 text-white rounded-2xl"
          type="submit"
        >
          Add Task
        </button>
      </form>
    </div>
  );
}
