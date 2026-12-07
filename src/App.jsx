import { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import InputTask from "./components/InputTask";
import ToDoList from "./components/ToDoList";
import FilterTask from "./components/FilterTask";
import Clear from "./components/Clear";
import Count from "./components/Count";

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("tasks");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.isDone;
    if (filter === "done") return task.isDone;
    return true;
  });

  const deleteTask = (id) => {
    setTasks((tasks) => tasks.filter((item) => item.id !== id));
  };

  const isDoneChecked = (id) => {
    setTasks((tasks) =>
      tasks.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task,
      ),
    );
  };

  const editTitle = (id, newTitle) => {
    setTasks((tasks) =>
      tasks.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task,
      ),
    );
  };

  const deleteIsDone = () => {
  setTasks((tasks) => tasks.filter((task) => !task.isDone));
}
const count = tasks.filter((task) => task.isDone).length;

  return (
    <>
      <Header />
      <InputTask setTasks={setTasks} />
      <ToDoList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        isDoneChecked={isDoneChecked}
        editTitle={editTitle}
      />
      <FilterTask filter={filter} setFilter={setFilter} />
      <div>
        <Count count={count}/>
        <Clear deleteIsDone={deleteIsDone} />
      </div>
    </>
  );
}

export default App;
