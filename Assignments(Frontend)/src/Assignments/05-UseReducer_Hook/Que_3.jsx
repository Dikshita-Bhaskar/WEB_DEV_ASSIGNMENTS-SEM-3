//shopping cart

import React, { useReducer } from "react";

function reducer(state, action) {
  if (action.type === "setItem") {
    return {
      ...state,
      item: action.value
    };
  }
  if (action.type === "addItem") {
    return {
      item: "",
      cart: [...state.cart, state.item]
    };
  }

  return state;
}

function Que_3() {
  const [state, dispatch] = useReducer(reducer, {
    item: "",cart: []
  });

  return (
    <div>
      <h2>Shopping Cart</h2>

      <input type="text" value={state.item} onChange={(e) => dispatch({type: "setItem", value: e.target.value})}/>

      <button onClick={() => dispatch({ type: "addItem" })}>Add to Cart</button>

      <ul>
        {state.cart.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Que_3;