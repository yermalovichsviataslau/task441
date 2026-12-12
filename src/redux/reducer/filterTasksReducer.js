const initialValue = {
  value: "all",
};

const filterTasksReduce = (store = initialValue, action) => {
  switch (action.type) {
    case "setFilter":
      return { ...store, value: action.payload };
    default:
      return store;
  }
};

export default filterTasksReduce
