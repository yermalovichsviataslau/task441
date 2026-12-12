import { useSelector } from "react-redux";
import Task from "./Task";

function ToDoList() {
  const tasks = useSelector((store) => store.tasks.value);
  const filter = useSelector((store) => store.filter.value);

  const filteredTasks = tasks.filter((item) => {
    if (filter === "active") return !item.isDone;
    if (filter === "done") return item.isDone;
    return true;
  });

  return (
    <div className="task-list">
      {filteredTasks.length === 0 && <p>pusto</p>}
      {filteredTasks.map((item) => (
        <Task key={item.id} item={item} />
      ))}
    </div>
  );
}

export default ToDoList;