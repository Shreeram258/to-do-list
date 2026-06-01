import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [display, setDisplay] = useState([]);
  function handleInput(event) {
    const toDo = event.target.value;
    setInput(toDo);
  }
  function handleClick() {
    if (input.trim() === "") {
      alert("Please enter a task before adding to the list!");
      return;
    }
    setDisplay((prevValue) => {
      return [...prevValue, input];
    });
    setInput("");
  }
  return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>
      <div className="form">
        <input onChange={handleInput} type="text" value={input} />
        <button onClick={handleClick}>
          <span>Add</span>
        </button>
      </div>
      <div>
        <ul>
          {display.map((i, index) => (
            <li key={index}>{i}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
