import { FormEvent, useState } from "react";
import { createBooking } from "../api/bookingApi";
import { useAuthStore } from "../store/authStore";

export function BookServicePage() {
  const user = useAuthStore((s) => s.user);
  const [serviceType, setServiceType] = useState("plumber");
  const [dateTime, setDateTime] = useState("");
  const [area, setArea] = useState(user?.area ?? "");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    try {
      await createBooking({ serviceType, dateTime, area });
      setMessage("Booking created successfully.");
    } catch {
      setError("Could not create booking. Please try again.");
    }
  };

  return (
    <main className="app-main">
      <div className="card" style={{ maxWidth: 480, margin: "0 auto" }}>
        <h1 style={{ fontSize: "1.2rem", marginBottom: "0.4rem" }}>
          Book a Service
        </h1>
        <p className="form-help" style={{ marginBottom: "0.6rem" }}>
          Only the service type, date/time, and area are stored here.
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
            <label className="form-label">Service type</label>
            <select
              className="form-select"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="plumber">Plumber</option>
              <option value="electrician">Electrician</option>
              <option value="cleaner">Cleaner</option>
              <option value="carpenter">Carpenter</option>
            </select>
          </div>
          <div>
            <label className="form-label">Date and time</label>
            <input
              type="datetime-local"
              className="form-input"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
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
          <button type="submit" className="btn btn-primary btn-full">
            Book service
          </button>
        </form>
      </div>
    </main>
  );
}
