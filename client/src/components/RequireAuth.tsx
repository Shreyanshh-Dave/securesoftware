import { ReactNode, useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import { fetchMe } from "../api/authApi";

export function RequireAuth({ children }: { children: ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      fetchMe().then((u) => {
        if (u) {
          setUser(u);
        } else {
          navigate("/login");
        }
      });
    }
  }, [user, setUser, navigate]);

  if (!user) {
    return (
      <main className="app-main">
        <div className="card text-small">Checking your session…</div>
      </main>
    );
  }

  return <>{children}</>;
}
