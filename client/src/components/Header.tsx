import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { logout } from "../api/authApi";

export function Header() {
  const user = useAuthStore((s) => s.user);
  const clearUser = useAuthStore((s) => s.clearUser);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    clearUser();
    navigate("/login");
  };

  return (
    <header className="app-header">
      <div className="app-header-inner">
        <Link to="/" className="app-title">
          SafeHome Connect
        </Link>
        <nav className="nav-links">
          {user && (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/restrictions">Restrictions</Link>
              <Link to="/privacy">My Data &amp; Privacy</Link>
              <span className="nav-user">
                {user.displayName} ({user.role.toLowerCase()}, {user.area})
              </span>
              <button className="btn btn-primary" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
          {!user && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
