import { useAuth0 } from "@auth0/auth0-react";
import { Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";

type Props = {
	children: ReactNode;
};

const ProtectedRoute = ({ children }: Props) => {
	const { isAuthenticated: auth0Authenticated } = useAuth0();
	const { isAuthenticated } = useAuth();
	const location = useLocation();

	if (!isAuthenticated && !auth0Authenticated) {
		return <Navigate to="/login" replace state={{ from: location.pathname }} />;
	}

	return <>{children}</>;
};

export default ProtectedRoute;
