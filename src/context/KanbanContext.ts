import { createContext } from "react";
import type { Task } from "../types/kanban.types";

export interface KanbanContextType {
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  setTasks: (tasks: Task[]) => void;
}
export const KanbanContext = createContext<KanbanContextType | undefined>(
  undefined,
);
