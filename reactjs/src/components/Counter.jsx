import React, {useState, useEffect, useContext} from "react"
import CounterContext from "../context/CounterContext"
function Counter() {
    
    useEffect(() => {
        console.log("Component Mounted")
    },[])

     useEffect(() => {
        console.log("Component Refreshed")
    })

    const {counter, increase,decrease} = useContext(CounterContext)

    return <div>
        <hr />
        <h1>Child Counter </h1>
        <p>
            counter: {counter}
        </p>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
    </div>
}

export default React.memo(Counter)