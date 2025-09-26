import {useState} from "react";

function Toggle(){
    const [isOn, setisOn] = useState(false);

    return(
        <button onClick={() => setisOn(prev => !prev)}>
            {isOn ? "On" : "Off"}
        </button>
    )
}

export default Toggle;
