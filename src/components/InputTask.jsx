import { useDispatch, useSelector } from "react-redux";
import { changeTextAction, resetTextAction } from "../redux/actions/inputTextAction";
import { addTasksAction } from "../redux/actions/tasksActions";

function InputTask() {
  const dispatch = useDispatch()
  const { value } = useSelector((store) => store.text);

  const handleChange = (e) => {
    dispatch(changeTextAction(e))
  };

  const handleClick = () => {
    const trimmed = value.trim();
    if (trimmed.length == 0) {
      alert("поле ввода не может быть пустым и состоящим из пробелов");
    } else {
      dispatch(addTasksAction(value))
      dispatch(resetTextAction())
    }
  };

  return (
    <div>
      <input value={value} onChange={handleChange} />
      <button onClick={handleClick}>add</button>
    </div>
  );
}

export default InputTask;
