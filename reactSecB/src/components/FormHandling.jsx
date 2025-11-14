import React, { useState } from 'react'
// import "../App.css"

const FormHandling = () => {
    const [name , setName] = useState("");
    const [email , setEmail] = useState("");
    const [gender , setGender] = useState("Male");
    const [choice , setChoice] = useState([]);
    const [dpt , setDpt] = useState("");
    const [records , setRecords] = useState([]);
    const [confirm , setCheck] = useState(false);


    const addChoices = (e) => {
        const {value,checked} = e.target;
        if(checked){
          setChoice([...choice,value]);
        }
        else{
          setChoice(choice.filter((item) => item !== value));
        }
      }

    const displaySubmit = (e) => {
      e.preventDefault();
      if(!confirm){
        alert("Please confirm first");
        return;
      }
    const oneRecord = {
      "id" : Date.now(),
      name,
      email,
      gender,
      choice,
      dpt,
      confirm,
    }
    setRecords([...records,oneRecord]);
    }
  return (
    <div className='d-flex flex-column mt-3 justify-content-center align-items-center'>
        <h4>FormHandling</h4>
        <form onSubmit={(e) => displaySubmit(e)} className='d-flex flex-column mb-3 w-25'>
            <input type="name" value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter Name' />
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='Enter Email' />
        
        <div>
        <input type="radio" name="gender" value="Male" checked = {gender === "Male"} onChange={(e)=>setGender(e.target.value)} />
        <b className='mx-2'>Male</b>

        <input type="radio" name="gender" value="Female" checked = {gender === "Female"} onChange={(e)=>setGender(e.target.value)} />
        <b className='mx-2'>Female</b>
        </div>
        <div>
        <input type="checkbox" name="choice" value="ReactJs" onChange={(e) => addChoices(e)} /><b className='mx-2'>ReactJs</b> 
        <input type="checkbox" name="choice" value="NodeJs" onChange={(e) => addChoices(e)}/><b className='mx-2'>NodeJs</b> 
        <input type="checkbox" name="choice" value="Tailwind" onChange={(e) => addChoices(e)}/><b className='mx-2'>Tailwind</b> 
        </div>

        <select onChange={(e) => setDpt(e.target.value)}>
          <option value="">Select Your Choice</option>
          <option value="MCA">MCA</option>
          <option value="CS">BTech</option>
          <option value="CSE">MBA</option>
        </select>
        <div>
        <input type="checkbox" name='checkSubmit' checked={confirm} onChange={(e) => setCheck(e.target.checked)} /><b>Do you want to submit?</b>
        </div>
        <button type="submit" className='btn btn-primary'>Submit</button>
        </form>
        <div>
          {records.length > 0 && (
            <div>
            <table className="table table-bordered table-striped table-hover">
            <thead className="table-dark">
                  <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Gender</th>
                  <th>Choice</th>
                  <th>Department</th>
                  <th>Confirm</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((item) => (
                    <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.gender}</td>
                    <td>{item.choice.join(",")}</td>
                    <td>{item.dpt}</td>
                    <td>{item.confirm? "True" : "False"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      
    </div>
  )
}

export default FormHandling