import { useState } from "react";

function InputTask({ setTasks }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const addTask = async () => {
    try {
      const response = await fetch(
        "https://todo-redev.onrender.com/api/todos",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            title: value,
          }),
        },
        
      );
      const data = await response.json()
      setTasks((prevTasks) => [...prevTasks, data])
    } catch (error) {
      setError(error);
    }
  };

  const handleClick = () => {
    const trimmed = value.trim();
    if (trimmed.length == 0) {
      alert("поле ввода не может быть пустым и состоящим из пробелов");
    } else {
      addTask();
      setValue("");
    }
  };

  return (
    <>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <input value={value} onChange={handleChange} />
        <button onClick={handleClick}>add</button>
      </div>
    </>
  );
}

export default InputTask;
