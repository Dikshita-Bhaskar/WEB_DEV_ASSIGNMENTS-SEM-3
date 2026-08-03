// To-Do list badge

import { useState } from "react";

function Task(props) {
  return <h2>Total: {props.total}</h2>;
}

function Que_4() {
  const [tasks, setTasks] = useState(["Task1", "Task2"]);
  const [newTask, setNewTask] = useState("");

  function addTask() {
    if (newTask !== "") {
      setTasks([...tasks, newTask]);
      setNewTask("");
    }
  }

  return (
    <div>
      <h1>Todo List</h1>

      <Task total={tasks.length} />

      <input type="text" placeholder="Enter Task" value={newTask} onChange={(e) => setNewTask(e.target.value)}/>

      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default Que_4;