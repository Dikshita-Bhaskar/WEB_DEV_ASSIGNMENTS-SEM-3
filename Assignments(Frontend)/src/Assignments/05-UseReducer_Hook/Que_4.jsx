//like and dislike counter

import React, { useReducer } from "react";

function reducer(state, action){
    if(action.type === "like"){
        return{
            ...state,
            likes: state.likes + 1
        };
    }
    if(action.type === "dislike"){
        return{
            ...state,
            dislikes: state.dislikes + 1
        };
    }

    return state;
}

function Que_4() {
  const [state, dispatch] = useReducer(reducer, {likes: 0, dislikes: 0});

    return (
        <div>
            <h2>My Post</h2>
            <button onClick={() => dispatch({ type: "like" })}>Like</button>
            <button onClick={() => dispatch({ type: "dislike" })}>Dislike</button>
            <p>Likes: {state.likes}</p>
            <p>Dislikes: {state.dislikes}</p>
        </div>
    );
}

export default Que_4;