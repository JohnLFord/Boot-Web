import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import type { AppUser } from "../types";

function Navbar() {
  const { isAuthenticated, loginWithRedirect, logout, user } = useAuth0();
  const typedUser = (user as AppUser | undefined) ?? undefined;
  const isAuthorizedUser = isAuthenticated && Boolean(typedUser?.sub);
  const hasAuthConfig =
    Boolean(import.meta.env.VITE_AUTH0_DOMAIN) &&
    Boolean(import.meta.env.VITE_AUTH0_CLIENT_ID);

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
            onClick={() =>
              logout({
                logoutParams: {
                  returnTo: window.location.origin,
                },
              })
            }
          >
            Logout
          </button>
        ) : (
          <button disabled={!hasAuthConfig} onClick={() => loginWithRedirect()}>Login</button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;