import React from 'react'
import { NavLink } from 'react-router-dom'



const Header = () => {
  const setActive = ({isActive}) => {
    return {
      color : isActive?"Red":"Black",
      fontWeight: isActive?"Bold": "",
    };
  }

  return (
      <nav className="navbar navbar-expand-lg bg-body-tertiary container-fluid">
      <NavLink className="navbar-brand" to="/">React Page</NavLink>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div className="navbar-nav">
          <NavLink className="nav-link" to="/" style={setActive}>Home</NavLink>
          <NavLink className="nav-link" to="/counter">Counter</NavLink>
          <NavLink className="nav-link" to="/table">Table</NavLink>
          <NavLink className="nav-link" to="/lang">Language</NavLink>
          <NavLink className="nav-link" to="/query">Query</NavLink>
          <NavLink className="nav-link" to="/useEffect">useEffect</NavLink>
          <NavLink className="nav-link" to="/useMemo">useMemo</NavLink>
          <NavLink className="nav-link" to="/changeName">Change Name</NavLink>
        </div>
      </div>
    </nav>

  )
}


export default Header
