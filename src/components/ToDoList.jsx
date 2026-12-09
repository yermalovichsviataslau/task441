import Task from "./Task";


function ToDoList({ tasks, deleteTask, isDoneChecked, editTitle, loading, disabled}) {
  return (
    <div className="task-list">
      {loading&& <p>Loading...</p>}
      
      {tasks.length === 0 && !loading && <p>pusto</p>}
      {!loading && tasks.map((item) => (
        <Task key={item.id} task={item} deleteTask={deleteTask} isDoneChecked={isDoneChecked} editTitle={editTitle} disabled={disabled}/>
      ))}
    </div>
  );
}

export default ToDoList;
