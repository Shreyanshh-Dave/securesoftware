import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAreaBookings, updateBookingStatus } from "../api/bookingApi";

export function WorkerJobsPage() {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["areaBookings"],
    queryFn: getAreaBookings
  });

  const statusMutation = useMutation({
    mutationFn: ({
      id,
      status
    }: {
      id: string;
      status: "PENDING" | "ACCEPTED" | "COMPLETED" | "CANCELLED";
    }) => updateBookingStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["areaBookings"] });
    }
  });

  return (
    <main className="app-main">
      <div className="card">
        <h1 style={{ fontSize: "1.2rem", marginBottom: "0.4rem" }}>
          Jobs in My Area
        </h1>
        <p className="form-help" style={{ marginBottom: "0.6rem" }}>
          You can only see bookings in your area. Client names and exact
          addresses are not shown.
        </p>
        {isLoading && <div className="text-small">Loading…</div>}
        {isError && (
          <div className="text-error">Could not load area bookings.</div>
        )}
        {data && data.length === 0 && (
          <div className="text-muted">There are no bookings in your area.</div>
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
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <span className="badge badge-pill">{b.status}</span>
                {b.status === "PENDING" && (
                  <button
                    className="btn btn-primary"
                    onClick={() =>
                      statusMutation.mutate({
                        id: b.id,
                        status: "ACCEPTED"
                      })
                    }
                  >
                    Accept
                  </button>
                )}
                {b.status === "ACCEPTED" && (
                  <button
                    className="btn btn-primary"
                    onClick={() =>
                      statusMutation.mutate({
                        id: b.id,
                        status: "COMPLETED"
                      })
                    }
                  >
                    Complete
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
