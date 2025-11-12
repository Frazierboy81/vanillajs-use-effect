import { useState, useEffect, useRef } from "react";
import Counter from "../components/Counter";

function CountHistory() {
    const [tally, setTally] = useState(0);
    const historyCount = useRef(0)
    const history = useRef<number[]>([]);

        useEffect(() => {
            
            historyCount.current++;

            history.current = [...history.current, tally];

            return () => {

            };

        },[historyCount]);

        useEffect(() => {
            
            historyCount.current++;

            history.current = [...history.current, tally];

            return () => {

            };

        },[historyCount]);

        const countStorage = () => {
            setTally(prevTally => prevTally + 1);
        }

    return (

        <div className="flex flex-end">
            <div>Count History</div>
            <h4 className="m-2">{historyCount.current}</h4>

        <ul>
            {history.current.map((value, index) => (
                <li key={index}>{value}</li>
            )
            )}
            
        </ul>
        
        </div>
    )
}

    

    export default CountHistory;