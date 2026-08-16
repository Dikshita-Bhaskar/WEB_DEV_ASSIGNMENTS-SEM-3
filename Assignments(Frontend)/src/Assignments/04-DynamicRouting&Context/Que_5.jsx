//solve it wiht context

import React, { createContext, useContext } from "react";

const MessageContext = createContext();

function Child() {
  const message = useContext(MessageContext);

  return (
    <div>
      <h2>{message}</h2>
    </div>
  );
}

function Middle() {
  return (
    <div>
      <Child />
    </div>
  );
}

function Que_5() {
  const message = "Welcome to React";

  return (
    <MessageContext.Provider value={message}>
      <Middle />
    </MessageContext.Provider>
  );
}

export default Que_5;