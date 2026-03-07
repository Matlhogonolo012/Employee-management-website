import { NavLink } from "react-router-dom";
import "./Navbar.css"

function Navbar() {
return (
<nav className="navbar">
    <div className="nav-logo">
        <h2 className="logo">TD.</h2>
    </div>
    <ul className="nav-links">
        <li>
            <NavLink to="/" className={({ isActive })=> isActive ? "active" : ""}>
                Home
            </NavLink>
        </li>
        <li>
            <NavLink to="/aboutus" className={({ isActive })=> isActive ? "active" : ""}>
                About Us
            </NavLink>
        </li>
        <li>
            <NavLink to="/contactus" className={({ isActive })=> isActive ? "active" : ""}>
                Contact Us
            </NavLink>
        </li>
        <li>
            <NavLink to="/faq" className={({ isActive })=> isActive ? "active" : ""}>
                FAQ
            </NavLink>
        </li>
    </ul>

    <div className="nav-buttons">
        <button className="signin">Sign In</button>
        <button className="btn">Sign Up</button>
    </div>

</nav>
);
}

export default Navbar;