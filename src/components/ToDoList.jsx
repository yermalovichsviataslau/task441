import Task from "./Task";


function ToDoList({ tasks, deleteTask, isDoneChecked, editTitle}) {
  return (
    <div className="task-list">
      {tasks.length === 0 && <p>pusto</p>}
      {tasks.map((item) => (
        <Task key={item.id} task={item} deleteTask={deleteTask} isDoneChecked={isDoneChecked} editTitle={editTitle}/>
      ))}
    </div>
  );
}

export default ToDoList;
