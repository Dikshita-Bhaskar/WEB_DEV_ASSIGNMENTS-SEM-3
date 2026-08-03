// Completed To-Do List

import { useEffect, useState } from "react";

function Que_1() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  return (
    <div>
      <h1>Completed Todos</h1>

      {todos
        .filter((todo) => todo.completed)
        .map((todo) => (
          <div key={todo.id}>
            <p>ID: {todo.id}</p>
            <p>Title: {todo.title}</p>
          </div>
        ))}
    </div>
  );
}

export default Que_1;