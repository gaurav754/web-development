import React, { useState } from 'react'

const Name1 = () => {
    let [nameDefault , SetName ] = useState("React")
    const change = () => {
        SetName(() => ("Gaurav"))
    }
  return (
    <div>
        <h1>{nameDefault}</h1>
        <button onClick={change}>Change Name</button>
    </div>
  )
}

export default Name1