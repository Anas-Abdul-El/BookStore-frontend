import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.tsx";
import type { Role } from "../types/index.ts";

// Renders child routes only for logged-in users (optionally with a given role).
export default function ProtectedRoute({ role }: { role?: Role }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (role && user.role !== role) {
    return (
      <div className="py-24 text-center">
        <h1 className="font-serif text-3xl font-bold">Access denied</h1>
        <p className="mt-2 text-stone-600">You need the “{role}” role to view this page.</p>
      </div>
    );
  }
  return <Outlet />;
}

// Keeps logged-in users away from /login and /register.
export function GuestRoute() {
  const { user } = useAuth();
  return user ? <Navigate to="/" replace /> : <Outlet />;
}
