import { axiosInstance } from "./axiosInstance";

export interface Visit {
  id: string;
  userId: string;
  venueCode: string;
  checkedInAt: string;
  riskLevel: "UNKNOWN" | "LOW" | "MEDIUM" | "HIGH";
}

export async function createVisit(venueCode: string): Promise<Visit> {
  const res = await axiosInstance.post("/visits", { venueCode });
  return res.data;
}

export async function getMyVisits(): Promise<Visit[]> {
  const res = await axiosInstance.get("/visits/my");
  return res.data;
}
