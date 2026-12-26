import { useKanban } from "../hooks/useKanban";
import { Trash2 } from "lucide-react";

export default function Card() {
  const { tasks, deleteTask } = useKanban();

  const priorityStyle = {
    low: "bg-green-100 text-green-700",
    medium: "bg-yellow-100 text-yellow-700",
    high: "bg-red-100 text-red-700",
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {tasks.map((task) => (
        <div key={task.id} className="  mx-auto bg-slate-200 p-3 ">
          <h1>{task.title}</h1>
          <p>{task.description}</p>
          <p>{task.status}</p>
          <p className={`${priorityStyle[task.priority]}`}>{task.priority}</p>
          <button onClick={() => deleteTask(task.id)}>
            <Trash2 />
          </button>
        </div>
      ))}
      {tasks.length === 0 && <p>No task yet</p>}
    </div>
  );
}
