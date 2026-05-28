import { Navigate, Outlet } from "react-router-dom";
import PageLoader from "../components/ui/PageLoader";
import { useAuth } from "../hooks/useAuth";

export default function GuestRoute() {
  const { user, initialized } = useAuth();

  if (!initialized) return <PageLoader />;
  return user ? <Navigate to="/" replace /> : <Outlet />;
}
