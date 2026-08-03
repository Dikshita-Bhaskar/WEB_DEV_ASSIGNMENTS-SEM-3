// First 10 Todos

import { useEffect, useState } from "react";

function Que_2() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  return (
    <div>
      <h1>First 10 Todos</h1>

      {todos.slice(0, 10).map((todo) => (
        <div key={todo.id}>
          <p>ID: {todo.id}</p>
          <p>Title: {todo.title}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Que_2;