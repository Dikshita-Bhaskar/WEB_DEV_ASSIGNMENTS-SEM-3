//callback with a dependency

import React, { useCallback, useState } from "react";

function Que_4() {
    const [step, setStep] = useState(1);
    const [count, setCount] = useState(0);
    const increase = useCallback(() => {
        setCount((count) => count + step);
    }, [step]);

    return (
        <div>
            <h2>Count: {count}</h2>
            <h3>Step: {step}</h3>
            <button onClick={increase}>Increase</button>
            <button onClick={() => setStep(step + 1)}>Change Step</button>
        </div>
    );
}

export default Que_4;