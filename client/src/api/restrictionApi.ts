import { axiosInstance } from "./axiosInstance";

export interface RestrictionLevel {
  id: number;
  region: string;
  levelName: string;
  maskRule: string;
  gatheringRule: string;
  travelRule: string;
  isCurrent: boolean;
}

export async function getCurrentRestrictions(): Promise<RestrictionLevel> {
  const res = await axiosInstance.get("/restrictions/current");
  return res.data;
}
