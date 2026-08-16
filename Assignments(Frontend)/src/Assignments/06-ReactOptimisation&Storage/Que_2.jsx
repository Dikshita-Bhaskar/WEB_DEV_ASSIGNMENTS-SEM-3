//Filter an Expensive list

import React, { useMemo, useState } from "react";

function Que_2() {
    const [search, setSearch] = useState("");
    const [count, setCount] = useState(0);

    const names = ["Rahul","Priya","Aman","Sneha","Riya","Arjun"];

    const filteredNames = useMemo(() => {
        console.log("Filtering names...");
        return names.filter((name) =>
            name.toLowerCase().includes(search.toLowerCase())
        );
    }, [search]);

    return (
        <div>
            <h2>Name Search</h2>
            <input type="text" placeholder="Search name" value={search} onChange={(e) => setSearch(e.target.value)}/>
            <button onClick={() => setCount(count + 1)}>Counter: {count}</button>
            <ul>
                {filteredNames.map((name, index) => (
                    <li key={index}>{name}</li>
                ))}
            </ul>
        </div>
    );
}

export default Que_2;