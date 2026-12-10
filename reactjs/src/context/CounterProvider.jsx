
import CounterContext from "./CounterContext";
import {useState} from "react"
export default function CounterProvider({children}){
    const [counter, setCounter] = useState(0)
    const increase = () => {
        setCounter((prev) => prev + 1)
    }
    const decrease = () => {
        setCounter((prev) => prev - 1)
    }
    return (
        <CounterContext.Provider
            value={{counter,increase,decrease}}
        >
            {children}
        </CounterContext.Provider>
    );
}