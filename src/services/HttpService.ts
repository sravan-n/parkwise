import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";

import { toast } from "@/components/ui/toast";

// DONT COMMIT API KEY
const apiKey = "g4z0Hq6Pt6cgrggiZoA9u1jHvrA3FFrogrIJZHXe"; // Replace with your actual API key or use environment variables for security

export class HttpService {
  private readonly client: AxiosInstance;

  constructor(apiKey: string) {
    this.client = axios.create({
      baseURL: "https://developer.nps.gov/api/v1",
      timeout: 10_000,
      headers: {
        accept: "application/json",
        ...(apiKey ? { "X-Api-Key": apiKey } : {}),
      },
    });

    this.client.interceptors.request.use((config) => {
      if (!apiKey) {
        return Promise.reject(new Error("Missing NPS API Key"));
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        const errorMessage = error?.response?.data?.error?.message
          ? error.response.data.error.message
          : "An unexpected error occurred.";

        const errorCode = error?.response?.data?.error?.code
          ? error.response.data.error.code
          : "Request failed!";

        toast.add({
          title: errorCode,
          description: errorMessage,
          type: "error",
        });

        throw error;
      },
    );
  }

  get<T>(url: string, config?: AxiosRequestConfig) {
    return this.client.get<T>(url, config);
  }
}

export default new HttpService(apiKey);
