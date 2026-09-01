import { NavLink } from 'react-router-dom'
import './style.css';

function Navbar() {
    return (<>
        <ul>
            <li>
                <NavLink to = "/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
            </li>
            <li>
                <NavLink to = "/dashboard" className={({ isActive }) => isActive ? "active" : ""}>Dashboard</NavLink>
            </li>
            <li>
                <NavLink to = "/about" className={({ isActive }) => isActive ? "active" : ""}>About</NavLink>
            </li>
            <li>
                <NavLink to = "/profile/1" className={({ isActive }) => isActive ? "active" : ""}>Profile</NavLink>
            </li>
        </ul>
    </>)
}

export default Navbar;