import { useKanban } from "../hooks/useKanban";
import { Trash2 } from "lucide-react";
import type { Task, TaskPriority, TaskStatus } from "../types/kanban.types";

interface CardProps {
  task: Task;
}

export default function Card({ task }: CardProps) {
  const { deleteTask } = useKanban();

  const priorityStyle: Record<TaskPriority, string> = {
    low: "bg-green-100 text-green-700",
    medium: "bg-amber-100 text-amber-700",
    high: "bg-red-100 text-red-700",
  };

  const statusStyle: Record<TaskStatus, string> = {
    todo: "bg-slate-100 text-slate-700",
    "in-progress": "bg-orange-100 text-orange-700",
    completed: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="w-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md flex flex-col gap-3">
      {/* Header: Title + Delete Button */}
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-base font-semibold text-slate-900 leading-snug">
          {task.title}
        </h2>
        <button
          type="button"
          onClick={() => deleteTask(task.id)}
          className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
          aria-label="Delete task"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-slate-600 line-clamp-3">
          {task.description}
        </p>
      )}

      {/* Footer: Status + Priority Badges */}
      <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyle[task.status]}`}
        >
          {task.status}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${priorityStyle[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>
    </div>
  );
}
