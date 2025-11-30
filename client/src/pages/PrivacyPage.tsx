import { useQuery } from "@tanstack/react-query";
import { deleteMyData, getMyData } from "../api/userApi";
import { useState } from "react";

export function PrivacyPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["myData"],
    queryFn: getMyData
  });
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "This will delete your bookings and visits. Continue?"
    );
    if (!confirmed) return;
    setMessage(null);
    setError(null);
    try {
      await deleteMyData();
      setMessage("Your bookings and visits have been deleted.");
      refetch();
    } catch {
      setError("Could not delete your data. Please try again.");
    }
  };

  return (
    <main className="app-main">
      <div className="card">
        <h1 style={{ fontSize: "1.2rem", marginBottom: "0.4rem" }}>
          My Data &amp; Privacy
        </h1>
        <p className="form-help" style={{ marginBottom: "0.6rem" }}>
          This page shows data linked to your account. You can remove your
          bookings and visits.
        </p>
        {isLoading && <div className="text-small">Loading…</div>}
        {isError && (
          <div className="text-error">Could not load your data.</div>
        )}
        {message && (
          <div className="text-success" style={{ marginBottom: "0.4rem" }}>
            {message}
          </div>
        )}
        {error && (
          <div className="text-error" style={{ marginBottom: "0.4rem" }}>
            {error}
          </div>
        )}
        {data && (
          <div className="grid grid-2" style={{ marginTop: "0.8rem" }}>
            <section>
              <h2 style={{ fontSize: "1rem", marginBottom: "0.3rem" }}>
                My bookings
              </h2>
              {data.bookings.length === 0 && (
                <div className="text-muted">No bookings are stored.</div>
              )}
              <ul className="list">
                {data.bookings.map((b) => (
                  <li key={b.id} className="list-item">
                    <div>
                      <div className="list-item-title">
                        {b.serviceType} – {b.area}
                      </div>
                      <div className="list-item-sub">
                        {new Date(b.dateTime).toLocaleString()} ({b.status})
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 style={{ fontSize: "1rem", marginBottom: "0.3rem" }}>
                My visits
              </h2>
              {data.visits.length === 0 && (
                <div className="text-muted">No visit records are stored.</div>
              )}
              <ul className="list">
                {data.visits.map((v) => (
                  <li key={v.id} className="list-item">
                    <div>
                      <div
                        className="list-item-title"
                        style={{ fontFamily: "monospace" }}
                      >
                        {v.venueCode}
                      </div>
                      <div className="list-item-sub">
                        {new Date(v.checkedInAt).toLocaleString()} –{" "}
                        {v.riskLevel}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}
        <button
          onClick={handleDelete}
          className="btn btn-primary"
          style={{ marginTop: "0.8rem" }}
        >
          Delete my bookings and visits
        </button>
      </div>
    </main>
  );
}
