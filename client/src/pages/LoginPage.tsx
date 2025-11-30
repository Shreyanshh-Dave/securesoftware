import { FormEvent, useState } from "react";
import { login } from "../api/authApi";
import { useAuthStore } from "../store/authStore";
import { useNavigate, Link } from "react-router-dom";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const user = await login({ email, password });
      setUser(user);
      navigate("/dashboard");
    } catch {
      setError("Login failed. Please check your email and password.");
    }
  };

  return (
    <main className="app-main">
      <div className="card" style={{ maxWidth: 420, margin: "0 auto" }}>
        <h1 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>Login</h1>
        {error && <div className="text-error" style={{ marginBottom: "0.5rem" }}>{error}</div>}
        <form onSubmit={handleSubmit} className="form">
          <div>
            <label className="form-label">Email</label>
            <input
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
            />
          </div>
          <div>
            <label className="form-label">Password</label>
            <input
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
              minLength={8}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-full">
            Log in
          </button>
        </form>
        <p className="text-muted" style={{ marginTop: "0.75rem" }}>
          Do not have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </main>
  );
}
