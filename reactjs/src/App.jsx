import Counter from "./components/Counter"
import {useState, useCallback, useMemo} from "react"
import CounterProvider from "./context/CounterProvider"

function App() {
  const [parentCount,setParentCount] = useState(0)
  const [values, setValues] = useState([{"key": 1},{"key": 2}])

  const temp2 = useCallback(() => {
    return (a,b) => "Hi"
  },[])



  const count = useMemo(() => {
    console.log("computing")
    let count = 0;
    for(let i = 0; i < 5; i++)
    {
      count += i;
    }
    return count
  },[parentCount])


  return <>
    <div>
      <h1>Counter App</h1>
      <p>Parent Counter : {parentCount}</p>
      <button onClick={() => setParentCount((prev) => prev+1)}>Increase</button>
      <CounterProvider>
        <Counter />
      </CounterProvider>

    </div>
  </>
    
}

export default App
