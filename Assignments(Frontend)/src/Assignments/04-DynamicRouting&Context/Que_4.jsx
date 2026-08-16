//show drilling problem

import React from "react";

function Child(props) {
  return (
    <div>
      <h2>{props.message}</h2>
    </div>
  );
}

function Middle(props) {
  return (
    <div>
      <Child message={props.message} />
    </div>
  );
}

function Que_4() {
  const message = "Welcome to React";

  return (
    <div>
      <Middle message={message} />
    </div>
  );
}

export default Que_4;