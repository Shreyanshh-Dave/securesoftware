import { ReactNode } from "react";
import { useAuthStore, UserRole } from "../store/authStore";
import { Navigate } from "react-router-dom";

export function RequireRole({
  children,
  role
}: {
  children: ReactNode;
  role: UserRole;
}) {
  const user = useAuthStore((s) => s.user);
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) {
    return (
      <main className="app-main">
        <div className="card text-small">You do not have permission.</div>
      </main>
    );
  }
  return <>{children}</>;
}
