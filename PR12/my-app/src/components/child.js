import React from "react";

function Child(props) {
  return (
    <div>
      <h3>Child Component</h3>
      <p>Message from Parent: {props.msg}</p>
    </div>
  );
}

export default Child;