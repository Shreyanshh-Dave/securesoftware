import { axiosInstance } from "./axiosInstance";
import { AuthUser } from "../store/authStore";

export interface RegisterPayload {
  email: string;
  password: string;
  displayName: string;
  role: "client" | "worker";
  area: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export async function register(payload: RegisterPayload): Promise<AuthUser> {
  const res = await axiosInstance.post("/auth/register", payload);
  return res.data;
}

export async function login(payload: LoginPayload): Promise<AuthUser> {
  const res = await axiosInstance.post("/auth/login", payload);
  return res.data;
}

export async function logout(): Promise<void> {
  await axiosInstance.post("/auth/logout");
}

export async function fetchMe(): Promise<AuthUser | null> {
  try {
    const res = await axiosInstance.get("/auth/me");
    return res.data;
  } catch {
    return null;
  }
}
