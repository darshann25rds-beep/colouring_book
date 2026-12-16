
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="navbar-logo">
        MEYRAZ
        <span>COLOURING WORLD</span>
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/bookshop">Bookshop</Link>
        <Link to="/village">Village</Link>
        <Link to="/characters">Characters</Link>
        <Link to="/creative-studio">Creative Studio</Link>
        <Link to="/freebies">Freebies</Link>
        <Link to="/community">Community</Link>
      </div>

      <Link to="/my-world" className="navbar-button">
        My World
      </Link>

    </nav>
  );
}

export default Navbar;
