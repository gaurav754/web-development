import React, { useState } from 'react'
import Button from './Button';

const ChangeName = () => {
    const [name,setName] = useState("Gaurav");
    const [info,changeInfo] = useState("");
    const changeNamefunc = () => {
        setName(info)
    }

  return (
    <div>
        <h1>Change Name</h1>
        <h1>Name : {name}</h1>
        <input type="text" value={info} onChange={(e) => changeInfo(e.target.value)} />
        <Button ondisplay={changeNamefunc}>Click</Button>
       
    </div>
  )
}

export default ChangeName