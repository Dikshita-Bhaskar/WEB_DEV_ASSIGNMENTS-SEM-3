//Filter todo by userid

import { useEffect, useState } from "react";

function Que_3() {
  const [todos, setTodos] = useState([]);
  const [filteredTodos, setFilteredTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => {
        setTodos(data);
        setFilteredTodos(data);
      });
  }, []);

  function filterUser(userId) {
    const result = todos.filter((todo) => todo.userId === userId);
    setFilteredTodos(result);
  }

  return (
    <div>
      <h1>Filter Todos by User</h1>

      <button onClick={() => filterUser(1)}>User 1</button>
      <button onClick={() => filterUser(2)}>User 2</button>
      <button onClick={() => filterUser(3)}>User 3</button>

      {filteredTodos.map((todo) => (
        <div key={todo.id}>
          <p>ID: {todo.id}</p>
          <p>Title: {todo.title}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Que_3;