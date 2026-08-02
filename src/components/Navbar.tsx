import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { useAuth } from "../context/AuthContext";
import type { AppUser } from "../types";

function Navbar() {
  const { isAuthenticated: auth0Authenticated, user } = useAuth0();
  const { isAuthenticated, logout } = useAuth();
  const typedUser = (user as AppUser | undefined) ?? undefined;
  const isAuthorizedUser = isAuthenticated || (auth0Authenticated && Boolean(typedUser?.sub));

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
          <Link to="/tasks/new">New Task</Link>
        </li>

        <li>
          <Link to="/messages">Messages</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/readme">Read Me</Link>
        </li>
      </ul>

      <div className="nav-auth-row">
        {isAuthorizedUser ? (
          <button
            onClick={() => {
              logout();
              window.location.assign("/login");
            }}
          >
            Logout
          </button>
        ) : null}
      </div>
    </nav>
  );
}

export default Navbar;