import { useEffect, useMemo, useReducer, type ReactNode } from "react";
import type { Task, TaskAction } from "../types/kanban.types";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { KanbanContext, type KanbanContextType } from "./KanbanContext";

function kanbanReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case "ADD_TASK": {
      return [...state, action.payload];
    }
    case "UPDATE_TASK": {
      return state.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );
    }
    case "DELETE_TASK": {
      return state.filter((item) => item.id !== action.payload);
    }
    case "SET_TASKS":
      return action.payload;
    default:
      return state;
  }
}

export default function KanbanProvider({ children }: { children: ReactNode }) {
  const [storedValue, setStoredValue] = useLocalStorage<Task[]>(
    "kanban-boards",
    [],
  );

  const [tasks, dispatch] = useReducer(kanbanReducer, storedValue);

  useEffect(() => {
    setStoredValue(tasks);
  }, [tasks, setStoredValue]);

  const value: KanbanContextType = useMemo(
    () => ({
      addTask: (task: Task) => {
        dispatch({ type: "ADD_TASK", payload: task });
      },
      updateTask: (task: Task) => {
        dispatch({ type: "UPDATE_TASK", payload: task });
      },
      setTasks: (tasks: Task[]) => {
        dispatch({ type: "SET_TASKS", payload: tasks });
      },
      deleteTask: (id: string) => {
        dispatch({ type: "DELETE_TASK", payload: id });
      },
      tasks,
    }),
    [tasks],
  );

  return (
    <KanbanContext.Provider value={value}>{children}</KanbanContext.Provider>
  );
}
