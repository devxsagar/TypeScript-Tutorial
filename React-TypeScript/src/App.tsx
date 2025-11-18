import AddToDo from "./components/AddToDo";
import ToDo from "./components/ToDo";

function App() {
  return (
    <main>
      <h1 className="main-heading">To-Do List with React and TypeScript</h1>

      <AddToDo />

      <ToDo />
      
    </main>
  );
}

export default App;
