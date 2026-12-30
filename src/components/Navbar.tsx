import { useRef, type ChangeEvent } from "react";
import { useAuth } from "../hooks/useAuth";
import { useKanban } from "../hooks/useKanban";

export default function Navbar() {
  const { logout } = useAuth();
  const { tasks, setTasks } = useKanban();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `kanban-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();

    URL.revokeObjectURL(url);
  };

  const handleImportJSON = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsedData = JSON.parse(text);

      if (!Array.isArray(parsedData)) {
        alert("Invalid JSON format! Expected an array of tasks.");
        return;
      }

      setTasks(parsedData);
      alert("Tasks imported successfully!");
    } catch {
      alert("Failed to import JSON. Please check the file.");
    } finally {
      e.target.value = "";
    }
  };

  return (
    <div className="flex max-w-6xl items-center justify-between mx-auto bg-slate-400 my-10 px-5 py-3 rounded-xl">
      <h1 className="font-bold text-2xl">Kanban Board</h1>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleExportJSON}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          Export JSON
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          Import JSON
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleImportJSON}
          className="hidden"
        />

        <button
          type="button"
          onClick={logout}
          className="text-blue-500 bg-blue-200 px-3 py-2 rounded-2xl cursor-pointer transition hover:text-blue-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
