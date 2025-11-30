import { useQuery } from "@tanstack/react-query";
import { getMyBookings } from "../api/bookingApi";

export function MyBookingsPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["myBookings"],
    queryFn: getMyBookings
  });

  return (
    <main className="app-main">
      <div className="card">
        <h1 style={{ fontSize: "1.2rem", marginBottom: "0.4rem" }}>
          My Bookings
        </h1>
        {isLoading && <div className="text-small">Loading…</div>}
        {isError && (
          <div className="text-error">Could not load bookings.</div>
        )}
        {data && data.length === 0 && (
          <div className="text-muted">You have no bookings.</div>
        )}
        <ul className="list" style={{ marginTop: "0.6rem" }}>
          {data?.map((b) => (
            <li key={b.id} className="list-item">
              <div>
                <div className="list-item-title">
                  {b.serviceType} – {b.area}
                </div>
                <div className="list-item-sub">
                  {new Date(b.dateTime).toLocaleString()}
                </div>
              </div>
              <span className="badge badge-pill">{b.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
