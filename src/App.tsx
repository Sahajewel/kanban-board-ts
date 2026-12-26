import Card from "./components/Card";
import Form from "./components/Form";
import KanbanProvider from "./context/KanbanProvider";

export default function App() {
  return (
    <KanbanProvider>
      <div>
        <h1 className="text-red-500">Kanban Board</h1>
        <Form />
        <Card />
      </div>
    </KanbanProvider>
  );
}
