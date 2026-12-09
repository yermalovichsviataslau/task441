import Header from "./Header";
import InputTask from "./InputTask";
import ToDoList from "./ToDoList";
import FilterTask from "./FilterTask";
import Count from "./Count";
import Clear from "./Clear";
import { useEffect, useState } from "react";

function Main() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const getAllTask = async () => {
      if (isSubmitting) return;
      setIsSubmitting(true);
      try {
        const response = await fetch(
          "https://todo-redev.onrender.com/api/todos",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
          },
        );
        const data = await response.json();
        setTasks(data.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
        setIsSubmitting(false);
      }
    };

    getAllTask();
  }, []);

  const updateIsCheck = async (id) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const response = await fetch(
        `https://todo-redev.onrender.com/api/todos/${id}/toggle`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        },
      );

      const data = await response.json();
      const updatedTask = data.data ?? data;

      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === id ? updatedTask : task)),
      );
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteTaskServer = async (id) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const response = await fetch(
        `https://todo-redev.onrender.com/api/todos/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({}),
        },
      );

      if (!response.ok) {
        throw new Error(`Ошибка удаления: ${response.status}`);
      }

      const text = await response.text();
      if (text) {
        JSON.parse(text);
      }

      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteTaskIsDone = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const completedTasks = tasks.filter((task) => task.completed);

      for (const task of completedTasks) {
        const response = await fetch(
          `https://todo-redev.onrender.com/api/todos/${task.id}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({}),
          },
        );

        if (!response.ok) {
          throw new Error(`Ошибка удаления: ${response.status}`);
        }

        const text = await response.text();
        if (text) {
          JSON.parse(text);
        }

        setTasks((prevTasks) => prevTasks.filter((t) => t.id !== task.id));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const editTaskServer = async (id, title) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const response = await fetch(
        `https://todo-redev.onrender.com/api/todos/${id}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title }),
        },
      );

      if (!response.ok) {
        throw new Error(`Ошибка редактирования: ${response.status}`);
      }

      const data = await response.json();
      const updatedTask = data.data ?? data;

      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === id ? updatedTask : task)),
      );
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const [filter, setFilter] = useState("all");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "done") return task.completed;
    return true;
  });

  const deleteTask = (id) => {
    deleteTaskServer(id);
  };

  const isDoneChecked = (id) => {
    updateIsCheck(id);
  };

  const editTitle = (id, newTitle) => {
    editTaskServer(id, newTitle);
  };

  const deleteIsDone = () => {
    deleteTaskIsDone();
  };
  const count = tasks.filter((task) => task.completed).length;

  return (
    <>
      <Header />
      <InputTask setTasks={setTasks} />

      <ToDoList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        isDoneChecked={isDoneChecked}
        editTitle={editTitle}
        loading={loading}
        disabled={loading || isSubmitting}
      />
      <FilterTask filter={filter} setFilter={setFilter} />
      <div>
        <Count count={count} />
        <Clear deleteIsDone={deleteIsDone} disabled={loading || isSubmitting} />
      </div>
    </>
  );
}

export default Main;
