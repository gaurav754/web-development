import { NavLink } from 'react-router-dom'
import { Outlet } from 'react-router-dom'

const Choice = () => {
  return (
    <div className="justify-content-center text-center">
        <h1>Choose the choice</h1>
        <NavLink to="playing">Playing</NavLink>
        <NavLink to="singing">Singing</NavLink>
        <NavLink to="watching">Watching</NavLink>
        <Outlet/>
    </div>
  )
}

export default Choice