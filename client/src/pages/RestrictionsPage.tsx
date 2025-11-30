import { useQuery } from "@tanstack/react-query";
import { getCurrentRestrictions } from "../api/restrictionApi";

export function RestrictionsPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["restrictionsCurrent"],
    queryFn: getCurrentRestrictions
  });

  return (
    <main className="app-main">
      <div className="card" style={{ maxWidth: 600, margin: "0 auto" }}>
        <h1 style={{ fontSize: "1.2rem", marginBottom: "0.4rem" }}>
          Current Restrictions
        </h1>
        {isLoading && <div className="text-small">Loading…</div>}
        {isError && (
          <div className="text-error">Could not load restriction level.</div>
        )}
        {data && (
          <div>
            <p className="text-small">
              <span style={{ fontWeight: 600 }}>{data.region}</span> –{" "}
              {data.levelName}
            </p>
            <div style={{ marginTop: "0.8rem" }}>
              <p className="text-small">
                <span style={{ fontWeight: 600 }}>Mask rule: </span>
                {data.maskRule}
              </p>
              <p className="text-small">
                <span style={{ fontWeight: 600 }}>Gathering rule: </span>
                {data.gatheringRule}
              </p>
              <p className="text-small">
                <span style={{ fontWeight: 600 }}>Travel rule: </span>
                {data.travelRule}
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
