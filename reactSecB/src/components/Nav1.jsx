import React from 'react'
import { NavLink } from 'react-router-dom'

const Nav1 = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary container-fluid">
      <img src='../public/vite.svg'></img>
      <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div className="navbar-nav">
          <NavLink className="nav-link" to="/">Home</NavLink>
          <NavLink className="nav-link" to="/choice">Choice</NavLink>
          <NavLink className="nav-link" to="/contact">Contact Us</NavLink>
          <NavLink className="nav-link" to="/about">About Us</NavLink>
          <NavLink className="nav-link" to="/changeName">Change Name</NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Nav1