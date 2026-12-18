import axios from "axios";
import { toast } from "@/components/ui/toast";

// DONT COMMIT API KEY
// const apiKey = "g4z0Hq6Pt6cgrggiZoA9u1jHvrA3FFrogrIJZHXe"; // Replace with your actual API key or use environment variables for security
const apiKey = "1234";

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
    return Promise.reject(new Error("Missing NPS API Key"));
  }
  return config;
});

httpClient.interceptors.response.use(
  (res) => {
    return res;
  },
  (err) => {
    const errorMessage = err?.response?.data?.error?.message
      ? err.response.data.error.message
      : "An unexpected error occurred.";

    const errorCode = err?.response?.data?.error?.code ? err.response.data.error.code : "Request failed!";

    toast.add({
      title: errorCode,
      description: errorMessage,
      type: "error",
    });

    throw err;
  },
);
