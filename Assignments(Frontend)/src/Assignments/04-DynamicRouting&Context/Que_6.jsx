// theme with context

import React, { createContext, useContext } from "react";

const ThemeContext = createContext();

function Child() {
  const theme = useContext(ThemeContext);

  return (
    <div>
      <h2>Current theme: {theme}</h2>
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

function Que_6() {
  const theme = "dark";

  return (
    <ThemeContext.Provider value={theme}>
      <Middle />
    </ThemeContext.Provider>
  );
}

export default Que_6;