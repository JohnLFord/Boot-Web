import { useAuth0 } from "@auth0/auth0-react";
import { Navigate } from "react-router-dom";

const Register = () => {
  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0();
  const hasAuthConfig =
    Boolean(import.meta.env.VITE_AUTH0_DOMAIN) &&
    Boolean(import.meta.env.VITE_AUTH0_CLIENT_ID);

  if (isLoading) {
    return (
      <div className="login-page">
        <div className="mylife-card">
          <h1>MyLife Register</h1>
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
        <h1>MyLife Register</h1>
        <button
          disabled={!hasAuthConfig}
          onClick={() =>
            loginWithRedirect({
              authorizationParams: {
                screen_hint: "signup",
              },
            })
          }
        >
          Sign up with Auth0
        </button>
        {!hasAuthConfig && (
          <p>
            Add VITE_AUTH0_DOMAIN and VITE_AUTH0_CLIENT_ID in your .env.local to enable registration.
          </p>
        )}
      </div>
    </div>
  );
};

export default Register;
