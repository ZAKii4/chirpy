import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return (
      <p className="feed-status" aria-live="polite">
        Vérification de la session…
      </p>
    );
  }

  if (status === "anon") {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
