import axios from "axios";

// DONT COMMIT API KEY
const apiKey = "<<API_KEY>>"; // Replace with your actual API key or use environment variables for security

export const httpClient = axios.create({
  baseURL: "https://developer.nps.gov/api/v1",
  timeout: 10_000,
  headers: {
    accept: "application/json",
    ...(apiKey ? { "X-Api-Key": apiKey } : {}),
  },
});

httpClient.interceptors.request.use((config) => {
  if (!apiKey) {
    return Promise.reject(
      new Error(
        "Missing VITE_NPS_API_KEY. Add it to .env.local (see .env.example).",
      ),
    );
  }
  return config;
});
