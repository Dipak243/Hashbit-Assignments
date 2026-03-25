import React, { useState } from "react";

function TodoApp() {

  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {

    if (task.trim() === "") return;

    const updatedTodos = [...todos, task];

    updatedTodos.sort((a, b) => a.localeCompare(b)); // ascending order

    setTodos(updatedTodos);
    setTask(""); // clear input
  };

  const deleteTask = (index) => {

    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);

  };

  return (
    <div style={{textAlign:"center", marginTop:"40px"}}>

      <h2>Todo List</h2>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default TodoApp;