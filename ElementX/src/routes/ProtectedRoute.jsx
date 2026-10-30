import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// Protected route: renders the nested page only for a signed-in user.
// Otherwise redirects to /login and remembers where the user was going (location.state.from).
// Pass role="admin" to also require that role (a signed-in non-admin is sent home).
export default function ProtectedRoute({ role }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return <Outlet />;
}
