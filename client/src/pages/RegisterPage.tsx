import { FormEvent, useState } from "react";
import { register } from "../api/authApi";
import { useAuthStore } from "../store/authStore";
import { Link, useNavigate } from "react-router-dom";

export function RegisterPage() {
  const [displayName, setDisplayName] = useState("");
  const [area, setArea] = useState("");
  const [role, setRole] = useState<"client" | "worker">("client");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const user = await register({
        email,
        password,
        displayName,
        role,
        area
      });
      setUser(user);
      navigate("/dashboard");
    } catch {
      setError("Registration failed. Try a different email or check your input.");
    }
  };

  return (
    <main className="app-main">
      <div className="card" style={{ maxWidth: 420, margin: "0 auto" }}>
        <h1 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>Register</h1>
        {error && <div className="text-error" style={{ marginBottom: "0.5rem" }}>{error}</div>}
        <form onSubmit={handleSubmit} className="form">
          <div>
            <label className="form-label">Display name</label>
            <input
              className="form-input"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="form-label">Area / Suburb</label>
            <input
              className="form-input"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="form-label">Role</label>
            <select
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value as "client" | "worker")}
            >
              <option value="client">Client</option>
              <option value="worker">Worker</option>
            </select>
          </div>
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
            Create account
          </button>
        </form>
        <p className="text-muted" style={{ marginTop: "0.75rem" }}>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </main>
  );
}
