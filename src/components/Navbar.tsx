import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="top-nav">
      <h2 className="brand">MyLife</h2>

      <ul className="nav-links">
        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>

        <li>
          <Link to="/platforms">Platforms</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;