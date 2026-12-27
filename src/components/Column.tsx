import { CircleCheck, Clock, ListTodo } from "lucide-react";
import type { Task, TaskStatus } from "../types/kanban.types";
import Card from "./Card";

interface ColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
}
const columnIcons = {
  todo: ListTodo,
  "in-progress": Clock,
  completed: CircleCheck,
};

export default function Column({ title, status, tasks }: ColumnProps) {
  const filteredTasks = tasks.filter((task) => task.status === status);
  const Icon = columnIcons[status];
  return (
    <div className="flex flex-col rounded-2xl bg-slate-50 border border-slate-200 p-4 min-h-80">
      {/* Column Header: Title + Task Count */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
        <div className="flex  items-center gap-2">
          <Icon />
          <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        </div>
        <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
          {filteredTasks.length}
        </span>
      </div>

      {/* Cards List */}
      <div className="flex flex-col gap-3 flex-1">
        {filteredTasks.map((task) => (
          <Card key={task.id} task={task} />
        ))}

        {filteredTasks.length === 0 && (
          <div className="flex-1 flex items-center justify-center rounded-xl border-2 border-dashed border-slate-200 p-6 text-center">
            <p className="text-sm text-slate-400">No tasks yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
