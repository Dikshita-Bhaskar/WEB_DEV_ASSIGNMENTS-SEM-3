// Search and delete

import { useEffect, useState } from "react";

function Que_5() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  function deleteTodo(id) {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  }

  return (
    <div>
      <h1>Search and Delete Todos</h1>

      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
      />

      {todos
        .filter((todo) =>
          todo.title.toLowerCase().includes(search.toLowerCase())
        )
        .map((todo) => (
          <div key={todo.id}>
            <p>ID: {todo.id}</p>
            <p>Title: {todo.title}</p>

            <button onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>

            <hr />
          </div>
        ))}
    </div>
  );
}

export default Que_5;