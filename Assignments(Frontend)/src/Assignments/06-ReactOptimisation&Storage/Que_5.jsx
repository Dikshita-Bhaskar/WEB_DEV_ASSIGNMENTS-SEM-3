//remeber the input


import React, { useState } from "react";

function Que_5() {
    const [text, setText] = useState(
        localStorage.getItem("text") || ""
    );

    function handleChange(e) {
        setText(e.target.value);
        localStorage.setItem("text", e.target.value);
    }

    return (
        <div>
            <h2>Remember Input</h2>
            <input type="text" value={text} onChange={handleChange} placeholder="Type something"/>
        </div>
    );
}

export default Que_5;