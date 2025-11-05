import { useState } from "react";

function Counter() {

    const [count, setCount] = useState(0)
        
    const [stepValue, setStepValue] = useState(0)
        // setStepValue(stepValue + 0);

    const increment = () => {
        setCount(count + 1)
    }

    const decrease = () => {
        setCount(count - 1)
    }

    const reset = () => {
        setCount(count == 0 )
    }

    return (
<div>
    <h1>Counter</h1>

    <h3>Current Count: {count}</h3>

        <h3>Step Value: {stepValue}</h3>

    <button onClick={increment}>Increment</button>
    <button onClick={decrease}>Decrease</button>
    <button onClick={reset}>Reset</button>
    
</div>

    )
}

export default Counter;