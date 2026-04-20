import React, { useState } from "react";
import Child from "./child";

function Parent() {
  // State
  const [message, setMessage] = useState("Hello from Parent!");

  // Update state
  const changeMessage = () => {
    setMessage("Message updated using State!");
  };

  return (
    <div>
      <h2>Parent Component</h2>

      <p>{message}</p>

      <button onClick={changeMessage}>Update Message</button>

      {/* Passing props */}
      <Child msg={message} />
    </div>
  );
}

export default Parent;