import KanbanProvider from "../context/KanbanProvider";
import { useAuth } from "../hooks/useAuth";
import AuthForm from "./AuthForm";
import KanbanBoard from "./KanbanBoard";

export default function AppContent() {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-slate-600 font-medium">Loading...</p>
      </div>
    );
  }
  if (!user) {
    return <AuthForm />;
  }
  return (
    <KanbanProvider>
      <KanbanBoard />
    </KanbanProvider>
  );
}
