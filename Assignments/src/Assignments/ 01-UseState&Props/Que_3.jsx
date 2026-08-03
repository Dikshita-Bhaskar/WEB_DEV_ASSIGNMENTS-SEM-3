// Counter Split into two comp

import { useState } from "react";

function Display(props) {
  return <h2>Count: {props.count}</h2>;
}

function Controls(props) {
  return (
    <>
      <button onClick={() => props.setCount(props.count + 1)}>
        Increase
      </button>

      <button onClick={() => props.setCount(props.count - 1)}>
        Decrease
      </button>
    </>
  );
}

function Que_3() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter</h1>

      <Display count={count} />

      <Controls count={count} setCount={setCount} />
    </div>
  );
}

export default Que_3;