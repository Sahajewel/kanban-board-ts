import { useContext } from "react";
import { KanbanContext } from "../context/KanbanContext";

export const useKanban = () => {
  const context = useContext(KanbanContext);
  if (!context) {
    throw new Error("useKanban must be used within a kanban provider");
  }
  return context;
};
