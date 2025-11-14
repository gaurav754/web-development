import React from 'react'
import { Navigate, replace, useNavigate } from 'react-router-dom'

const Error = () => {
    const navigate = useNavigate();
  return (
    <div>
        <h1 className='justify-content-centre'>404 Error: Page not found !</h1>
        <button type="button" className='btn btn-warning' onClick={()=>navigate('/',{replace:true})}>Go to Home</button>
    </div>
  )
}

export default Error