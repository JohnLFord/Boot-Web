import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import { Auth0Provider } from "@auth0/auth0-react";
import App from './App';
import './index.css';
import './App.css';
import { TaskProvider } from "./context/PostContext";

const authDomain = import.meta.env.VITE_AUTH0_DOMAIN as string | undefined;
const authClientId = import.meta.env.VITE_AUTH0_CLIENT_ID as string | undefined;

const appTree = (
  <TaskProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </TaskProvider>
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Auth0Provider
      domain={authDomain || "placeholder-domain"}
      clientId={authClientId || "placeholder-client-id"}
      authorizationParams={{
        redirect_uri: window.location.origin,
      }}
    >
      {appTree}
    </Auth0Provider>
  </StrictMode>,
)
