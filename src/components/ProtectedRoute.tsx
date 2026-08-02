import { useAuth0 } from "@auth0/auth0-react";
import { Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";

type Props = {
	children: ReactNode;
};

const ProtectedRoute = ({ children }: Props) => {
	const { isLoading, isAuthenticated } = useAuth0();
	const location = useLocation();

	if (isLoading) {
		return <div className="mylife-card"><p>Checking authentication...</p></div>;
	}

	if (!isAuthenticated) {
		return <Navigate to="/login" replace state={{ from: location.pathname }} />;
	}

	return <>{children}</>;
};

export default ProtectedRoute;
