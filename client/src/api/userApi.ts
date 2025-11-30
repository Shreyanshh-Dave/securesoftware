import { axiosInstance } from "./axiosInstance";
import { Booking } from "./bookingApi";
import { Visit } from "./visitApi";

export interface MyDataResponse {
  bookings: Booking[];
  visits: Visit[];
}

export async function getMyData(): Promise<MyDataResponse> {
  const res = await axiosInstance.get("/user/me-data");
  return res.data;
}

export async function deleteMyData(): Promise<void> {
  await axiosInstance.delete("/user/me-data");
}
