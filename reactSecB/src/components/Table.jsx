import React, { useState } from 'react'
import '../App.css'

const Table = () => {
    const [number,setNumber] = useState("")
    const [table,setTable] = useState([])
    const multiply = () => {
    let tempTable = []
    for (let i = 1; i <= 10; i++) {
      tempTable.push(`${number} * ${i} = ${number*i}`);
    }
    setTable(tempTable)
    };
  return (
    <div>
        <input value={number} onChange={(e) => setNumber(e.target.value)}></input>
        <button onClick={multiply}>Click</button>
        {table.map((ele,idx) => (
            <h1 key={idx}>{ele}</h1>
        ))}
    </div>
  )
}

export default Table