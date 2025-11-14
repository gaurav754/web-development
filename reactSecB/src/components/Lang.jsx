import React from 'react'
import { NavLink, Outlet } from "react-router-dom";

const Lang = () => {
  return (
    <nav>
        <NavLink to="java">Java</NavLink>
        <NavLink to="python">Python</NavLink>
        <Outlet/>
    </nav>
  )
}

export default Lang