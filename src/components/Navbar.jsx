import { Link } from "react-router-dom";
import "./Navbar.css"

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <h2 className="logo">TD.</h2>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/employees">About Us</Link></li>
        <li><Link to="/departments">Contact Us</Link></li>
        <li><Link to="/about">FAQ</Link></li>
      </ul>

      <div className="nav-buttons">
        <button className="signin">Sign In</button>
        <button className="btn">Sign Up</button>
      </div>

    </nav>
  );
}

export default Navbar;