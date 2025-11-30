import { axiosInstance } from "./axiosInstance";

export interface Booking {
  id: string;
  clientId: string;
  serviceType: string;
  dateTime: string;
  area: string;
  status: "PENDING" | "ACCEPTED" | "COMPLETED" | "CANCELLED";
  createdAt: string;
}

export interface CreateBookingPayload {
  serviceType: string;
  dateTime: string;
  area: string;
}

export async function createBooking(
  payload: CreateBookingPayload
): Promise<Booking> {
  const res = await axiosInstance.post("/bookings", payload);
  return res.data;
}

export async function getMyBookings(): Promise<Booking[]> {
  const res = await axiosInstance.get("/bookings/my");
  return res.data;
}

export async function getAreaBookings(): Promise<Booking[]> {
  const res = await axiosInstance.get("/bookings/area");
  return res.data;
}

export async function updateBookingStatus(
  id: string,
  status: Booking["status"]
): Promise<Booking> {
  const res = await axiosInstance.patch(`/bookings/${id}/status`, { status });
  return res.data;
}
