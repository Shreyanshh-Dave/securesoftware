import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export function DashboardPage() {
  const user = useAuthStore((s) => s.user);

  if (!user) return null;

  const isClient = user.role === "CLIENT";
  const isWorker = user.role === "WORKER";

  return (
    <main className="app-main">
      <div className="card">
        <h1 style={{ fontSize: "1.4rem", marginBottom: "0.4rem" }}>
          Welcome, {user.displayName}
        </h1>
        <p className="text-small">
          Signed in as{" "}
          <span style={{ fontWeight: 600 }}>{user.role.toLowerCase()}</span> in{" "}
          <span style={{ fontWeight: 600 }}>{user.area}</span>.
        </p>
      </div>

      <div className="card" style={{ marginTop: "1rem" }}>
        <div className="grid grid-2">
          {isClient && (
            <>
              <Link to="/book" className="card" style={{ boxShadow: "0 0 0 rgba(0,0,0,0)" }}>
                <h2 style={{ fontSize: "1rem", marginBottom: "0.25rem" }}>
                  Book a Service
                </h2>
                <p className="text-small">
                  Request a home service without sharing your full address.
                </p>
              </Link>
              <Link
                to="/my-bookings"
                className="card"
                style={{ boxShadow: "0 0 0 rgba(0,0,0,0)" }}
              >
                <h2 style={{ fontSize: "1rem", marginBottom: "0.25rem" }}>
                  My Bookings
                </h2>
                <p className="text-small">
                  See your upcoming and past service bookings.
                </p>
              </Link>
            </>
          )}

          {isWorker && (
            <Link
              to="/jobs"
              className="card"
              style={{ boxShadow: "0 0 0 rgba(0,0,0,0)" }}
            >
              <h2 style={{ fontSize: "1rem", marginBottom: "0.25rem" }}>
                Jobs in My Area
              </h2>
              <p className="text-small">
                View service requests only for your area.
              </p>
            </Link>
          )}

          <Link
            to="/check-in"
            className="card"
            style={{ boxShadow: "0 0 0 rgba(0,0,0,0)" }}
          >
            <h2 style={{ fontSize: "1rem", marginBottom: "0.25rem" }}>
              Check-In
            </h2>
            <p className="text-small">
              Log a venue visit using a code. No GPS is stored.
            </p>
          </Link>

          <Link
            to="/restrictions"
            className="card"
            style={{ boxShadow: "0 0 0 rgba(0,0,0,0)" }}
          >
            <h2 style={{ fontSize: "1rem", marginBottom: "0.25rem" }}>
              Restrictions
            </h2>
            <p className="text-small">View current regional health rules.</p>
          </Link>

          <Link
            to="/privacy"
            className="card"
            style={{ boxShadow: "0 0 0 rgba(0,0,0,0)" }}
          >
            <h2 style={{ fontSize: "1rem", marginBottom: "0.25rem" }}>
              My Data &amp; Privacy
            </h2>
            <p className="text-small">
              Review and delete your bookings and visit data.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
