import KanbanBoard from "./components/KanbanBoard";
import KanbanProvider from "./context/KanbanProvider";

export default function App() {
  return (
    <KanbanProvider>
      <KanbanBoard />
    </KanbanProvider>
  );
}
