import { Navigate, Outlet, useLocation } from "react-router-dom";
import PageLoader from "../components/ui/PageLoader";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute() {
  const { user, initialized } = useAuth();
  const location = useLocation();

  if (!initialized) return <PageLoader />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}
