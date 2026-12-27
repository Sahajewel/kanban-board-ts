import { useKanban } from "../hooks/useKanban";
import Column from "./Column";
import Form from "./Form";

export default function KanbanBoard() {
  const { tasks } = useKanban();

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">Kanban Board</h1>
        </div>

        <Form />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          <Column title="Todo" status="todo" tasks={tasks} />
          <Column title="In Progress" status="in-progress" tasks={tasks} />
          <Column title="Completed" status="completed" tasks={tasks} />
        </div>
      </div>
    </div>
  );
}
