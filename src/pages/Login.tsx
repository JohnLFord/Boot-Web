import { useAuth0 } from "@auth0/auth0-react";
import { Link, Navigate } from "react-router-dom";

const Login = () => {
  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0();
  const hasAuthConfig =
    Boolean(import.meta.env.VITE_AUTH0_DOMAIN) &&
    Boolean(import.meta.env.VITE_AUTH0_CLIENT_ID);

  if (isLoading) {
    return (
      <div className="login-page">
        <div className="mylife-card">
          <h1>MyLife Login</h1>
          <p>Loading authentication...</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="login-page">
      <div className="mylife-card">
        <h1>MyLife Login</h1>
        <button disabled={!hasAuthConfig} onClick={() => loginWithRedirect()}>
          Login with Auth0
        </button>
        <p>
          Need an account? <Link to="/register">Go to Register</Link>
        </p>
        {!hasAuthConfig && (
          <p>
            Add VITE_AUTH0_DOMAIN and VITE_AUTH0_CLIENT_ID in your .env.local to enable authentication.
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;