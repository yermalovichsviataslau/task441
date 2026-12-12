import "./App.css";
import Header from "./components/Header";
import InputTask from "./components/InputTask";
import ToDoList from "./components/ToDoList";
import FilterTask from "./components/FilterTask";
import Clear from "./components/Clear";

function App() {
  return (
    <>
      <Header />
      <InputTask />
      <ToDoList />
      <FilterTask />
      <div>
        <Clear />
      </div>
    </>
  );
}

export default App;
