import { combineReducers, legacy_createStore  } from "redux";
import inputTextReducer from "./reducer/inputTextReducer";
import tasksReducer from "./reducer/tasksReducer";
import filterTasksReduce from "./reducer/filterTasksReducer";

const store = legacy_createStore(combineReducers({
  text: inputTextReducer,
  tasks: tasksReducer,
  filter: filterTasksReduce,
}))


export default store

