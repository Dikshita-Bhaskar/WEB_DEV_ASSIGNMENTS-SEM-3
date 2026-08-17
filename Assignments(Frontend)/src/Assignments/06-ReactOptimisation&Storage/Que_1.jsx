//Profile card with memo

import React, { useState, memo } from "react";

const ProfileCard = memo(function ProfileCard({ title, city }){
    console.log("ProfileCard rendered");

    return(
        <div>
            <h2>{title}</h2>
            <p>City: {city}</p>
        </div>
    );
});

function Que_1() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <ProfileCard title="Student" city="Pune" />
            <h3>Counter: {count}</h3>
            <button onClick={() => setCount(count + 1)}>Increase</button>
        </div>
    );
}

export default Que_1;