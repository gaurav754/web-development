import React, { useState } from 'react'
import '../App.css'

export const Counter = () => {
    let [count, setCount] = useState(0);
    function decrement(){
        setCount(() => count--);
        console.log(count);
    }
    const increment = () => {
        setCount(() => count++);
        console.log(count);
    }
  return (
    <div id='button'>
        <b>{count}</b>
        <br />
        <button onClick={decrement}>Decrement</button>
        <br />
        <button onClick={increment}>Increment</button>
    </div>
  )
}
export default Counter