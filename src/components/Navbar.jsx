import { NavLink } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

function Navbar() {

const [menuOpen, setMenuOpen] = useState(false);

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

<div className="hamburger" onClick={() => setMenuOpen(true)}>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    width={26} 
    height={26} 
    className="hamburger-icon"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M12 17.25h8.25" />
  </svg>
</div>

    <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>

<button className="close-menu" onClick={() => setMenuOpen(false)}>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    width={26}
    height={26}
    className="close-icon"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 18L18 6M6 6L18 18"
    />
  </svg>
</button>

        <ul>
            <li><NavLink to="/" onClick={()=>setMenuOpen(false)}>Home</NavLink></li>
            <li><NavLink to="/aboutus" onClick={()=>setMenuOpen(false)}>About Us</NavLink></li>
            <li><NavLink to="/contactus" onClick={()=>setMenuOpen(false)}>Contact Us</NavLink></li>
            <li><NavLink to="/faq" onClick={()=>setMenuOpen(false)}>FAQ</NavLink></li>
        </ul>

        <div className="mobile-buttons">
            <button className="signin">Sign In</button>
            <button className="btn">Sign Up</button>
        </div>

    </div>

</nav>
);
}

export default Navbar;