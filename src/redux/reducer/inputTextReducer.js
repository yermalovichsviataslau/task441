const initialValue = {
  value: "",
};

const inputTextReducer = (store = initialValue, action) => {
  switch (action.type) {
    case "change":
      return { ...store, value: action.payload };
    case "reset":
      return { ...store, value: "" };

    default:
      return store;
  }
};

export default inputTextReducer;
