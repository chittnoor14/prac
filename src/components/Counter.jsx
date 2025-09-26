import React, {useState} from "react";

function Counter(){
    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>{count}</h2>
            <button onClick={() => setCount(prev => prev+1)}>Increase</button>
            <button onClick={() => setCount(0)}>Reset</button>
            <button onClick={() => setCount(prev => prev-1)}>Decrease</button>

        </div>
    )
}

export default Counter;