import { useState } from "react";
import CountHistory from "../hooks/useCountHistory";

function Counter() {

    const [count, setCount] = useState(0)
        
    const [stepValue, setStepValue] = useState(1)
        // setStepValue(stepValue + 0);

    const increment = () => {
        setCount(count + stepValue)
    }

    const decrease = () => {
        setCount(count - stepValue)
    }

    const reset = () => {
        setStepValue(1); setCount(0)
    }

    
    return (
<div className="bg-black text-white h-96 w-96 rounded-md">
    <h1>Counter</h1>

    <h3 className="text-3xl m-4">Current Count: {count}</h3>
    <div className="m-2">
    <button onClick={increment}>Increment</button>
    <button onClick={decrease}>Decrease</button>
    <button className="bg-red-500 p-2" onClick={reset}>Reset</button>
    </div>
    
        <div>
        <h3>Step Value: <input className="w-24" type='number' min='1' value={stepValue} onChange={(e)=>setStepValue(Number(e.target.value))} /></h3>
            
        </div>
    <CountHistory/>
    
</div>

    )
}

export default Counter;