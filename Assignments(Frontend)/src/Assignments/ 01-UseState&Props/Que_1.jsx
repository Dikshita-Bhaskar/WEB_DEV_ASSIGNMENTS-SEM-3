//Counter with Limit

import React from 'react'
import { useState } from "react";

function Que_1() {
  const [count, setCount] = useState(0);
  const increase = () => {
    if (count < 10) {
      setCount(count + 1);
    } else {
      alert("Maximum limit reached");
    }
  };

  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    } else {
      alert("Minimum limit reached");
    }
  };

  return (
    <div>
      <h1>Counter with Limit</h1>

      <h2>{count}</h2>

      <button onClick={decrease}>Decrease</button>

      <button onClick={increase}>Increase</button>
    </div>
  );
}

export default Que_1;