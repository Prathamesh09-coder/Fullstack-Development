import React, { useState } from "react";

function App() {
  // State
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  // Input change event
  const handleChange = (event) => {
    setName(event.target.value);
  };

  // Button click event
  const handleClick = () => {
    alert("Button Clicked!");
  };

  // Form submit event
  const handleSubmit = (event) => {
    event.preventDefault(); // prevent page reload
    setSubmittedName(name);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>React Event Handling Demo</h1>

      {/* Button Click */}
      <button onClick={handleClick}>Click Me</button>

      <br /><br />

      {/* Input Change */}
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
      />

      <br /><br />

      {/* Form Submission */}
      <form onSubmit={handleSubmit}>
        <button type="submit">Submit</button>
      </form>

      <h3>Submitted Name: {submittedName}</h3>
    </div>
  );
}

export default App;