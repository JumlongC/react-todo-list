import { useEffect, useState } from "react";
import NewTask from "../components/NewTask";
import TodoItem from "../components/TodoItem";
import Spinner from "../components/Spinner";
import { toast } from "react-toastify";

const HomePage = () => {
  const [todos, setTodos] = useState([]);
  function delay() {
    return new Promise((resolve) => setTimeout(resolve, 500));
  }

  const [loading, setLoading] = useState(false);
  const addTask = async (task) => {
    setLoading(true);
    setTodos((prevTodos) => [...prevTodos, task]);
    await delay();
    setLoading(false);
    toast.success("Task added successfully!");
  };

  const deleteTask = (id) => {
    setTodos((prevTodos) => prevTodos.filter((_, i) => i !== id));
    toast.success("Task deleted successfully!");
  };

  const updateTask = (task, id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo, i) => (i === id ? task : todo))
    );
    toast.success("Task updated successfully!");
  };

  // JSON API data fetching
  useEffect(() => {
    const fetchTodos = async () => {
      setLoading(true);
      const response = await fetch("https://jsonplaceholder.typicode.com/todos");
      const data = await response.json();
      setTodos(data);
      setLoading(false);
    };
    fetchTodos();
  }, []);

  return (
    <>
      <NewTask addTask={addTask} />

      {loading ? (
        <Spinner />
      ) : (
        todos.length > 0 && (
          <ul className="bg-gray-200 rounded-md shadow-sm p-4">
            {todos.map((todo, i) => (
              <TodoItem
                todo={todo}
                id={i}
                key={i}
                deleteTask={deleteTask}
                updateTask={updateTask}
              />
            ))}
          </ul>
        )
      )}
    </>
  );
};

export default HomePage;
