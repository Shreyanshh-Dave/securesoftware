import { FormEvent, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { createVisit, getMyVisits } from "../api/visitApi";

export function CheckInPage() {
  const [venueCode, setVenueCode] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { data, refetch } = useQuery({
    queryKey: ["myVisits"],
    queryFn: getMyVisits
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    try {
      await createVisit(venueCode);
      setMessage(
        "Check-in recorded. Only a venue code and time were stored, not your GPS."
      );
      setVenueCode("");
      refetch();
    } catch {
      setError("Could not record check-in. Please try again.");
    }
  };

  return (
    <main className="app-main">
      <div className="card" style={{ maxWidth: 480, margin: "0 auto 1rem" }}>
        <h1 style={{ fontSize: "1.2rem", marginBottom: "0.4rem" }}>
          Check-In
        </h1>
        <p className="form-help" style={{ marginBottom: "0.6rem" }}>
          Enter a venue code such as a QR code string or booking code. The app
          does not store GPS or full addresses for visits.
        </p>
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
        <form onSubmit={handleSubmit} className="form">
          <div>
            <label className="form-label">Venue code</label>
            <input
              className="form-input"
              value={venueCode}
              onChange={(e) => setVenueCode(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary btn-full">
            Check in
          </button>
        </form>
      </div>

      <div className="card">
        <h2 style={{ fontSize: "1rem", marginBottom: "0.4rem" }}>My Visits</h2>
        <ul className="list">
          {data?.map((v) => (
            <li key={v.id} className="list-item">
              <div>
                <div className="list-item-title" style={{ fontFamily: "monospace" }}>
                  {v.venueCode}
                </div>
                <div className="list-item-sub">
                  {new Date(v.checkedInAt).toLocaleString()}
                </div>
              </div>
              <span className="badge badge-pill">{v.riskLevel}</span>
            </li>
          ))}
          {data && data.length === 0 && (
            <li className="text-muted">You have no visit records.</li>
          )}
        </ul>
      </div>
    </main>
  );
}
