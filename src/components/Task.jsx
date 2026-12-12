import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTasksAction, editTasksAction, isDoneTasksAction } from "../redux/actions/tasksActions";

function Task({ item }) {
  const dispatch = useDispatch();

  const deleteTask = (id) => {
    dispatch(deleteTasksAction(id));
  };

  const isDoneChecked = (id) => {
    dispatch(isDoneTasksAction(id));
  };

  const editTitle = (id, newTitle) => {
    dispatch(editTasksAction(id, newTitle));
  };

  const [isEdit, setIsEdit] = useState(false);
  const [editText, setEditText] = useState(item.title);
  const handleDownEnter = (e) => {
    if (e.key === "Enter") {
      editTitle(item.id, editText);
      setIsEdit((isEdit) => !isEdit);
    }
  };

  const handleSave = () => {
    const trimmed = editText.trim();
    if (trimmed) {
      editTitle(item.id, trimmed);
    }
    setIsEdit(false);
  };


  return (
    <div className="task">
      <input
        type="checkbox"
        checked={item.isDone}
        onChange={() => isDoneChecked(item.id)}
      />
      {isEdit ? (
        <>
        <input
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleDownEnter}
        />
        <button onClick={handleSave}>save</button>
        </>
        
      ) : (
        <p className={item.isDone ? "active" : ""}>{item.title}</p>
      )}
      <button
        onClick={() => {
          setEditText(item.title);
          setIsEdit((prev) => !prev);
        }}
      >
        edit
      </button>
      <button onClick={() => deleteTask(item.id)}>delete</button>
    </div>
  );
}

export default Task;
