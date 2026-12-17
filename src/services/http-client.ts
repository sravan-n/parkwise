import axios from "axios";

// Shared Axios instance for the National Park Service API.
// Configure VITE_NPS_API_URL and VITE_NPS_API_KEY in .env.local (see .env.example).
export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_NPS_API_URL ?? "https://developer.nps.gov/api/v1",
  timeout: 10_000,
  headers: {
    accept: "application/json",
    "X-Api-Key": import.meta.env.VITE_NPS_API_KEY ?? "",
  },
});
