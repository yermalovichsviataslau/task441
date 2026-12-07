import { useState } from "react";

function InputTask({ setTasks }) {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const handleClick = () => {
    const trimmed = value.trim();
    if (trimmed.length == 0) {
      alert("поле ввода не может быть пустым и состоящим из пробелов");
    } else {
      setTasks((tasks) => [
        ...tasks,
        {
          id: crypto.randomUUID(),
          title: trimmed,
          isDone: false,
        },
      ]);
      setValue("");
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
