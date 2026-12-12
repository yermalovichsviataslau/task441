import { useDispatch } from "react-redux";
import { deleteAllIsDoneTasksAction } from "../redux/actions/tasksActions";

function Clear() {
  const dispatch = useDispatch()

  const deleteIsDone = (id) => {
      dispatch(deleteAllIsDoneTasksAction(id));
    };
  
  return (
    <button type="button" onClick={deleteIsDone}>
      clear is done task
    </button>
  );
}

export default Clear;