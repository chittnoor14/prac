import { useState, useEffect } from "react";

function Timer() {
    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(true)

    useEffect(() => {
        if(!isActive) return;

        const id = setInterval(() => {
            setSeconds(prev => prev+1)
        }, 1000);

        return () => clearInterval(id);
    }, [isActive, seconds])

    const handleStart = () => {
        setSeconds(0);
        setIsActive(true);
    }
     
    return (
        <>
        <h2>Timer: {seconds} sec</h2>
        <button onClick={handleStart}>
            Restart
        </button>
        <button onClick={() => setIsActive(true)}>
            Start
        </button>
        <button onClick={() => setIsActive(false)}>
            Stop
        </button>
        </>
    )
    
}

export default Timer;

