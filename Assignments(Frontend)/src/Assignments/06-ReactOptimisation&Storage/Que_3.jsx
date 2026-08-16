//Keep the same Function

import React, { memo, useCallback, useState } from "react";

const Child = memo(function Child({ handleClick }) {
    console.log("Child rendered");

    return (
        <div>
            <button onClick={handleClick}>Click Child</button>
        </div>
    );
});

function Que_3() {
    const [count, setCount] = useState(0);

    const handleClick = useCallback(() => {
        console.log("Child button clicked");
    }, []);

    return (
        <div>
            <h2>Counter: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increase</button>
            <Child handleClick={handleClick} />
        </div>
    );
}

export default Que_3;