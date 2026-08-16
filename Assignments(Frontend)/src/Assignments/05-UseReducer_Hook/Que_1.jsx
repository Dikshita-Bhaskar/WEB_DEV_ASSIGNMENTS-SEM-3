//Quantity selecter

import React, { useReducer } from "react";

function reducer(state, action) {
    if (action.type === "increase") {
        return state + 1;
    }
    if (action.type === "decrease") {
        if (state === 1) {
        return state;
        }
        return state - 1;
    }
    return state;
}

function Que_1() {
  const [quantity, dispatch] = useReducer(reducer, 1);

    return (
        <div>
            <h2>Quantity: {quantity}</h2>
            <button onClick={() => dispatch({ type: "decrease" })}> - </button>
            <button onClick={() => dispatch({ type: "increase" })}> + </button>
            {quantity === 1 && <p>Cannot go below 1</p>}
        </div>
    );
}

export default Que_1;