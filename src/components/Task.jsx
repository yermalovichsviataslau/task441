import { useState } from "react";

function Task({ task, deleteTask, isDoneChecked, editTitle }) {
  const [isEdit, setIsEdit] = useState(false);
  const [editText, setEditText] = useState(task.title)
  const handleDownEnter =(e)=>{
    if(e.key === 'Enter'){
        editTitle(task.id, editText)
        setEditText('')
        setIsEdit(isEdit => !isEdit )
    }
  }
  return (
    <div className="task">
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => isDoneChecked(task.id)}
      />
      {isEdit ? (
        <input value={editText} onChange={e => setEditText(e.target.value)} onKeyDown={handleDownEnter}/>
      ) : (
        <p className={task.isDone ? "active" : ""}>{task.title}</p>
      )}
      <button onClick={() => setIsEdit((isEdit) => !isEdit)}>edit</button>
      <button onClick={() => deleteTask(task.id)}>delete</button>
    </div>
  );
}

export default Task;
