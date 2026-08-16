//traffic light

import React, { useReducer } from "react";

function reducer(state, action) {
    if (state === "Red") {
        return "Yellow";
    }
    if (state === "Yellow") {
        return "Green";
    }
    if (state === "Green") {
        return "Red";
    }
    return state;
}

function Que_2() {
  const [color, dispatch] = useReducer(reducer, "Red");

  return (
    <div>
      <h2>Current Color: {color}</h2>
      <button onClick={() => dispatch({ type: "next" })}>Next</button>
    </div>
  );
}

export default Que_2;