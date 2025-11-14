import React,{useState} from 'react'
import Counter from './components/Counter'

const App = () => {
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
    <div>
        <Counter count = {count} onIncrement = {increment} onDecrement ={decrement}/>
    </div>
  )
}

export default App