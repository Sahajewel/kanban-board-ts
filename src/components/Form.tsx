import React, { useState } from "react";
import type { Task, TaskPriority, TaskStatus } from "../types/kanban.types";
import { useKanban } from "../hooks/useKanban";
import Navbar from "./Navbar";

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

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none";

  return (
    <div>
      <Navbar />
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5"
      >
        <div className="border-b border-slate-100 pb-3">
          <h2 className="text-xl font-bold text-slate-900">Add Task</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Create a new card and assign its column and priority.
          </p>
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <label
            htmlFor="task-title"
            className="block text-sm font-medium text-slate-700"
          >
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="task-title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError("");
            }}
            className={inputClass}
            placeholder="e.g. Set up PostgreSQL schema"
          />
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label
            htmlFor="task-description"
            className="block text-sm font-medium text-slate-700"
          >
            Description
          </label>
          <textarea
            id="task-description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional details or acceptance criteria..."
            className={`${inputClass} resize-none`}
          />
        </div>

        {/* Status + Priority */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="task-status"
              className="block text-sm font-medium text-slate-700"
            >
              Status
            </label>
            <select
              id="task-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
              className={inputClass}
            >
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="task-priority"
              className="block text-sm font-medium text-slate-700"
            >
              Priority
            </label>
            <select
              id="task-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              className={inputClass}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
            {error}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.99] cursor-pointer"
        >
          Add Task
        </button>
      </form>
    </div>
  );
}
