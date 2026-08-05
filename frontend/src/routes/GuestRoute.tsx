import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { ROUTES } from "@/constants";

export function GuestRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <LoadingSpinner label="Loading application..." />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={ROUTES.ORGANIZATION} replace />;
  }

  return <Outlet />;
}
