import { useEffect, useState } from 'react'


const UseEffect = () => {
    let [count , setCount] = useState(0);
    useEffect(() => {
        console.log(`Count = ${count}`);
    },[])
    const Increment = () => {
        setCount(count++);
    }
  return (
    <div style={{height : "80vh"}}>
        <h1>Number of count = {count}</h1>
        <button onClick={Increment}>Click</button>
    </div>
  )
}

export default UseEffect