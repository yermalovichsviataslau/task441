const initialValue = {
  value: [{ id: 1, title: "ghhghgh", isDone: false }],
};

const tasksReducer = (store = initialValue, action) => {
  switch (action.type) {
    case "add":
      return { ...store, value: [...store.value, {
        id: crypto.randomUUID(),
        title: action.payload,
        isDone: false

      }] };
    case "delete":
      return { ...store, value: store.value.filter(item => item.id !== action.payload) };
    case "deleteAllIsDone":
      return { ...store, value: store.value.filter(item => !item.isDone)};
    case "isDone":
      return { ...store, value:  store.value.map(item=> item.id === action.payload ? {...item, isDone: !item.isDone} : item)};
    case "edit":
      return { ...store, value: store.value.map(item => item.id === action.payload.id ? {...item, title: action.payload.title} : item)};
    default:
      return store;
  }
};

export default tasksReducer;
