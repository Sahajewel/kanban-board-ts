import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { logout } = useAuth();
  return (
    <div className="flex max-w-6xl items-center justify-between mx-auto bg-slate-400 my-10 px-5 py-3 rounded-xl">
      <h1 className="font-bold text-2xl ">Kanban Board</h1>
      <button
        onClick={logout}
        className="text-blue-500 bg-blue-200 px-3 py-2 rounded-2xl cursor-pointer transition hover:text-blue-600 "
      >
        Logout
      </button>
    </div>
  );
}
