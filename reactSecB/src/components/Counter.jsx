import React, { useState } from 'react'
import '../App.css'

export const Counter = ({count, onIncrement, onDecrement}) => {
    // let [count, setCount] = useState(props.intialValue);     // Normal Component

    // function decrement(){
    //     setCount(() => count--);
    //     console.log(count);
    // }
    // const increment = () => {
    //     setCount(() => count++);
    //     console.log(count);
    // }
  return (
    <div id='button' className='container m-3'>
        <b className='btn btn-warning'>{count}</b>
        <br />
        {/* Controled Component */}
        <button class="btn btn-primary" onClick={onDecrement}>Decrement</button>
        <button class="btn btn-primary" onClick={onIncrement}>Increment</button>
    </div>
  )
}
export default Counter