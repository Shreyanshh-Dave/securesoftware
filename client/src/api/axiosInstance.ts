import axios from "axios";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";

export const axiosInstance = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true
});
