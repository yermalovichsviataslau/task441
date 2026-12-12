export const addTasksAction = (value) => {
  return {
    type: "add",
    payload: {
      id: crypto.randomUUID(),
      title: value,
      isDone: false,
    },
  };
};
export const deleteTasksAction = (id) => {
  return { type: "delete", payload: id };
};
export const deleteAllIsDoneTasksAction = (id) => {
  return { type: "deleteAllIsDone", payload: id };
};
export const editTasksAction = (id, newTitle) => {
  return { type: "edit", payload: { id: id, title: newTitle } };
};
export const isDoneTasksAction = (id) => {
  return { type: "isDone", payload: id };
};
