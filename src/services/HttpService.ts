import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";

import { toast } from "@/components/ui/toast";
import { NPS_API_BASE_URL } from "@/services/constants/nps-api";

// DONT Commit API Key
const NPS_API_KEY = "<API_KEY>";

export class HttpService {
  private readonly client: AxiosInstance;

  constructor(config?: AxiosRequestConfig) {
    this.client = axios.create({
      timeout: 10_000,
      ...config,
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

  /**
   * Sends an HTTP GET request.
   *
   * By default, the request is configured for the NPS API and includes the
   * NPS base URL and API key.
   *
   * Set `skipNps` to `true` for requests to another API. In that case, no NPS
   * base URL or API key is added; caller-provided URL and configuration are used.
   */
  get<T>(url: string, config?: AxiosRequestConfig, skipNps = false) {
    if (skipNps) {
      return this.client.get<T>(url, config);
    }

    return this.client.get<T>(url, {
      baseURL: NPS_API_BASE_URL,
      ...config,
      headers: {
        accept: "application/json",
        "X-Api-Key": NPS_API_KEY,
        ...config?.headers,
      },
    });
  }
}

export default new HttpService();
